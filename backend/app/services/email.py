"""Transactional email service behind a clean provider interface (Resend / Brevo / Console)."""

import logging
from dataclasses import dataclass
from html import escape
from typing import Protocol

import httpx

from app.core.settings import Settings
from app.models.enquiry import Enquiry

logger = logging.getLogger(__name__)

SERVICE_LABELS: dict[str, str] = {
    "accounting-bookkeeping": "01 · Accounting & Bookkeeping",
    "gst-services": "02 · GST Services",
    "tds-services": "03 · TDS Services",
    "mis-services": "04 · MIS Services (Management Reporting)",
    "payroll-employee-compliance": "05 · Payroll & Employee Compliance",
    "income-tax-itr": "06 · Income Tax Services / ITR",
    "professional-tax": "07 · Professional Tax Services",
    "business-registration": "08 · All Business Registration & Support",
    "not-sure": "Not sure yet",
}

BUSINESS_ADDRESS = (
    "No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, "
    "1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India"
)
BUSINESS_PHONE = "+91 81235 12929"
BUSINESS_HOURS = "9:30 AM – 7:30 PM"


@dataclass(frozen=True)
class EmailMessage:
    """Provider-agnostic outbound email payload."""

    to_email: str
    subject: str
    html_body: str
    text_body: str
    reply_to: str | None = None


class EmailProvider(Protocol):
    """Protocol implemented by transactional email transports."""

    async def send(self, message: EmailMessage) -> None:
        """Deliver an outbound email or raise on transport error."""


class ConsoleEmailProvider:
    """Development/test transport that records delivery without network calls or PII logs."""

    sent_messages: list[EmailMessage]

    def __init__(self) -> None:
        self.sent_messages = []

    async def send(self, message: EmailMessage) -> None:
        self.sent_messages.append(message)
        logger.info("Console email transport recorded message (subject=%s)", message.subject)


class ResendEmailProvider:
    """Resend HTTP API transport (https://api.resend.com/emails)."""

    def __init__(self, api_key: str, from_address: str) -> None:
        self._api_key = api_key
        self._from_address = from_address

    async def send(self, message: EmailMessage) -> None:
        if not self._api_key:
            raise RuntimeError("RESEND_API_KEY is missing")
        payload: dict[str, object] = {
            "from": self._from_address,
            "to": [message.to_email],
            "subject": message.subject,
            "html": message.html_body,
            "text": message.text_body,
        }
        if message.reply_to:
            payload["reply_to"] = message.reply_to
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {self._api_key}"},
                json=payload,
            )
            response.raise_for_status()


class BrevoEmailProvider:
    """Brevo HTTP API transport (https://api.brevo.com/v3/smtp/email)."""

    def __init__(self, api_key: str, from_address: str) -> None:
        self._api_key = api_key
        self._from_address = from_address

    async def send(self, message: EmailMessage) -> None:
        if not self._api_key:
            raise RuntimeError("BREVO_API_KEY is missing")
        sender_name = "Vistarix Consulting Services"
        sender_email = self._from_address
        if "<" in self._from_address and ">" in self._from_address:
            parts = self._from_address.split("<", 1)
            sender_name = parts[0].strip() or sender_name
            sender_email = parts[1].rstrip(">").strip()
        payload: dict[str, object] = {
            "sender": {"name": sender_name, "email": sender_email},
            "to": [{"email": message.to_email}],
            "subject": message.subject,
            "htmlContent": message.html_body,
            "textContent": message.text_body,
        }
        if message.reply_to:
            payload["replyTo"] = {"email": message.reply_to}
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(
                "https://api.brevo.com/v3/smtp/email",
                headers={"api-key": self._api_key},
                json=payload,
            )
            response.raise_for_status()


_console_provider = ConsoleEmailProvider()


def get_email_provider(settings: Settings) -> EmailProvider:
    """Build configured EmailProvider implementation."""
    if settings.email_provider == "resend":
        return ResendEmailProvider(settings.resend_api_key, settings.email_from)
    if settings.email_provider == "brevo":
        return BrevoEmailProvider(settings.brevo_api_key, settings.email_from)
    return _console_provider


def _row_html(label: str, value: str) -> str:
    return (
        "<tr>"
        '<td style="padding:8px 0;border-bottom:1px solid #D9D0BB;'
        f'color:#4B5568;width:140px;">{label}</td>'
        '<td style="padding:8px 0;border-bottom:1px solid #D9D0BB;">'
        f"{value}</td>"
        "</tr>"
    )


def _render_owner_email(enquiry: Enquiry) -> EmailMessage:
    service_label = SERVICE_LABELS.get(enquiry.service, enquiry.service)
    safe_name = escape(enquiry.name)
    safe_company = escape(enquiry.company or "Not provided")
    safe_phone = escape(enquiry.phone)
    safe_email = escape(enquiry.email)
    safe_service = escape(service_label)
    safe_message = escape(enquiry.message).replace("\n", "<br />")
    safe_id = escape(str(enquiry.id))

    rows_html = "\n".join(
        [
            _row_html("Reference", safe_id),
            _row_html("Name", safe_name),
            _row_html("Company", safe_company),
            _row_html("Phone", safe_phone),
            _row_html("Email", safe_email),
            _row_html("Service", safe_service),
        ]
    )

    html_body = f"""
    <div style="background:#FAF6EA;color:#0F1C36;padding:32px 20px;font-family:Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background:#FFFCF2;
        border:1px solid #D9D0BB;padding:28px;">
        <p style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;
          color:#4B5568;margin:0 0 8px;">
          VISTARIX CONSULTING SERVICES · ENQUIRY LEDGER
        </p>
        <h1 style="font-size:22px;color:#0F1C36;margin:0 0 20px;
          border-bottom:2px solid #B08A3E;padding-bottom:10px;">
          New Consultation Request
        </h1>
        <table style="width:100%;border-collapse:collapse;font-size:14px;color:#0F1C36;">
          {rows_html}
        </table>
        <div style="margin-top:18px;padding:14px;background:#EFE8D6;border:1px solid #D9D0BB;">
          <p style="font-size:12px;text-transform:uppercase;color:#4B5568;margin:0 0 6px;">
            Message
          </p>
          <p style="margin:0;line-height:1.6;font-size:14px;color:#0F1C36;">{safe_message}</p>
        </div>
      </div>
    </div>
    """

    text_body = (
        f"New Consultation Request ({enquiry.id})\n"
        f"Name: {enquiry.name}\n"
        f"Company: {enquiry.company or 'Not provided'}\n"
        f"Phone: {enquiry.phone}\n"
        f"Email: {enquiry.email}\n"
        f"Service: {service_label}\n\n"
        f"Message:\n{enquiry.message}\n"
    )

    return EmailMessage(
        to_email="",  # Filled by caller from ENQUIRY_TO_EMAIL
        subject=f"[VCS Enquiry] {service_label}",
        html_body=html_body,
        text_body=text_body,
        reply_to=enquiry.email,
    )


def _render_visitor_ack_email(enquiry: Enquiry) -> EmailMessage:
    service_label = SERVICE_LABELS.get(enquiry.service, enquiry.service)
    safe_name = escape(enquiry.name)
    safe_service = escape(service_label)
    safe_id = escape(str(enquiry.id))

    html_body = f"""
    <div style="background:#FAF6EA;color:#0F1C36;padding:32px 20px;font-family:Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background:#FFFCF2;
        border:1px solid #D9D0BB;padding:28px;">
        <p style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;
          color:#4B5568;margin:0 0 8px;">
          VISTARIX CONSULTING SERVICES
        </p>
        <h1 style="font-size:22px;color:#0F1C36;margin:0 0 16px;
          border-bottom:2px solid #B08A3E;padding-bottom:10px;">
          We have received your consultation request
        </h1>
        <p style="font-size:15px;line-height:1.6;color:#0F1C36;">Dear {safe_name},</p>
        <p style="font-size:15px;line-height:1.6;color:#4B5568;">
          Thank you for contacting Vistarix Consulting Services regarding
          <strong>{safe_service}</strong>. Our Bengaluru team will review your requirements
          and get back to you during office hours ({BUSINESS_HOURS}).
        </p>
        <p style="font-size:13px;color:#4B5568;margin-top:20px;padding-top:14px;
          border-top:1px solid #D9D0BB;">
          Reference ID: {safe_id}<br />
          Phone: {BUSINESS_PHONE}<br />
          Address: {BUSINESS_ADDRESS}
        </p>
      </div>
    </div>
    """

    text_body = (
        f"Dear {enquiry.name},\n\n"
        f"Thank you for contacting Vistarix Consulting Services regarding {service_label}.\n"
        f"Our team in Bengaluru will review your enquiry and get back to you "
        f"during office hours ({BUSINESS_HOURS}).\n\n"
        f"Reference ID: {enquiry.id}\n"
        f"Phone: {BUSINESS_PHONE}\n"
        f"Address: {BUSINESS_ADDRESS}\n"
    )

    return EmailMessage(
        to_email=enquiry.email,
        subject="Thank you for your enquiry — Vistarix Consulting Services",
        html_body=html_body,
        text_body=text_body,
    )


async def send_enquiry_notifications(enquiry: Enquiry, settings: Settings) -> bool:
    """
    Send owner notification (and optional visitor acknowledgement).
    Returns True if owner notification succeeded; never raises so saved leads stay intact.
    """
    provider = get_email_provider(settings)
    owner_template = _render_owner_email(enquiry)
    owner_msg = EmailMessage(
        to_email=settings.enquiry_to_email,
        subject=owner_template.subject,
        html_body=owner_template.html_body,
        text_body=owner_template.text_body,
        reply_to=owner_template.reply_to,
    )

    try:
        await provider.send(owner_msg)
        logger.info("Enquiry notification email dispatched (enquiry_id=%s)", enquiry.id)
    except Exception as exc:
        logger.warning(
            "Enquiry notification email failed (enquiry_id=%s, err=%s)",
            enquiry.id,
            type(exc).__name__,
        )
        return False

    if settings.send_ack_email:
        try:
            await provider.send(_render_visitor_ack_email(enquiry))
        except Exception as exc:
            logger.warning(
                "Visitor acknowledgement email failed (enquiry_id=%s, err=%s)",
                enquiry.id,
                type(exc).__name__,
            )

    return True
