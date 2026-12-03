"""Blog post lifecycle, HTML sanitisation, slug uniqueness, and revalidation tests."""

import pytest
from httpx import AsyncClient

from app.core.security import hash_password
from app.models.admin import Admin


async def _login_admin(client: AsyncClient) -> dict[str, str]:
    await Admin(
        email="editor@vistarix.example", password_hash=hash_password("StrongPass#2026")
    ).insert()
    res = await client.post(
        "/api/v1/auth/login",
        json={"email": "editor@vistarix.example", "password": "StrongPass#2026"},
    )
    assert res.status_code == 200
    return {"X-CSRF-Protect": "1"}


async def test_post_lifecycle_sanitisation_and_revalidation(
    client: AsyncClient, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Drafts stay hidden; publishing exposes post & triggers revalidation; HTML is sanitised."""
    csrf = await _login_admin(client)
    revalidated_calls: list[dict[str, object]] = []

    async def fake_revalidate(_settings: object, *, tags=None, paths=None) -> None:
        revalidated_calls.append({"tags": tags, "paths": paths})

    monkeypatch.setattr("app.services.posts.trigger_frontend_revalidation", fake_revalidate)

    created = await client.post(
        "/api/v1/admin/posts",
        headers=csrf,
        json={
            "title": "Understanding Input Tax Credit Records",
            "category": "GST",
            "content_html": (
                "<h2>Why ITC Matching Matters</h2>"
                '<p onclick="evil()">Keep invoices organised.<script>alert(9)</script></p>'
            ),
            "cover_image": {
                "url": "/api/v1/media/sample",
                "alt": "Ledger notebook and pen on a desk",
            },
        },
    )
    assert created.status_code == 201
    post = created.json()
    assert post["status"] == "draft"
    assert post["slug"] == "understanding-input-tax-credit-records"
    assert "<script>" not in post["content_html"]
    assert "onclick" not in post["content_html"]

    # Draft is NOT publicly visible
    pub_list = await client.get("/api/v1/posts")
    assert pub_list.status_code == 200
    assert pub_list.json()["total"] == 0
    draft_fetch = await client.get(f"/api/v1/posts/{post['slug']}")
    assert draft_fetch.status_code == 404

    # Duplicate title gets -2 slug suffix
    dup = await client.post(
        "/api/v1/admin/posts",
        headers=csrf,
        json={
            "title": "Understanding Input Tax Credit Records",
            "category": "GST",
            "content_html": "<p>Second article draft.</p>",
        },
    )
    assert dup.status_code == 201
    assert dup.json()["slug"] == "understanding-input-tax-credit-records-2"

    # Publish first post
    published = await client.post(f"/api/v1/admin/posts/{post['id']}/publish", headers=csrf)
    assert published.status_code == 200
    assert published.json()["status"] == "published"
    assert published.json()["published_at"] is not None
    assert len(revalidated_calls) == 1

    pub_detail = await client.get(f"/api/v1/posts/{post['slug']}")
    assert pub_detail.status_code == 200
    assert pub_detail.json()["title"] == "Understanding Input Tax Credit Records"

    slugs_res = await client.get("/api/v1/posts/slugs")
    assert slugs_res.status_code == 200
    assert [s["slug"] for s in slugs_res.json()] == [post["slug"]]

    # Unpublish removes from public view
    unpublished = await client.post(f"/api/v1/admin/posts/{post['id']}/unpublish", headers=csrf)
    assert unpublished.status_code == 200
    assert unpublished.json()["status"] == "draft"
    assert (await client.get(f"/api/v1/posts/{post['slug']}")).status_code == 404

    # Delete post
    deleted = await client.delete(f"/api/v1/admin/posts/{post['id']}", headers=csrf)
    assert deleted.status_code == 200
    assert (await client.get(f"/api/v1/admin/posts/{post['id']}")).status_code == 404
