"""Downloadable PDF resource Beanie document model."""

from datetime import UTC, datetime

from beanie import Document
from pydantic import Field
from pymongo import DESCENDING, IndexModel


class DocumentResource(Document):
    """Publicly downloadable PDF resource uploaded by the admin."""

    title: str
    description: str
    file_url: str
    storage_key: str
    file_size_bytes: int
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    class Settings:
        name = "documents"
        indexes = [
            IndexModel([("created_at", DESCENDING)]),
        ]
