"""Public enquiry submission endpoint."""

from typing import Annotated

from fastapi import APIRouter, Depends, Request, status

from app.core.security import extract_client_ip, limiter
from app.core.settings import Settings, get_settings
from app.schemas.enquiry import EnquiryCreate, EnquiryPublicResponse
from app.services.enquiries import create_enquiry

router = APIRouter(prefix="/enquiries", tags=["enquiries"])


@router.post("", response_model=EnquiryPublicResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit(lambda: get_settings().rate_limit_enquiry)
async def submit_enquiry(
    request: Request,
    payload: EnquiryCreate,
    settings: Annotated[Settings, Depends(get_settings)],
) -> EnquiryPublicResponse:
    """Validate, persist, and dispatch notifications for a consultation enquiry."""
    client_ip = extract_client_ip(request)
    user_agent = request.headers.get("user-agent", "unknown")
    return await create_enquiry(
        payload=payload,
        client_ip=client_ip,
        user_agent=user_agent,
        settings=settings,
    )
