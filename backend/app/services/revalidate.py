"""On-demand Next.js cache revalidation trigger."""

import logging
import os

import httpx

from app.core.settings import Settings

logger = logging.getLogger(__name__)


async def trigger_frontend_revalidation(
    settings: Settings,
    *,
    tags: list[str] | None = None,
    paths: list[str] | None = None,
) -> None:
    """Notify Next.js /api/revalidate endpoint to purge cached posts or documents."""
    frontend_base = settings.frontend_url.strip().rstrip("/")
    if not frontend_base or not settings.revalidate_secret:
        return
    if os.getenv("PYTEST_CURRENT_TEST"):
        # Unit pytest runs do not start a Next.js server; E2E exercises real revalidation.
        return

    url = f"{frontend_base}/api/revalidate"
    payload = {
        "tags": tags or [],
        "paths": paths or [],
    }
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.post(
                url,
                json=payload,
                headers={"x-revalidate-secret": settings.revalidate_secret},
            )
            if response.status_code >= 400:
                logger.warning(
                    "Frontend revalidation returned status %s",
                    response.status_code,
                )
    except httpx.HTTPError as exc:
        logger.warning("Frontend revalidation failed (%s)", type(exc).__name__)
