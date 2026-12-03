"""Tests ensuring local seed script refuses production execution and runs cleanly locally."""

import pytest

from app.core.settings import Settings
from app.db.mongo import close_db
from app.models.admin import Admin
from app.models.document import DocumentResource
from app.models.enquiry import Enquiry
from app.models.post import Post
from app.scripts import seed_local


async def test_seed_local_refuses_production(monkeypatch: pytest.MonkeyPatch) -> None:
    """seed_local must abort immediately when ENV=production."""
    prod = Settings(
        env="production",
        jwt_secret="prod-jwt-secret-must-be-at-least-32-bytes",
        ip_hash_salt="prod-ip-hash-salt-value-1234",
        revalidate_secret="prod-revalidate-secret-value",
    )
    monkeypatch.setattr(seed_local, "get_settings", lambda: prod)
    with pytest.raises(RuntimeError, match="production"):
        await seed_local.seed_local_data()


async def test_seed_local_populates_demo_data_in_test_env(
    test_settings: Settings, monkeypatch: pytest.MonkeyPatch
) -> None:
    """seed_local creates demo admin, 2 published posts, 1 document, and 1 enquiry in test env."""
    monkeypatch.setattr(seed_local, "get_settings", lambda: test_settings)

    async def noop_close() -> None:
        return None

    monkeypatch.setattr(seed_local, "close_db", noop_close)
    try:
        await seed_local.seed_local_data()
        assert await Admin.count() == 1
        assert await Post.count() == 2
        assert await DocumentResource.count() == 1
        assert await Enquiry.count() == 1
    finally:
        await close_db()
