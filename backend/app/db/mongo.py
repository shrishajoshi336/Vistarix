"""MongoDB / Beanie connection lifecycle with optional mock engine for isolated tests."""

import inspect
import logging
from typing import Any

import mongomock_motor
from beanie import Document, init_beanie
from pymongo import AsyncMongoClient

from app.core.settings import Settings
from app.models.admin import Admin
from app.models.dev_media import DevMedia
from app.models.document import DocumentResource
from app.models.enquiry import Enquiry
from app.models.post import Post

logger = logging.getLogger(__name__)

_db_client: Any = None
_mock_patched = False


def _ensure_mock_motor_compat() -> None:
    """Adapt mongomock_motor.list_collection_names for Beanie 2.2+ extra kwargs."""
    global _mock_patched
    if _mock_patched:
        return
    orig = mongomock_motor.AsyncMongoMockDatabase.list_collection_names

    async def _compat_list_collection_names(self: Any, *args: Any, **kwargs: Any) -> list[str]:
        kwargs.pop("authorizedCollections", None)
        kwargs.pop("nameOnly", None)
        result: list[str] = await orig(self, *args, **kwargs)
        return result

    mongomock_motor.AsyncMongoMockDatabase.list_collection_names = (  # type: ignore[method-assign]
        _compat_list_collection_names
    )
    _mock_patched = True


def get_document_models() -> list[type[Document]]:
    """Return all registered Beanie Document classes."""
    return [Enquiry, Post, DocumentResource, Admin, DevMedia]


async def init_db(settings: Settings) -> Any:
    """Initialise PyMongo AsyncMongoClient (Beanie 2.2+) or mock client."""
    global _db_client
    if settings.use_mock_db:
        _ensure_mock_motor_compat()
        client: Any = mongomock_motor.AsyncMongoMockClient()
        logger.info("Initialised in-memory mock MongoDB for testing")
    else:
        client = AsyncMongoClient(
            settings.mongodb_uri,
            serverSelectionTimeoutMS=5000,
            tz_aware=True,
        )
        logger.info(
            "Initialised PyMongo AsyncMongoClient for database %s",
            settings.mongodb_db_name,
        )

    database = client[settings.mongodb_db_name]
    await init_beanie(database=database, document_models=get_document_models())
    _db_client = client
    return client


async def close_db() -> None:
    """Close active database client cleanly."""
    global _db_client
    if _db_client is not None:
        close_fn = getattr(_db_client, "close", None)
        if callable(close_fn):
            result = close_fn()
            if inspect.isawaitable(result):
                await result
        _db_client = None


async def ping_db(settings: Settings) -> bool:
    """Check whether the database responds to ping."""
    if _db_client is None:
        return False
    if settings.use_mock_db:
        return True
    try:
        await _db_client.admin.command("ping")
        return True
    except Exception:
        return False
