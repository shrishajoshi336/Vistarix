"""Admin user Beanie document model."""

from datetime import UTC, datetime

from beanie import Document
from pydantic import Field
from pymongo import IndexModel


class Admin(Document):
    """Single administrator account provisioned via CLI script."""

    email: str
    password_hash: str
    failed_login_attempts: int = 0
    locked_until: datetime | None = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    class Settings:
        name = "admins"
        indexes = [
            IndexModel([("email", 1)], unique=True),
        ]
