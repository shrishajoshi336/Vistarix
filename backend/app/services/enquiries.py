"""Enquiry capture service ensuring persistence before notification dispatch."""

import logging
from datetime import UTC, datetime
from uuid import uuid4

from app.core.security import hash_ip, sanitize_plain_text
from app.core.settings import Settings
from app.models.enquiry import Enquiry
from app.schemas.enquiry import EnquiryCreate, EnquiryPublicResponse
from app.services.email import send_enquiry_notifications
from app.services.turnstile import verify_turnstile

logger = logging.getLogger(__name__)


async def create_enquiry(
    payload: EnquiryCreate,
    client_ip: str,
    user_agent: str,
    settings: Settings,
) -> EnquiryPublicResponse:
    """
    Process a contact form submission:
    1. Silently ignore honeypot triggers without writing or emailing.
    2. Verify Cloudflare Turnstile token.
    3. Sanitise fields and hash IP.
    4. Save Enquiry to MongoDB BEFORE attempting email dispatch.
    """
    now = datetime.now(UTC)

    if payload.website.strip():
        logger.info("Silently dropped honeypot enquiry submission")
        return EnquiryPublicResponse(
            id=f"ignored-{uuid4().hex[:10]}",
            status="new",
            created_at=now,
        )

    await verify_turnstile(payload.turnstile_token, client_ip, settings)

    sanitised_company = sanitize_plain_text(payload.company) if payload.company else None
    enquiry = Enquiry(
        name=sanitize_plain_text(payload.name),
        company=sanitised_company or None,
        phone=sanitize_plain_text(payload.phone),
        email=sanitize_plain_text(str(payload.email)),
        service=payload.service,
        message=sanitize_plain_text(payload.message),
        consent_at=now,
        ip_hash=hash_ip(client_ip, settings.ip_hash_salt),
        user_agent=sanitize_plain_text(user_agent)[:250],
        status="new",
        email_sent=False,
        created_at=now,
    )
    await enquiry.insert()

    email_sent = await send_enquiry_notifications(enquiry, settings)
    if email_sent:
        enquiry.email_sent = True
        await enquiry.save()

    return EnquiryPublicResponse(
        id=str(enquiry.id),
        status=enquiry.status,
        created_at=enquiry.created_at,
    )
