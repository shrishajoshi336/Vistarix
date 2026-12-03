"""Blog post lifecycle service: slug generation, sanitisation, CRUD, and revalidation."""

import math
import re
from datetime import UTC, datetime

import nh3
from beanie import PydanticObjectId

from app.core.errors import AppError
from app.core.security import sanitize_article_html, sanitize_plain_text
from app.core.settings import Settings
from app.models.post import CoverImage, Post
from app.schemas.common import PaginatedResponse
from app.schemas.post import (
    CoverImageSchema,
    PostCreate,
    PostDetail,
    PostSlugItem,
    PostSummary,
    PostUpdate,
)
from app.services.revalidate import trigger_frontend_revalidation

SLUG_RE = re.compile(r"[^a-z0-9]+")


def slugify(text: str) -> str:
    """Convert text into a clean lowercase hyphenated slug."""
    cleaned = SLUG_RE.sub("-", text.lower()).strip("-")
    return cleaned[:160] or "post"


def compute_reading_time(html: str) -> int:
    """Estimate reading time in minutes at ~200 words per minute."""
    plain = nh3.clean(html, tags=set())
    words = len(plain.split())
    return max(1, math.ceil(words / 200))


def build_excerpt(raw_excerpt: str | None, content_html: str) -> str:
    """Use supplied excerpt or derive a clean ~180-char excerpt from article text."""
    if raw_excerpt and raw_excerpt.strip():
        return sanitize_plain_text(raw_excerpt)[:400]
    plain = " ".join(nh3.clean(content_html, tags=set()).split())
    if len(plain) <= 180:
        return plain
    truncated = plain[:177].rsplit(" ", 1)[0]
    return f"{truncated}..."


async def _ensure_unique_slug(base_slug: str, exclude_id: PydanticObjectId | None = None) -> str:
    candidate = base_slug
    counter = 2
    while True:
        existing = await Post.find_one(Post.slug == candidate)
        if existing is None or (exclude_id is not None and existing.id == exclude_id):
            return candidate
        candidate = f"{base_slug}-{counter}"
        counter += 1


def _to_summary(post: Post) -> PostSummary:
    cover = (
        CoverImageSchema(url=post.cover_image.url, alt=post.cover_image.alt)
        if post.cover_image is not None
        else None
    )
    return PostSummary(
        id=str(post.id),
        title=post.title,
        slug=post.slug,
        excerpt=post.excerpt,
        cover_image=cover,
        category=post.category,
        status=post.status,
        published_at=post.published_at,
        created_at=post.created_at,
        updated_at=post.updated_at,
        reading_time_minutes=post.reading_time_minutes,
    )


def _to_detail(post: Post) -> PostDetail:
    summary = _to_summary(post)
    return PostDetail(
        **summary.model_dump(),
        content_html=post.content_html,
    )


async def list_public_posts(
    page: int, limit: int, category: str | None
) -> PaginatedResponse[PostSummary]:
    """List published posts paginated newest first."""
    filters: dict[str, object] = {"status": "published"}
    if category and category.strip():
        filters["category"] = category.strip()

    query = Post.find(filters)
    total = await query.count()
    skip = (page - 1) * limit
    docs = await query.sort("-published_at").skip(skip).limit(limit).to_list()
    pages = math.ceil(total / limit) if total > 0 else 0
    return PaginatedResponse(
        items=[_to_summary(doc) for doc in docs],
        total=total,
        page=page,
        limit=limit,
        pages=pages,
    )


async def get_public_post_by_slug(slug: str) -> PostDetail:
    """Return a single published post or 404 (never exposes drafts)."""
    post = await Post.find_one(Post.slug == slug, Post.status == "published")
    if post is None:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.")
    return _to_detail(post)


async def list_published_slugs() -> list[PostSlugItem]:
    """Return all published slugs and timestamps for sitemap generation."""
    docs = await Post.find(Post.status == "published").sort("-published_at").to_list()
    return [
        PostSlugItem(
            slug=doc.slug,
            updated_at=doc.updated_at,
            published_at=doc.published_at,
        )
        for doc in docs
    ]


async def list_admin_posts(
    page: int, limit: int, status_filter: str | None
) -> PaginatedResponse[PostSummary]:
    """List all posts (drafts and published) for the admin console."""
    filters: dict[str, object] = {}
    if status_filter in {"draft", "published"}:
        filters["status"] = status_filter
    query = Post.find(filters)
    total = await query.count()
    skip = (page - 1) * limit
    docs = await query.sort("-updated_at").skip(skip).limit(limit).to_list()
    pages = math.ceil(total / limit) if total > 0 else 0
    return PaginatedResponse(
        items=[_to_summary(doc) for doc in docs],
        total=total,
        page=page,
        limit=limit,
        pages=pages,
    )


async def get_admin_post(post_id: str) -> PostDetail:
    """Retrieve any post (draft or published) by ID for editing."""
    try:
        obj_id = PydanticObjectId(post_id)
    except Exception as exc:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.") from exc
    post = await Post.get(obj_id)
    if post is None:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.")
    return _to_detail(post)


async def create_post(payload: PostCreate, settings: Settings) -> PostDetail:
    """Create a new blog post, sanitising HTML and reserving a unique slug."""
    now = datetime.now(UTC)
    clean_title = sanitize_plain_text(payload.title)
    clean_html = sanitize_article_html(payload.content_html)
    desired_slug = slugify(payload.slug) if payload.slug else slugify(clean_title)
    unique_slug = await _ensure_unique_slug(desired_slug)

    cover = (
        CoverImage(
            url=payload.cover_image.url.strip(),
            alt=sanitize_plain_text(payload.cover_image.alt),
        )
        if payload.cover_image is not None
        else None
    )

    published_at = now if payload.status == "published" else None
    post = Post(
        title=clean_title,
        slug=unique_slug,
        excerpt=build_excerpt(payload.excerpt, clean_html),
        content_html=clean_html,
        cover_image=cover,
        category=sanitize_plain_text(payload.category) or "General",
        status=payload.status,
        published_at=published_at,
        created_at=now,
        updated_at=now,
        reading_time_minutes=compute_reading_time(clean_html),
    )
    await post.insert()

    if post.status == "published":
        await trigger_frontend_revalidation(
            settings,
            tags=["posts", f"post:{post.slug}"],
            paths=["/blog", f"/blog/{post.slug}", "/sitemap.xml", "/blog/rss.xml"],
        )
    return _to_detail(post)


async def update_post(post_id: str, payload: PostUpdate, settings: Settings) -> PostDetail:
    """Update an existing post and trigger revalidation when published."""
    try:
        obj_id = PydanticObjectId(post_id)
    except Exception as exc:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.") from exc
    post = await Post.get(obj_id)
    if post is None:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.")

    old_slug = post.slug
    if payload.title is not None:
        post.title = sanitize_plain_text(payload.title)
    if payload.slug is not None and payload.slug.strip():
        post.slug = await _ensure_unique_slug(slugify(payload.slug), exclude_id=post.id)
    if payload.content_html is not None:
        post.content_html = sanitize_article_html(payload.content_html)
        post.reading_time_minutes = compute_reading_time(post.content_html)
    if payload.excerpt is not None:
        post.excerpt = build_excerpt(payload.excerpt, post.content_html)
    elif payload.content_html is not None and not post.excerpt:
        post.excerpt = build_excerpt(None, post.content_html)
    if payload.clear_cover_image:
        post.cover_image = None
    elif payload.cover_image is not None:
        post.cover_image = CoverImage(
            url=payload.cover_image.url.strip(),
            alt=sanitize_plain_text(payload.cover_image.alt),
        )
    if payload.category is not None:
        post.category = sanitize_plain_text(payload.category) or post.category

    post.updated_at = datetime.now(UTC)
    await post.save()

    if post.status == "published":
        await trigger_frontend_revalidation(
            settings,
            tags=["posts", f"post:{old_slug}", f"post:{post.slug}"],
            paths=[
                "/blog",
                f"/blog/{old_slug}",
                f"/blog/{post.slug}",
                "/sitemap.xml",
                "/blog/rss.xml",
            ],
        )
    return _to_detail(post)


async def set_post_status(
    post_id: str,
    target_status: str,
    settings: Settings,
) -> PostDetail:
    """Publish or unpublish a post and revalidate public routes."""
    try:
        obj_id = PydanticObjectId(post_id)
    except Exception as exc:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.") from exc
    post = await Post.get(obj_id)
    if post is None:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.")

    now = datetime.now(UTC)
    if target_status == "published":
        post.status = "published"
        if post.published_at is None:
            post.published_at = now
    else:
        post.status = "draft"

    post.updated_at = now
    await post.save()

    await trigger_frontend_revalidation(
        settings,
        tags=["posts", f"post:{post.slug}"],
        paths=["/blog", f"/blog/{post.slug}", "/sitemap.xml", "/blog/rss.xml"],
    )
    return _to_detail(post)


async def delete_post(post_id: str, settings: Settings) -> None:
    """Delete a post permanently and purge public cache."""
    try:
        obj_id = PydanticObjectId(post_id)
    except Exception as exc:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.") from exc
    post = await Post.get(obj_id)
    if post is None:
        raise AppError(404, "POST_NOT_FOUND", "Article not found.")

    slug = post.slug
    was_published = post.status == "published"
    await post.delete()

    if was_published:
        await trigger_frontend_revalidation(
            settings,
            tags=["posts", f"post:{slug}"],
            paths=["/blog", f"/blog/{slug}", "/sitemap.xml", "/blog/rss.xml"],
        )
