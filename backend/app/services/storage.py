"""Object storage interface supporting Cloudinary and Mongo-backed dev fallback."""

import hashlib
import logging
import time
from dataclasses import dataclass
from typing import Literal, Protocol
from uuid import uuid4

import httpx

from app.core.errors import AppError
from app.core.settings import Settings
from app.models.dev_media import DevMedia

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class StoredAsset:
    """Result returned by uploading a validated binary asset."""

    url: str
    storage_key: str


class StorageProvider(Protocol):
    """Protocol abstracting Cloudinary / Cloudflare R2 / dev media storage."""

    async def upload(
        self,
        data: bytes,
        filename: str,
        content_type: str,
        resource_type: Literal["image", "raw"],
        folder: str,
    ) -> StoredAsset:
        """Persist binary asset and return public URL + storage key."""

    async def delete(self, storage_key: str, resource_type: Literal["image", "raw"]) -> None:
        """Delete an uploaded asset by storage key."""


class CloudinaryStorageProvider:
    """Signed Cloudinary REST API storage provider (R2-replaceable via StorageProvider)."""

    def __init__(self, cloud_name: str, api_key: str, api_secret: str) -> None:
        self._cloud_name = cloud_name
        self._api_key = api_key
        self._api_secret = api_secret

    def _sign_params(self, params: dict[str, str]) -> str:
        sorted_items = "&".join(f"{k}={params[k]}" for k in sorted(params))
        raw = f"{sorted_items}{self._api_secret}"
        return hashlib.sha1(raw.encode("utf-8")).hexdigest()  # noqa: S324

    async def upload(
        self,
        data: bytes,
        filename: str,
        content_type: str,
        resource_type: Literal["image", "raw"],
        folder: str,
    ) -> StoredAsset:
        if not (self._cloud_name and self._api_key and self._api_secret):
            raise AppError(
                500,
                "STORAGE_NOT_CONFIGURED",
                "Cloudinary credentials are required in production.",
            )

        timestamp = str(int(time.time()))
        public_id = f"{folder}/{filename.rsplit('.', 1)[0]}"
        params_to_sign = {"public_id": public_id, "timestamp": timestamp}
        signature = self._sign_params(params_to_sign)

        endpoint = f"https://api.cloudinary.com/v1_1/{self._cloud_name}/{resource_type}/upload"
        try:
            async with httpx.AsyncClient(timeout=25.0) as client:
                response = await client.post(
                    endpoint,
                    data={
                        "api_key": self._api_key,
                        "timestamp": timestamp,
                        "public_id": public_id,
                        "signature": signature,
                    },
                    files={"file": (filename, data, content_type)},
                )
                response.raise_for_status()
                payload = response.json()
        except httpx.HTTPError as exc:
            logger.warning("Cloudinary upload failed (%s)", type(exc).__name__)
            raise AppError(502, "UPLOAD_FAILED", "Could not store uploaded file.") from exc

        secure_url = str(payload.get("secure_url", ""))
        returned_public_id = str(payload.get("public_id", public_id))
        if not secure_url:
            raise AppError(502, "UPLOAD_FAILED", "Upload completed without asset URL.")
        return StoredAsset(url=secure_url, storage_key=returned_public_id)

    async def delete(self, storage_key: str, resource_type: Literal["image", "raw"]) -> None:
        if not (self._cloud_name and self._api_key and self._api_secret and storage_key):
            return
        timestamp = str(int(time.time()))
        params_to_sign = {"public_id": storage_key, "timestamp": timestamp}
        signature = self._sign_params(params_to_sign)
        endpoint = f"https://api.cloudinary.com/v1_1/{self._cloud_name}/{resource_type}/destroy"
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                await client.post(
                    endpoint,
                    data={
                        "api_key": self._api_key,
                        "timestamp": timestamp,
                        "public_id": storage_key,
                        "signature": signature,
                    },
                )
        except httpx.HTTPError as exc:
            logger.warning("Cloudinary delete failed (%s)", type(exc).__name__)


class MongoDevStorageProvider:
    """
    Local development / test storage backed by MongoDB DevMedia collection.
    Never writes uploads to local disk.
    """

    async def upload(
        self,
        data: bytes,
        filename: str,
        content_type: str,
        resource_type: Literal["image", "raw"],
        folder: str,
    ) -> StoredAsset:
        del resource_type, folder
        media_id = uuid4().hex
        doc = DevMedia(
            media_id=media_id,
            filename=filename,
            content_type=content_type,
            data=data,
        )
        await doc.insert()
        return StoredAsset(url=f"/api/v1/media/{media_id}", storage_key=media_id)

    async def delete(self, storage_key: str, resource_type: Literal["image", "raw"]) -> None:
        del resource_type
        if not storage_key:
            return
        existing = await DevMedia.find_one(DevMedia.media_id == storage_key)
        if existing is not None:
            await existing.delete()


def get_storage_provider(settings: Settings) -> StorageProvider:
    """Select active storage provider, forbidding in-memory fallback in production."""
    if settings.storage_provider == "cloudinary":
        return CloudinaryStorageProvider(
            cloud_name=settings.cloudinary_cloud_name,
            api_key=settings.cloudinary_api_key,
            api_secret=settings.cloudinary_api_secret,
        )
    if settings.is_production:
        raise AppError(
            500,
            "STORAGE_MISCONFIGURED",
            "Cloudinary storage must be configured in production.",
        )
    return MongoDevStorageProvider()
