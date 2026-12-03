"""
LOCAL DEVELOPMENT ONLY demo seed script.

Refuses to run when ENV=production. Populates a local admin user, two cautious
evergreen blog posts, one sample PDF checklist (stored in MongoDB dev_media,
never on local disk), and one sample enquiry for local testing.

Usage (from `backend/`):
    python -m app.scripts.seed_local
"""

from __future__ import annotations

import asyncio
import sys
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta
from uuid import uuid4

from app.core.security import hash_ip, hash_password
from app.core.settings import get_settings
from app.db.mongo import close_db, init_db
from app.models.admin import Admin
from app.models.dev_media import DevMedia
from app.models.document import DocumentResource
from app.models.enquiry import Enquiry
from app.models.post import Post


@dataclass(frozen=True)
class _SeedPost:
    title: str
    slug: str
    category: str
    excerpt: str
    content_html: str
    reading_time_minutes: int
    published_at: datetime


SAMPLE_PDF = (
    b"%PDF-1.4\n"
    b"1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n"
    b"2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n"
    b"3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] >>endobj\n"
    b"xref\n0 4\n0000000000 65535 f \n"
    b"trailer<< /Size 4 /Root 1 0 R >>\nstartxref\n0\n%%EOF\n"
)


async def seed_local_data() -> None:
    """Populate local development database when ENV != production."""
    settings = get_settings()
    if settings.is_production:
        raise RuntimeError("Refusing to seed demo data in production (ENV=production).")

    await init_db(settings)
    try:
        now = datetime.now(UTC)

        # 1. Local demo admin (demo credentials for localhost only)
        if await Admin.count() == 0:
            await Admin(
                email="admin@vistarix.local",
                password_hash=hash_password("LocalDemoPass#2026"),
                created_at=now,
                updated_at=now,
            ).insert()

        # 2. Sample evergreen blog posts
        sample_posts = [
            _SeedPost(
                title="Monthly Bookkeeping Habits That Simplify GST Reconciliation",
                slug="monthly-bookkeeping-habits-for-gst-reconciliation",
                category="GST",
                excerpt=(
                    "Consistent invoice numbering, weekly bank checks, and timely supplier "
                    "follow-ups keep monthly Input Tax Credit matching straightforward."
                ),
                content_html=(
                    "<h2>Why monthly discipline helps</h2>"
                    "<p>When sales invoices, credit notes, and purchase bills are recorded "
                    "weekly, matching Input Tax Credit (ITC) before filing becomes routine.</p>"
                    "<h3>Three practical habits</h3>"
                    "<ul>"
                    "<li>Keep purchase bills paired with supplier GSTIN verification.</li>"
                    "<li>Reconcile bank statements (BRS) before month-end close.</li>"
                    "<li>Flag missing vendor invoices early so corrections remain orderly.</li>"
                    "</ul>"
                ),
                reading_time_minutes=2,
                published_at=now - timedelta(days=3),
            ),
            _SeedPost(
                title="Preparing Typical Records for Annual ITR Filing",
                slug="preparing-typical-records-for-annual-itr-filing",
                category="Income Tax",
                excerpt=(
                    "Organising Form 16, bank interest summaries, and AIS/Form 26AS checks "
                    "ahead of consultation makes income tax preparation calm and systematic."
                ),
                content_html=(
                    "<h2>Start with portal statements</h2>"
                    "<p>Before drafting an Income Tax Return, review your Annual Information "
                    "Statement (AIS) and Form 26AS alongside salary or business records.</p>"
                    "<blockquote>Every return computation relies on verified supporting "
                    "documents rather than estimates.</blockquote>"
                ),
                reading_time_minutes=2,
                published_at=now - timedelta(days=1),
            ),
        ]

        for item in sample_posts:
            existing = await Post.find_one(Post.slug == item.slug)
            if existing is None:
                await Post(
                    title=item.title,
                    slug=item.slug,
                    category=item.category,
                    excerpt=item.excerpt,
                    content_html=item.content_html,
                    status="published",
                    published_at=item.published_at,
                    created_at=now,
                    updated_at=now,
                    reading_time_minutes=item.reading_time_minutes,
                ).insert()

        # 3. Sample PDF resource stored in MongoDB dev_media (never local disk)
        if await DocumentResource.count() == 0:
            media_id = uuid4().hex
            await DevMedia(
                media_id=media_id,
                filename="gst-monthly-checklist-demo.pdf",
                content_type="application/pdf",
                data=SAMPLE_PDF,
                created_at=now,
            ).insert()
            await DocumentResource(
                title="Sample Monthly Bookkeeping & GST Checklist (Local Demo)",
                description=(
                    "Typical monthly records requested during consultation. Local demo asset only."
                ),
                file_url=f"/api/v1/media/{media_id}",
                storage_key=media_id,
                file_size_bytes=len(SAMPLE_PDF),
                created_at=now,
            ).insert()

        # 4. Sample enquiry
        if await Enquiry.count() == 0:
            await Enquiry(
                name="Sample Local Enquiry",
                company="Demo Retail Pvt Ltd",
                phone="+91 81235 12929",
                email="demo-enquiry@example.in",
                service="accounting-bookkeeping",
                message="Local seed enquiry for reviewing the admin enquiries table.",
                consent_at=now,
                ip_hash=hash_ip("127.0.0.1", settings.ip_hash_salt),
                user_agent="seed_local/1.0",
                status="new",
                email_sent=False,
                created_at=now,
            ).insert()

        print("Local demo data seeded (admin@vistarix.local / LocalDemoPass#2026).")
    finally:
        await close_db()


def main() -> int:
    """CLI entrypoint."""
    try:
        asyncio.run(seed_local_data())
    except RuntimeError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
