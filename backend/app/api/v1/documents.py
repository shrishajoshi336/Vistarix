"""Public downloadable PDF documents route."""

from fastapi import APIRouter, Query

from app.schemas.common import PaginatedResponse
from app.schemas.document import DocumentItem
from app.services.documents import list_documents

router = APIRouter(prefix="/documents", tags=["documents"])


@router.get("", response_model=PaginatedResponse[DocumentItem])
async def read_public_documents(
    page: int = Query(default=1, ge=1, le=100),
    limit: int = Query(default=20, ge=1, le=50),
) -> PaginatedResponse[DocumentItem]:
    """List publicly downloadable PDF resources."""
    return await list_documents(page=page, limit=limit)
