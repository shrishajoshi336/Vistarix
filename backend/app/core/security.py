"""Security helpers: Argon2id passwords, JWT cookies, CSRF check, IP hashing, and nh3 sanitising."""

import hashlib
import hmac
from datetime import UTC, datetime, timedelta
from typing import Any
from urllib.parse import urlparse

import jwt
import nh3
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from fastapi import Request
from slowapi import Limiter

from app.core.errors import AppError
from app.core.settings import Settings

ACCESS_COOKIE_NAME = "vcs_access"
REFRESH_COOKIE_NAME = "vcs_refresh"
CSRF_HEADER_NAME = "x-csrf-protect"

_password_hasher = PasswordHasher()

ALLOWED_ARTICLE_TAGS: set[str] = {
    "h2",
    "h3",
    "p",
    "strong",
    "b",
    "em",
    "i",
    "a",
    "ul",
    "ol",
    "li",
    "blockquote",
    "img",
    "br",
}

ALLOWED_ARTICLE_ATTRIBUTES: dict[str, set[str]] = {
    "a": {"href", "title"},
    "img": {"src", "alt", "title"},
}


def hash_password(password: str) -> str:
    """Hash a password with Argon2id."""
    return _password_hasher.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    """Verify a password against its Argon2id hash."""
    try:
        return _password_hasher.verify(password_hash, password)
    except VerifyMismatchError:
        return False


def needs_rehash(password_hash: str) -> bool:
    """Check whether an existing Argon2 hash parameters need upgrading."""
    return _password_hasher.check_needs_rehash(password_hash)


def hash_ip(raw_ip: str, salt: str) -> str:
    """One-way HMAC-SHA256 digest of client IP; raw IPs are never stored."""
    return hmac.new(salt.encode("utf-8"), raw_ip.encode("utf-8"), hashlib.sha256).hexdigest()


def extract_client_ip(request: Request) -> str:
    """Extract best-effort client IP from X-Forwarded-For or connection socket."""
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        first_hop = forwarded.split(",")[0].strip()
        if first_hop:
            return first_hop
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


limiter = Limiter(key_func=extract_client_ip)


def sanitize_plain_text(value: str) -> str:
    """Strip all HTML tags and normalise whitespace for plain-text form fields."""
    cleaned = nh3.clean(value, tags=set())
    return cleaned.strip()


def sanitize_article_html(html: str) -> str:
    """Sanitise Tiptap article HTML strictly to allowed tags and safe URL schemes."""
    return nh3.clean(
        html,
        tags=ALLOWED_ARTICLE_TAGS,
        attributes=ALLOWED_ARTICLE_ATTRIBUTES,
        url_schemes={"http", "https", "mailto"},
        link_rel="noopener noreferrer",
        strip_comments=True,
    )


def create_jwt_token(
    subject: str,
    token_type: str,
    expires_delta: timedelta,
    secret: str,
) -> str:
    """Mint a signed HS256 JWT token."""
    now = datetime.now(UTC)
    payload: dict[str, Any] = {
        "sub": subject,
        "type": token_type,
        "iat": now,
        "exp": now + expires_delta,
    }
    return jwt.encode(payload, secret, algorithm="HS256")


def decode_jwt_token(token: str, expected_type: str, secret: str) -> str:
    """Decode and validate a JWT token, returning its subject or raising AppError."""
    try:
        payload = jwt.decode(token, secret, algorithms=["HS256"])
    except jwt.PyJWTError as exc:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.") from exc

    subject = payload.get("sub")
    token_type = payload.get("type")
    if not isinstance(subject, str) or token_type != expected_type:
        raise AppError(401, "UNAUTHORIZED", "Authentication required.")
    return subject


def verify_csrf_request(request: Request, settings: Settings) -> None:
    """Enforce custom CSRF header + Origin/Referer validation on state-changing admin routes."""
    if request.headers.get(CSRF_HEADER_NAME) != "1":
        raise AppError(403, "CSRF_FAILED", "Missing security verification header.")

    origin = request.headers.get("origin") or request.headers.get("referer")
    if origin:
        parsed = urlparse(origin)
        origin_base = f"{parsed.scheme}://{parsed.netloc}".rstrip("/")
        allowed = {o.rstrip("/") for o in settings.cors_origin_list}
        # Allow local Next.js/proxied test host origins in non-production
        if settings.is_production and origin_base not in allowed:
            raise AppError(403, "CSRF_FAILED", "Request origin not permitted.")
