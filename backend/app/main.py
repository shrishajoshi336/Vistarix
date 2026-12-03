"""FastAPI application entrypoint for Vistarix Consulting Services."""

import logging
from collections.abc import AsyncIterator, Awaitable, Callable
from contextlib import asynccontextmanager
from uuid import uuid4

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi.middleware import SlowAPIMiddleware

from app.api.v1.router import api_v1_router
from app.core.errors import build_error_payload, register_error_handlers
from app.core.logging import configure_logging, request_id_ctx
from app.core.security import hash_password, limiter
from app.core.settings import Settings, get_settings
from app.db.mongo import close_db, init_db
from app.models.admin import Admin

MAX_REQUEST_BODY_BYTES = 12 * 1024 * 1024  # 12 MB ceiling (allows 10 MB PDF uploads)
logger = logging.getLogger(__name__)


def create_app(custom_settings: Settings | None = None) -> FastAPI:
    """Construct and configure the FastAPI application."""
    settings = custom_settings or get_settings()
    configure_logging(settings.log_level)

    @asynccontextmanager
    async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
        await init_db(settings)
        if settings.env == "test" and settings.e2e_admin_email and settings.e2e_admin_password:
            email = settings.e2e_admin_email.strip().lower()
            existing = await Admin.find_one(Admin.email == email)
            if existing is None:
                await Admin(
                    email=email,
                    password_hash=hash_password(settings.e2e_admin_password),
                ).insert()
        try:
            yield
        finally:
            await close_db()

    application = FastAPI(
        title="Vistarix Consulting Services API",
        version="0.1.0",
        docs_url=None if settings.is_production else "/docs",
        redoc_url=None,
        openapi_url=None if settings.is_production else "/openapi.json",
        lifespan=lifespan,
    )

    if custom_settings is not None:
        application.dependency_overrides[get_settings] = lambda: custom_settings

    application.state.limiter = limiter
    application.add_middleware(SlowAPIMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Content-Type", "X-CSRF-Protect", "X-Requested-With"],
    )

    @application.middleware("http")
    async def request_context_and_security_middleware(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        req_id = request.headers.get("x-request-id") or uuid4().hex[:12]
        token = request_id_ctx.set(req_id)

        try:
            content_length = request.headers.get("content-length")
            if content_length:
                try:
                    if int(content_length) > MAX_REQUEST_BODY_BYTES:
                        return JSONResponse(
                            status_code=413,
                            content=build_error_payload(
                                "PAYLOAD_TOO_LARGE",
                                "Request body exceeds maximum allowed size.",
                            ),
                        )
                except ValueError:
                    return JSONResponse(
                        status_code=400,
                        content=build_error_payload(
                            "INVALID_CONTENT_LENGTH",
                            "Malformed Content-Length header.",
                        ),
                    )

            response = await call_next(request)
            response.headers["X-Request-ID"] = req_id
            response.headers["X-Content-Type-Options"] = "nosniff"
            response.headers["X-Frame-Options"] = "DENY"
            response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
            response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
            response.headers["Content-Security-Policy"] = (
                "default-src 'none'; frame-ancestors 'none'"
            )
            if settings.is_production:
                response.headers["Strict-Transport-Security"] = (
                    "max-age=63072000; includeSubDomains; preload"
                )
            if request.url.path.startswith("/api/v1/auth") or request.url.path.startswith(
                "/api/v1/admin"
            ):
                response.headers["Cache-Control"] = "no-store"

            logger.info(
                "HTTP %s %s -> %s",
                request.method,
                request.url.path,
                response.status_code,
            )
            return response
        finally:
            request_id_ctx.reset(token)

    register_error_handlers(application)
    application.include_router(api_v1_router)
    return application


app = create_app()
