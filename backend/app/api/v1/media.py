"""Local development / test media streaming route (serves DevMedia from MongoDB)."""

from fastapi import APIRouter, Response

from app.core.errors import AppError
from app.models.dev_media import DevMedia

router = APIRouter(prefix="/media", tags=["media"])


@router.get("/{media_id}")
async def fetch_dev_media(media_id: str) -> Response:
    """Stream an image or PDF asset stored in MongoDB dev_media."""
    item = await DevMedia.find_one(DevMedia.media_id == media_id)
    if item is None:
        raise AppError(404, "MEDIA_NOT_FOUND", "Media asset not found.")

    disposition = "inline" if item.content_type.startswith("image/") else "attachment"
    return Response(
        content=item.data,
        media_type=item.content_type,
        headers={
            "Content-Disposition": f'{disposition}; filename="{item.filename}"',
            "Cache-Control": "public, max-age=3600",
        },
    )
