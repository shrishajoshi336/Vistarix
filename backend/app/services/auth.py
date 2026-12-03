"""Admin authentication service: Argon2id verification, temporary lockout, and JWT cookies."""

from datetime import UTC, datetime, timedelta
from typing import Annotated

from fastapi import Depends, Request, Response

from app.core.errors import AppError
from app.core.security import (
    ACCESS_COOKIE_NAME,
    REFRESH_COOKIE_NAME,
    create_jwt_token,
    decode_jwt_token,
    hash_password,
    needs_rehash,
    verify_csrf_request,
    verify_password,
)
from app.core.settings import Settings, get_settings
from app.models.admin import Admin

MAX_FAILED_ATTEMPTS = 5
LOCKOUT_MINUTES = 15
GENERIC_LOGIN_ERROR = "Invalid credentials or account temporarily locked."


def _utc_aware(dt: datetime) -> datetime:
    return dt if dt.tzinfo is not None else dt.replace(tzinfo=UTC)


def set_auth_cookies(response: Response, admin_id: str, settings: Settings) -> None:
    """Attach httpOnly access and refresh cookies."""
    access_ttl = timedelta(minutes=settings.jwt_access_expire_minutes)
    refresh_ttl = timedelta(days=settings.jwt_refresh_expire_days)

    access_token = create_jwt_token(admin_id, "access", access_ttl, settings.jwt_secret)
    refresh_token = create_jwt_token(admin_id, "refresh", refresh_ttl, settings.jwt_secret)

    response.set_cookie(
        key=ACCESS_COOKIE_NAME,
        value=access_token,
        httponly=True,
        secure=settings.is_production,
        samesite="lax",
        path="/",
        max_age=int(access_ttl.total_seconds()),
    )
    response.set_cookie(
        key=REFRESH_COOKIE_NAME,
        value=refresh_token,
        httponly=True,
        secure=settings.is_production,
        samesite="lax",
        path="/",
        max_age=int(refresh_ttl.total_seconds()),
    )


def clear_auth_cookies(response: Response, settings: Settings) -> None:
    """Remove access and refresh cookies on logout."""
    for cookie_name in (ACCESS_COOKIE_NAME, REFRESH_COOKIE_NAME):
        response.delete_cookie(
            key=cookie_name,
            path="/",
            secure=settings.is_production,
            samesite="lax",
        )


async def authenticate_admin(email: str, password: str, settings: Settings) -> Admin:
    """Verify admin credentials with brute-force lockout protection."""
    normalized_email = email.strip().lower()
    admin = await Admin.find_one(Admin.email == normalized_email)
    now = datetime.now(UTC)

    if admin is None:
        # Constant-ish time dummy hash check to prevent timing enumeration
        verify_password(password, hash_password("dummy-timing-guard"))
        raise AppError(401, "INVALID_CREDENTIALS", GENERIC_LOGIN_ERROR)

    if admin.locked_until is not None and _utc_aware(admin.locked_until) > now:
        raise AppError(429, "ACCOUNT_LOCKED", GENERIC_LOGIN_ERROR)

    if not verify_password(password, admin.password_hash):
        admin.failed_login_attempts += 1
        if admin.failed_login_attempts >= MAX_FAILED_ATTEMPTS:
            admin.locked_until = now + timedelta(minutes=LOCKOUT_MINUTES)
            admin.failed_login_attempts = 0
        admin.updated_at = now
        await admin.save()
        if admin.locked_until is not None and _utc_aware(admin.locked_until) > now:
            raise AppError(429, "ACCOUNT_LOCKED", GENERIC_LOGIN_ERROR)
        raise AppError(401, "INVALID_CREDENTIALS", GENERIC_LOGIN_ERROR)

    admin.failed_login_attempts = 0
    admin.locked_until = None
    if needs_rehash(admin.password_hash):
        admin.password_hash = hash_password(password)
    admin.updated_at = now
    await admin.save()
    return admin


async def get_current_admin(
    request: Request,
    settings: Annotated[Settings, Depends(get_settings)],
) -> Admin:
    """Validate access JWT cookie and return the authenticated Admin record."""
    token = request.cookies.get(ACCESS_COOKIE_NAME)
    if not token:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.")

    admin_id = decode_jwt_token(token, "access", settings.jwt_secret)
    admin = await Admin.get(admin_id)
    if admin is None:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.")
    return admin


async def require_csrf(
    request: Request,
    settings: Annotated[Settings, Depends(get_settings)],
) -> None:
    """Dependency enforcing CSRF verification on state-changing admin requests."""
    verify_csrf_request(request, settings)
