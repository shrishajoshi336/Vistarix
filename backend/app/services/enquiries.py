"""Enquiry capture service ensuring persistence before notification dispatch."""

import logging
import math
from datetime import UTC, datetime
from typing import Literal
from uuid import uuid4

from beanie import PydanticObjectId

from app.core.errors import AppError
from app.core.security import hash_ip, sanitize_plain_text
from app.core.settings import Settings
from app.models.enquiry import Enquiry
from app.schemas.common import PaginatedResponse
from app.schemas.enquiry import EnquiryAdminItem, EnquiryCreate, EnquiryPublicResponse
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


def _to_admin_item(enquiry: Enquiry) -> EnquiryAdminItem:
    return EnquiryAdminItem(
        id=str(enquiry.id),
        name=enquiry.name,
        company=enquiry.company,
        phone=enquiry.phone,
        email=enquiry.email,
        service=enquiry.service,
        message=enquiry.message,
        consent_at=enquiry.consent_at,
        status=enquiry.status,
        email_sent=enquiry.email_sent,
        created_at=enquiry.created_at,
    )


async def list_enquiries(
    page: int, limit: int, status_filter: str | None
) -> PaginatedResponse[EnquiryAdminItem]:
    """List enquiries newest first for the admin console."""
    filters: dict[str, object] = {}
    if status_filter in {"new", "handled"}:
        filters["status"] = status_filter
    query = Enquiry.find(filters)
    total = await query.count()
    skip = (page - 1) * limit
    docs = await query.sort("-created_at").skip(skip).limit(limit).to_list()
    pages = math.ceil(total / limit) if total > 0 else 0
    return PaginatedResponse(
        items=[_to_admin_item(doc) for doc in docs],
        total=total,
        page=page,
        limit=limit,
        pages=pages,
    )


async def update_enquiry_status(
    enquiry_id: str, new_status: Literal["new", "handled"]
) -> EnquiryAdminItem:
    """Toggle enquiry status between 'new' and 'handled'."""
    try:
        obj_id = PydanticObjectId(enquiry_id)
    except Exception as exc:
        raise AppError(404, "ENQUIRY_NOT_FOUND", "Enquiry not found.") from exc
    enquiry = await Enquiry.get(obj_id)
    if enquiry is None:
        raise AppError(404, "ENQUIRY_NOT_FOUND", "Enquiry not found.")
    enquiry.status = new_status
    await enquiry.save()
    return _to_admin_item(enquiry)
