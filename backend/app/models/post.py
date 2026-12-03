"""Blog post Beanie document model."""

from datetime import UTC, datetime
from typing import Literal

from beanie import Document
from pydantic import BaseModel, Field
from pymongo import DESCENDING, IndexModel


class CoverImage(BaseModel):
    """Cover image metadata requiring descriptive alt text."""

    url: str
    alt: str


class Post(Document):
    """Editorial blog post managed via the admin editor."""

    title: str
    slug: str
    excerpt: str
    content_html: str
    cover_image: CoverImage | None = None
    category: str
    status: Literal["draft", "published"] = "draft"
    published_at: datetime | None = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    reading_time_minutes: int = 1

    class Settings:
        name = "posts"
        indexes = [
            IndexModel([("slug", 1)], unique=True),
            IndexModel([("status", 1), ("published_at", DESCENDING)]),
        ]
