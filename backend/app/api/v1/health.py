"""Health check endpoint."""

from typing import Annotated

from fastapi import APIRouter, Depends

from app.core.settings import Settings, get_settings
from app.db.mongo import ping_db
from app.schemas.common import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
async def health_check(
    settings: Annotated[Settings, Depends(get_settings)],
) -> HealthResponse:
    """Return service and database liveness."""
    db_ok = await ping_db(settings)
    return HealthResponse(
        status="ok",
        database="ok" if db_ok else "unavailable",
    )
