"""Admin authentication routes (login, refresh, logout, profile)."""

from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response

from app.core.errors import AppError
from app.core.security import REFRESH_COOKIE_NAME, decode_jwt_token, limiter
from app.core.settings import Settings, get_settings
from app.models.admin import Admin
from app.schemas.auth import AdminProfile, LoginRequest, MessageResponse
from app.services.auth import (
    authenticate_admin,
    clear_auth_cookies,
    get_current_admin,
    require_csrf,
    set_auth_cookies,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=AdminProfile)
@limiter.limit(lambda: get_settings().rate_limit_login)
async def login(
    request: Request,
    response: Response,
    payload: LoginRequest,
    settings: Annotated[Settings, Depends(get_settings)],
) -> AdminProfile:
    """Authenticate single admin user and issue httpOnly JWT cookies."""
    del request
    admin = await authenticate_admin(payload.email, payload.password, settings)
    set_auth_cookies(response, str(admin.id), settings)
    return AdminProfile(id=str(admin.id), email=admin.email)


@router.post("/refresh", response_model=AdminProfile)
async def refresh_session(
    request: Request,
    response: Response,
    settings: Annotated[Settings, Depends(get_settings)],
    _csrf: Annotated[None, Depends(require_csrf)],
) -> AdminProfile:
    """Issue a fresh access cookie using a valid refresh cookie."""
    refresh_token = request.cookies.get(REFRESH_COOKIE_NAME)
    if not refresh_token:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.")
    admin_id = decode_jwt_token(refresh_token, "refresh", settings.jwt_secret)
    admin = await Admin.get(admin_id)
    if admin is None:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.")
    set_auth_cookies(response, str(admin.id), settings)
    return AdminProfile(id=str(admin.id), email=admin.email)


@router.post("/logout", response_model=MessageResponse)
async def logout(
    response: Response,
    settings: Annotated[Settings, Depends(get_settings)],
    _csrf: Annotated[None, Depends(require_csrf)],
) -> MessageResponse:
    """Clear authentication cookies."""
    clear_auth_cookies(response, settings)
    return MessageResponse(message="Signed out.")


@router.get("/me", response_model=AdminProfile)
async def read_profile(admin: Annotated[Admin, Depends(get_current_admin)]) -> AdminProfile:
    """Return authenticated admin profile."""
    return AdminProfile(id=str(admin.id), email=admin.email)
