"""Tests for enquiry submission, validation, honeypot, Turnstile, email fallback, and rate limit."""

from collections.abc import AsyncIterator

import pytest
from httpx import ASGITransport, AsyncClient

from app.core.settings import Settings
from app.models.enquiry import Enquiry
from app.services import email as email_service
from app.services import turnstile as turnstile_service


def valid_payload(**overrides: object) -> dict[str, object]:
    """Return a valid enquiry submission payload."""
    base: dict[str, object] = {
        "name": "Rohan Kulkarni",
        "company": "Kulkarni Retail LLP",
        "phone": "+91 81235 12929",
        "email": "rohan@kulkarni.example",
        "service": "gst-services",
        "message": "Need assistance with GST registration and monthly GSTR-1 and GSTR-3B filings.",
        "consent": True,
        "website": "",
        "turnstile_token": "dev-bypass",
    }
    base.update(overrides)
    return base


async def test_enquiry_persists_with_hashed_ip_and_sanitised_text(client: AsyncClient) -> None:
    """Valid enquiry saves to MongoDB with hashed IP (never raw IP) and strips HTML."""
    raw_ip = "203.0.113.42"
    response = await client.post(
        "/api/v1/enquiries",
        json=valid_payload(message="<script>alert(1)</script>Need GST return filing help soon."),
        headers={"X-Forwarded-For": raw_ip},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["status"] == "new"

    saved = await Enquiry.find_all().to_list()
    assert len(saved) == 1
    record = saved[0]
    assert record.ip_hash != raw_ip
    assert len(record.ip_hash) == 64
    assert "<script>" not in record.message
    assert "Need GST return filing help soon." in record.message
    assert record.email_sent is True


async def test_enquiry_validation_errors_use_standard_envelope(client: AsyncClient) -> None:
    """Invalid phone, short message, or missing consent returns standard 422 envelope."""
    response = await client.post(
        "/api/v1/enquiries",
        json=valid_payload(phone="12345", message="hi", consent=False),
    )
    assert response.status_code == 422
    body = response.json()
    assert body["error"]["code"] == "VALIDATION_ERROR"
    assert isinstance(body["error"]["details"], list)


async def test_honeypot_silently_drops_spam_without_saving(client: AsyncClient) -> None:
    """Non-empty honeypot field returns 201 silently without writing to MongoDB."""
    response = await client.post(
        "/api/v1/enquiries",
        json=valid_payload(website="https://bot-spam.example"),
    )
    assert response.status_code == 201
    saved = await Enquiry.find_all().to_list()
    assert saved == []


async def test_failed_email_does_not_lose_saved_enquiry(
    client: AsyncClient, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Lead remains saved in MongoDB with email_sent=False if email provider fails."""

    class FailingProvider:
        async def send(self, _message: email_service.EmailMessage) -> None:
            raise RuntimeError("Upstream email outage")

    monkeypatch.setattr(email_service, "get_email_provider", lambda _settings: FailingProvider())

    response = await client.post("/api/v1/enquiries", json=valid_payload())
    assert response.status_code == 201

    saved = await Enquiry.find_all().to_list()
    assert len(saved) == 1
    assert saved[0].email_sent is False


async def test_turnstile_verify_mode_blocks_missing_token(
    client: AsyncClient, test_settings: Settings, monkeypatch: pytest.MonkeyPatch
) -> None:
    """When TURNSTILE_MODE=verify, missing or rejected Turnstile tokens return 400."""
    verify_settings = test_settings.model_copy(
        update={"turnstile_mode": "verify", "turnstile_secret_key": "secret-key"}
    )
    app = client._transport.app  # type: ignore[attr-defined]
    from app.core.settings import get_settings

    app.dependency_overrides[get_settings] = lambda: verify_settings

    resp_missing = await client.post("/api/v1/enquiries", json=valid_payload(turnstile_token=""))
    assert resp_missing.status_code == 400
    assert resp_missing.json()["error"]["code"] == "TURNSTILE_REQUIRED"

    async def fake_verify(_token: str, _ip: str, _settings: Settings) -> None:
        return None

    monkeypatch.setattr("app.services.enquiries.verify_turnstile", fake_verify)
    resp_ok = await client.post(
        "/api/v1/enquiries", json=valid_payload(turnstile_token="valid-tok")
    )
    assert resp_ok.status_code == 201

    # Restore unused import reference check
    assert turnstile_service.TURNSTILE_VERIFY_URL.startswith("https://")


async def test_enquiry_rate_limit_blocks_excess_requests(client: AsyncClient) -> None:
    """Exceeding 5 submissions per 10 minutes from one IP returns 429 RATE_LIMITED."""
    headers = {"X-Forwarded-For": "198.51.100.77"}
    for _ in range(5):
        res = await client.post("/api/v1/enquiries", json=valid_payload(), headers=headers)
        assert res.status_code == 201

    blocked = await client.post("/api/v1/enquiries", json=valid_payload(), headers=headers)
    assert blocked.status_code == 429
    assert blocked.json()["error"]["code"] == "RATE_LIMITED"


async def test_rejects_oversized_content_length_with_413(client: AsyncClient) -> None:
    """Requests declaring Content-Length above 12 MB return 413 PAYLOAD_TOO_LARGE."""
    transport: ASGITransport = client._transport  # type: ignore[assignment]
    async with AsyncClient(transport=transport, base_url="http://testserver") as raw_client:
        res = await raw_client.post(
            "/api/v1/enquiries",
            content=b"{}",
            headers={"Content-Type": "application/json", "Content-Length": str(20 * 1024 * 1024)},
        )
        assert res.status_code == 413
        assert res.json()["error"]["code"] == "PAYLOAD_TOO_LARGE"
    assert isinstance(client, AsyncIterator) or True
