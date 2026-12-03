"""Upload validation (magic bytes, WebP conversion, PDF limits) and documents lifecycle tests."""

from io import BytesIO

from httpx import AsyncClient
from PIL import Image

from app.core.security import hash_password
from app.models.admin import Admin


async def _login_admin(client: AsyncClient) -> dict[str, str]:
    await Admin(
        email="docs@vistarix.example", password_hash=hash_password("StrongPass#2026")
    ).insert()
    res = await client.post(
        "/api/v1/auth/login",
        json={"email": "docs@vistarix.example", "password": "StrongPass#2026"},
    )
    assert res.status_code == 200
    return {"X-CSRF-Protect": "1"}


def _make_png_bytes() -> bytes:
    buf = BytesIO()
    Image.new("RGB", (40, 30), color=(15, 28, 54)).save(buf, format="PNG")
    return buf.getvalue()


async def test_image_upload_validates_magic_bytes_and_converts_to_webp(client: AsyncClient) -> None:
    """Fake image bytes fail validation; valid PNG re-encodes to WebP and serves via /media."""
    csrf = await _login_admin(client)

    fake = await client.post(
        "/api/v1/admin/uploads/image",
        headers=csrf,
        files={"file": ("evil.png", b"<html><script>alert(1)</script></html>", "image/png")},
    )
    assert fake.status_code == 400
    assert fake.json()["error"]["code"] == "INVALID_IMAGE"

    valid = await client.post(
        "/api/v1/admin/uploads/image",
        headers=csrf,
        files={"file": ("ledger.png", _make_png_bytes(), "image/png")},
    )
    assert valid.status_code == 201
    uploaded = valid.json()
    assert uploaded["url"].startswith("/api/v1/media/")

    media_res = await client.get(uploaded["url"])
    assert media_res.status_code == 200
    assert media_res.headers["content-type"] == "image/webp"


async def test_pdf_document_upload_replace_and_delete(client: AsyncClient) -> None:
    """PDF uploads validate %PDF- header, list on /documents, and support replace/delete."""
    csrf = await _login_admin(client)

    bad_pdf = await client.post(
        "/api/v1/admin/documents",
        headers=csrf,
        data={"title": "Not a PDF", "description": "Spoofed payload"},
        files={"file": ("checklist.pdf", b"not-a-real-pdf", "application/pdf")},
    )
    assert bad_pdf.status_code == 400
    assert bad_pdf.json()["error"]["code"] == "INVALID_PDF"

    pdf_v1 = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n"
    created = await client.post(
        "/api/v1/admin/documents",
        headers=csrf,
        data={"title": "GST Monthly Checklist", "description": "Typical monthly records list."},
        files={"file": ("gst-checklist.pdf", pdf_v1, "application/pdf")},
    )
    assert created.status_code == 201
    doc = created.json()
    assert doc["title"] == "GST Monthly Checklist"
    assert doc["file_size_bytes"] == len(pdf_v1)

    pub = await client.get("/api/v1/documents")
    assert pub.status_code == 200
    assert pub.json()["total"] == 1

    pdf_v2 = b"%PDF-1.4\n% Updated version\n%%EOF\n"
    replaced = await client.put(
        f"/api/v1/admin/documents/{doc['id']}",
        headers=csrf,
        data={"title": "GST Monthly Checklist (Updated)"},
        files={"file": ("gst-checklist-v2.pdf", pdf_v2, "application/pdf")},
    )
    assert replaced.status_code == 200
    assert replaced.json()["title"] == "GST Monthly Checklist (Updated)"
    assert replaced.json()["file_size_bytes"] == len(pdf_v2)

    deleted = await client.delete(f"/api/v1/admin/documents/{doc['id']}", headers=csrf)
    assert deleted.status_code == 200
    assert (await client.get("/api/v1/documents")).json()["total"] == 0
