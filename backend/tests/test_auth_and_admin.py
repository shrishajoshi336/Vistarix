"""Authentication, CSRF, and account lockout tests."""

from httpx import AsyncClient

from app.core.security import hash_password
from app.models.admin import Admin


async def _seed_admin(
    email: str = "admin@vistarix.example", password: str = "StrongPass#2026"
) -> Admin:
    admin = Admin(email=email, password_hash=hash_password(password))
    await admin.insert()
    return admin


async def test_admin_endpoints_reject_unauthenticated_requests(client: AsyncClient) -> None:
    """Admin routes return 401 UNAUTHORIZED when no cookie is present."""
    for path in ("/api/v1/auth/me", "/api/v1/admin/posts", "/api/v1/admin/documents"):
        res = await client.get(path)
        assert res.status_code == 401
        assert res.json()["error"]["code"] == "UNAUTHORIZED"


async def test_login_lockout_after_five_failures(client: AsyncClient) -> None:
    """Wrong passwords trigger temporary account lockout after 5 failures."""
    await _seed_admin()

    for _ in range(4):
        bad = await client.post(
            "/api/v1/auth/login",
            json={"email": "admin@vistarix.example", "password": "wrong-password"},
        )
        assert bad.status_code == 401

    locked = await client.post(
        "/api/v1/auth/login",
        json={"email": "admin@vistarix.example", "password": "wrong-password"},
    )
    assert locked.status_code == 429
    assert locked.json()["error"]["code"] == "ACCOUNT_LOCKED"


async def test_cookie_session_refresh_and_csrf_flow(client: AsyncClient) -> None:
    """Valid login sets httpOnly cookies, /auth/refresh rotates, and CSRF guards mutations."""
    await _seed_admin("owner@vistarix.example", "OwnerSecret#2026")

    ok = await client.post(
        "/api/v1/auth/login",
        json={"email": "owner@vistarix.example", "password": "OwnerSecret#2026"},
    )
    assert ok.status_code == 200
    assert ok.json()["email"] == "owner@vistarix.example"

    me = await client.get("/api/v1/auth/me")
    assert me.status_code == 200
    assert me.json()["email"] == "owner@vistarix.example"

    refreshed = await client.post("/api/v1/auth/refresh", headers={"X-CSRF-Protect": "1"})
    assert refreshed.status_code == 200

    # Mutating call without CSRF header must fail with 403
    no_csrf = await client.post("/api/v1/auth/logout")
    assert no_csrf.status_code == 403
    assert no_csrf.json()["error"]["code"] == "CSRF_FAILED"

    with_csrf = await client.post("/api/v1/auth/logout", headers={"X-CSRF-Protect": "1"})
    assert with_csrf.status_code == 200

    after_logout = await client.get("/api/v1/auth/me")
    assert after_logout.status_code == 401
