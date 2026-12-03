"""MongoDB-backed media store for local dev/testing (never stores files on local disk)."""

from datetime import UTC, datetime

from beanie import Document
from pydantic import Field


class DevMedia(Document):
    """Temporary binary asset store used only when STORAGE_PROVIDER=memory."""

    media_id: str
    filename: str
    content_type: str
    data: bytes
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    class Settings:
        name = "dev_media"
