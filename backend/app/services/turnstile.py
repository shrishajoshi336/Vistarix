"""Cloudflare Turnstile server-side verification service."""

import logging

import httpx

from app.core.errors import AppError
from app.core.settings import Settings

logger = logging.getLogger(__name__)

TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"


async def verify_turnstile(token: str, remote_ip: str, settings: Settings) -> None:
    """Validate Turnstile token unless explicit bypass mode is configured for non-prod/testing."""
    if settings.turnstile_mode == "bypass":
        if settings.is_production:
            raise AppError(
                500,
                "SERVER_MISCONFIGURED",
                "Bot verification is improperly configured.",
            )
        return

    if not token.strip():
        raise AppError(400, "TURNSTILE_REQUIRED", "Please complete the verification check.")

    if not settings.turnstile_secret_key:
        logger.error("Turnstile verification active without TURNSTILE_SECRET_KEY")
        raise AppError(500, "SERVER_MISCONFIGURED", "Verification service unavailable.")

    try:
        async with httpx.AsyncClient(timeout=6.0) as client:
            response = await client.post(
                TURNSTILE_VERIFY_URL,
                data={
                    "secret": settings.turnstile_secret_key,
                    "response": token,
                    "remoteip": remote_ip,
                },
            )
            response.raise_for_status()
            payload = response.json()
    except httpx.HTTPError as exc:
        logger.warning("Turnstile network verification failed: %s", type(exc).__name__)
        raise AppError(
            502,
            "VERIFICATION_UNAVAILABLE",
            "Could not verify submission right now. Please try again.",
        ) from exc

    if not payload.get("success"):
        raise AppError(
            400,
            "TURNSTILE_FAILED",
            "Verification failed or expired. Please complete the check again.",
        )
