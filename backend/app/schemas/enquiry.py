"""Request and response schemas for consultation enquiries."""

import re
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator

VALID_SERVICE_SLUGS = {
    "accounting-bookkeeping",
    "gst-services",
    "tds-services",
    "mis-services",
    "payroll-employee-compliance",
    "income-tax-itr",
    "professional-tax",
    "business-registration",
    "not-sure",
}


def is_valid_indian_phone(raw: str) -> bool:
    """Validate 10-digit Indian mobile numbers and STD-prefixed landlines."""
    cleaned = re.sub(r"[\s\-().]", "", raw)
    if not re.fullmatch(r"\+?\d+", cleaned):
        return False

    digits = cleaned[1:] if cleaned.startswith("+") else cleaned
    has_prefix = False
    if digits.startswith("91") and len(digits) >= 12:
        digits = digits[2:]
        has_prefix = True
    elif digits.startswith("0") and len(digits) >= 11:
        digits = digits[1:]
        has_prefix = True

    if re.fullmatch(r"[6-9]\d{9}", digits):
        return True
    return bool(has_prefix and re.fullmatch(r"[1-9]\d{9}", digits))


class EnquiryCreate(BaseModel):
    """Incoming enquiry submission validated by Pydantic v2."""

    name: str = Field(..., min_length=2, max_length=120)
    company: str | None = Field(default=None, max_length=160)
    phone: str = Field(..., min_length=7, max_length=25)
    email: EmailStr
    service: str
    message: str = Field(..., min_length=10, max_length=1500)
    consent: bool
    website: str = Field(default="", max_length=200)
    turnstile_token: str = Field(default="", max_length=2048)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        """Verify phone number matches Indian mobile or STD landline formats."""
        stripped = value.strip()
        if not is_valid_indian_phone(stripped):
            raise ValueError("Please provide a valid Indian mobile or STD landline number.")
        return stripped

    @field_validator("service")
    @classmethod
    def validate_service(cls, value: str) -> str:
        """Ensure service slug matches the defined service catalogue."""
        if value not in VALID_SERVICE_SLUGS:
            raise ValueError("Invalid service selection.")
        return value

    @field_validator("consent")
    @classmethod
    def validate_consent(cls, value: bool) -> bool:
        """Require explicit consent confirmation."""
        if not value:
            raise ValueError("Consent is required before submitting an enquiry.")
        return value

    @field_validator("message", "name")
    @classmethod
    def strip_text(cls, value: str) -> str:
        """Trim surrounding whitespace before length checks."""
        return value.strip()


class EnquiryPublicResponse(BaseModel):
    """Safe confirmation returned to public enquiry submitters."""

    id: str
    status: Literal["new", "handled"]
    created_at: datetime


class EnquiryAdminItem(BaseModel):
    """Admin representation of an enquiry without raw IP addresses."""

    id: str
    name: str
    company: str | None
    phone: str
    email: str
    service: str
    message: str
    consent_at: datetime
    status: Literal["new", "handled"]
    email_sent: bool
    created_at: datetime


class EnquiryStatusUpdate(BaseModel):
    """Payload for toggling enquiry handled status."""

    status: Literal["new", "handled"]
