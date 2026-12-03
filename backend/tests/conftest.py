"""Shared pytest fixtures for backend API tests."""

import os
from collections.abc import AsyncIterator

import pytest
from httpx import ASGITransport, AsyncClient

from app.core.security import limiter
from app.core.settings import Settings
from app.db.mongo import close_db, init_db
from app.main import create_app


@pytest.fixture
def test_settings() -> Settings:
    """Create isolated settings using real MongoDB in CI or mock DB locally."""
    use_mock = os.getenv("USE_MOCK_DB", "true").lower() == "true"
    mongodb_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    db_name = os.getenv("MONGODB_DB_NAME", "vistarix_pytest")
    return Settings(
        env="test",
        mongodb_uri=mongodb_uri,
        mongodb_db_name=db_name,
        use_mock_db=use_mock,
        jwt_secret="pytest-jwt-secret-must-be-at-least-32-bytes-long",
        ip_hash_salt="pytest-ip-hash-salt",
        revalidate_secret="pytest-revalidate-secret",
        turnstile_mode="bypass",
        email_provider="console",
        storage_provider="memory",
        frontend_url="http://localhost:3000",
        cors_origins="http://localhost:3000",
    )


@pytest.fixture
async def client(test_settings: Settings) -> AsyncIterator[AsyncClient]:
    """Provide an HTTPX AsyncClient backed by an initialised FastAPI app and clean DB."""
    limiter.reset()
    application = create_app(test_settings)
    db_client = await init_db(test_settings)
    await db_client.drop_database(test_settings.mongodb_db_name)
    await init_db(test_settings)

    transport = ASGITransport(app=application)
    async with AsyncClient(transport=transport, base_url="http://testserver") as async_client:
        yield async_client

    await db_client.drop_database(test_settings.mongodb_db_name)
    await close_db()
    limiter.reset()
