"""Health endpoint, security header, and database client compatibility tests."""

from collections.abc import Sequence
from typing import Any

from beanie import Document
from beanie.odm.utils.init import Initializer
from httpx import AsyncClient
from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from pytest import MonkeyPatch

from app.core.settings import Settings
from app.db import mongo


async def test_health_endpoint_returns_ok_and_security_headers(client: AsyncClient) -> None:
    """Verify /api/v1/health reports ok status, database ok, and strict security headers."""
    response = await client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}
    assert response.headers.get("x-content-type-options") == "nosniff"
    assert response.headers.get("x-frame-options") == "DENY"
    assert response.headers.get("x-request-id")


async def test_init_db_uses_pymongo_async_client_for_real_mongo(
    monkeypatch: MonkeyPatch,
) -> None:
    """Verify non-mock init_db uses AsyncMongoClient compatible with Beanie 2.2+."""
    captured: dict[str, object] = {}

    async def fake_init_beanie(
        database: AsyncDatabase[Any],
        document_models: Sequence[type[Document]],
    ) -> None:
        initializer = Initializer(database=database, document_models=document_models)
        captured["database"] = initializer.database
        captured["client"] = database.client

    monkeypatch.setattr(mongo, "init_beanie", fake_init_beanie)

    settings = Settings(
        env="test",
        use_mock_db=False,
        mongodb_uri="mongodb://127.0.0.1:27017",
        mongodb_db_name="vistarix_unit_check",
    )
    client = await mongo.init_db(settings)
    try:
        assert isinstance(client, AsyncMongoClient)
        assert captured["client"] is client
    finally:
        await mongo.close_db()
