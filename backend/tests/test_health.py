"""Health endpoint and security header tests."""

from httpx import AsyncClient


async def test_health_endpoint_returns_ok_and_security_headers(client: AsyncClient) -> None:
    """Verify /api/v1/health reports ok status, database ok, and strict security headers."""
    response = await client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}
    assert response.headers.get("x-content-type-options") == "nosniff"
    assert response.headers.get("x-frame-options") == "DENY"
    assert response.headers.get("x-request-id")
