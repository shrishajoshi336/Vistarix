"""Downloadable document and media upload schemas."""

from datetime import datetime

from pydantic import BaseModel


class DocumentItem(BaseModel):
    """Public/admin PDF document metadata."""

    id: str
    title: str
    description: str
    file_url: str
    file_size_bytes: int
    created_at: datetime


class ImageUploadResponse(BaseModel):
    """Uploaded image asset response."""

    url: str
    storage_key: str
    size_bytes: int
