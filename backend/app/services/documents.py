"""Downloadable PDF resource service."""

import math
from datetime import UTC, datetime

from beanie import PydanticObjectId
from fastapi import UploadFile

from app.core.errors import AppError
from app.core.security import sanitize_plain_text
from app.core.settings import Settings
from app.models.document import DocumentResource
from app.schemas.common import PaginatedResponse
from app.schemas.document import DocumentItem
from app.services.revalidate import trigger_frontend_revalidation
from app.services.storage import get_storage_provider
from app.services.uploads import process_uploaded_pdf


def _to_item(doc: DocumentResource) -> DocumentItem:
    return DocumentItem(
        id=str(doc.id),
        title=doc.title,
        description=doc.description,
        file_url=doc.file_url,
        file_size_bytes=doc.file_size_bytes,
        created_at=doc.created_at,
    )


async def list_documents(page: int, limit: int) -> PaginatedResponse[DocumentItem]:
    """List PDF resources newest first."""
    query = DocumentResource.find_all()
    total = await query.count()
    skip = (page - 1) * limit
    docs = await query.sort("-created_at").skip(skip).limit(limit).to_list()
    pages = math.ceil(total / limit) if total > 0 else 0
    return PaginatedResponse(
        items=[_to_item(doc) for doc in docs],
        total=total,
        page=page,
        limit=limit,
        pages=pages,
    )


async def create_document(
    title: str,
    description: str,
    file: UploadFile,
    settings: Settings,
) -> DocumentItem:
    """Validate and upload a new PDF document."""
    clean_title = sanitize_plain_text(title)
    clean_desc = sanitize_plain_text(description)
    if len(clean_title) < 2:
        raise AppError(422, "VALIDATION_ERROR", "Document title is required.")

    pdf_bytes, filename, content_type = await process_uploaded_pdf(file)
    provider = get_storage_provider(settings)
    stored = await provider.upload(
        data=pdf_bytes,
        filename=filename,
        content_type=content_type,
        resource_type="raw",
        folder="vistarix/documents",
    )

    doc = DocumentResource(
        title=clean_title,
        description=clean_desc,
        file_url=stored.url,
        storage_key=stored.storage_key,
        file_size_bytes=len(pdf_bytes),
        created_at=datetime.now(UTC),
    )
    await doc.insert()
    await trigger_frontend_revalidation(
        settings,
        tags=["documents"],
        paths=["/resources", "/", "/sitemap.xml"],
    )
    return _to_item(doc)


async def replace_document(
    document_id: str,
    title: str | None,
    description: str | None,
    file: UploadFile | None,
    settings: Settings,
) -> DocumentItem:
    """Update document metadata and/or replace the PDF asset."""
    try:
        obj_id = PydanticObjectId(document_id)
    except Exception as exc:
        raise AppError(404, "DOCUMENT_NOT_FOUND", "Document not found.") from exc
    doc = await DocumentResource.get(obj_id)
    if doc is None:
        raise AppError(404, "DOCUMENT_NOT_FOUND", "Document not found.")

    if title is not None and title.strip():
        doc.title = sanitize_plain_text(title)
    if description is not None:
        doc.description = sanitize_plain_text(description)

    if file is not None and file.filename:
        pdf_bytes, filename, content_type = await process_uploaded_pdf(file)
        provider = get_storage_provider(settings)
        stored = await provider.upload(
            data=pdf_bytes,
            filename=filename,
            content_type=content_type,
            resource_type="raw",
            folder="vistarix/documents",
        )
        old_key = doc.storage_key
        doc.file_url = stored.url
        doc.storage_key = stored.storage_key
        doc.file_size_bytes = len(pdf_bytes)
        if old_key:
            await provider.delete(old_key, "raw")

    await doc.save()
    await trigger_frontend_revalidation(
        settings,
        tags=["documents"],
        paths=["/resources", "/"],
    )
    return _to_item(doc)


async def delete_document(document_id: str, settings: Settings) -> None:
    """Remove a PDF document from DB and object storage."""
    try:
        obj_id = PydanticObjectId(document_id)
    except Exception as exc:
        raise AppError(404, "DOCUMENT_NOT_FOUND", "Document not found.") from exc
    doc = await DocumentResource.get(obj_id)
    if doc is None:
        raise AppError(404, "DOCUMENT_NOT_FOUND", "Document not found.")

    storage_key = doc.storage_key
    await doc.delete()
    if storage_key:
        provider = get_storage_provider(settings)
        await provider.delete(storage_key, "raw")

    await trigger_frontend_revalidation(
        settings,
        tags=["documents"],
        paths=["/resources", "/", "/sitemap.xml"],
    )
