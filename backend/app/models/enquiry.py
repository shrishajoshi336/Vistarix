"""Enquiry Beanie document model."""

from datetime import UTC, datetime
from typing import Literal

from beanie import Document
from pydantic import Field
from pymongo import DESCENDING, IndexModel


class Enquiry(Document):
    """Persisted consultation enquiry submitted via the contact form."""

    name: str
    company: str | None = None
    phone: str
    email: str
    service: str
    message: str
    consent_at: datetime
    ip_hash: str
    user_agent: str
    status: Literal["new", "handled"] = "new"
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    class Settings:
        name = "enquiries"
        indexes = [
            IndexModel([("created_at", DESCENDING)]),
            IndexModel([("status", 1)]),
        ]
