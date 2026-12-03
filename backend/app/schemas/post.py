"""Blog post request and response schemas."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, model_validator


class CoverImageSchema(BaseModel):
    """Cover image with required non-empty alt text."""

    url: str = Field(..., min_length=1, max_length=1000)
    alt: str = Field(..., min_length=2, max_length=300)


class PostCreate(BaseModel):
    """Payload to create a new blog post."""

    title: str = Field(..., min_length=3, max_length=200)
    slug: str | None = Field(default=None, max_length=220)
    excerpt: str | None = Field(default=None, max_length=500)
    content_html: str = Field(..., min_length=1, max_length=200000)
    cover_image: CoverImageSchema | None = None
    category: str = Field(default="General", min_length=2, max_length=80)
    status: Literal["draft", "published"] = "draft"

    @model_validator(mode="after")
    def validate_cover_image(self) -> "PostCreate":
        """Ensure cover image always carries non-empty alt text."""
        if self.cover_image and not self.cover_image.alt.strip():
            raise ValueError("Cover image alt text is required.")
        return self


class PostUpdate(BaseModel):
    """Payload to update an existing blog post."""

    title: str | None = Field(default=None, min_length=3, max_length=200)
    slug: str | None = Field(default=None, max_length=220)
    excerpt: str | None = Field(default=None, max_length=500)
    content_html: str | None = Field(default=None, min_length=1, max_length=200000)
    cover_image: CoverImageSchema | None = None
    clear_cover_image: bool = False
    category: str | None = Field(default=None, min_length=2, max_length=80)


class PostSummary(BaseModel):
    """Public & admin summary representation of a post."""

    id: str
    title: str
    slug: str
    excerpt: str
    cover_image: CoverImageSchema | None
    category: str
    status: Literal["draft", "published"]
    published_at: datetime | None
    created_at: datetime
    updated_at: datetime
    reading_time_minutes: int


class PostDetail(PostSummary):
    """Full article response including sanitised HTML body."""

    content_html: str


class PostSlugItem(BaseModel):
    """Slug & timestamps for sitemap generation."""

    slug: str
    updated_at: datetime
    published_at: datetime | None
