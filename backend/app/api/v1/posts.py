"""Public blog post routes."""

from fastapi import APIRouter, Query

from app.schemas.common import PaginatedResponse
from app.schemas.post import PostDetail, PostSlugItem, PostSummary
from app.services.posts import get_public_post_by_slug, list_public_posts, list_published_slugs

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("", response_model=PaginatedResponse[PostSummary])
async def read_public_posts(
    page: int = Query(default=1, ge=1, le=500),
    limit: int = Query(default=9, ge=1, le=50),
    category: str | None = Query(default=None, max_length=80),
) -> PaginatedResponse[PostSummary]:
    """List published articles with pagination and optional category filter."""
    return await list_public_posts(page=page, limit=limit, category=category)


@router.get("/slugs", response_model=list[PostSlugItem])
async def read_published_slugs() -> list[PostSlugItem]:
    """Return published article slugs and update timestamps for sitemap generation."""
    return await list_published_slugs()


@router.get("/{slug}", response_model=PostDetail)
async def read_public_post(slug: str) -> PostDetail:
    """Retrieve a single published article by slug."""
    return await get_public_post_by_slug(slug)
