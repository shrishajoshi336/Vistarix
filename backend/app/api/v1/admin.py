"""Protected admin routes for posts, uploads, PDF documents, and enquiries."""

from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Query, UploadFile, status

from app.core.settings import Settings, get_settings
from app.models.admin import Admin
from app.schemas.auth import MessageResponse
from app.schemas.common import PaginatedResponse
from app.schemas.document import DocumentItem, ImageUploadResponse
from app.schemas.enquiry import EnquiryAdminItem, EnquiryStatusUpdate
from app.schemas.post import PostCreate, PostDetail, PostSummary, PostUpdate
from app.services.auth import get_current_admin, require_csrf
from app.services.documents import (
    create_document,
    delete_document,
    list_documents,
    replace_document,
)
from app.services.enquiries import list_enquiries, update_enquiry_status
from app.services.posts import (
    create_post,
    delete_post,
    get_admin_post,
    list_admin_posts,
    set_post_status,
    update_post,
)
from app.services.storage import get_storage_provider
from app.services.uploads import process_uploaded_image

router = APIRouter(
    prefix="/admin",
    tags=["admin"],
    dependencies=[Depends(get_current_admin)],
)


@router.get("/posts", response_model=PaginatedResponse[PostSummary])
async def admin_list_posts(
    page: int = Query(default=1, ge=1, le=500),
    limit: int = Query(default=20, ge=1, le=50),
    status_filter: str | None = Query(default=None, alias="status"),
) -> PaginatedResponse[PostSummary]:
    """List all blog posts (drafts and published)."""
    return await list_admin_posts(page=page, limit=limit, status_filter=status_filter)


@router.post(
    "/posts",
    response_model=PostDetail,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_csrf)],
)
async def admin_create_post(
    payload: PostCreate,
    settings: Annotated[Settings, Depends(get_settings)],
) -> PostDetail:
    """Create a new draft or published post."""
    return await create_post(payload, settings)


@router.get("/posts/{post_id}", response_model=PostDetail)
async def admin_get_post(post_id: str) -> PostDetail:
    """Retrieve a single post for editing."""
    return await get_admin_post(post_id)


@router.put(
    "/posts/{post_id}",
    response_model=PostDetail,
    dependencies=[Depends(require_csrf)],
)
async def admin_update_post(
    post_id: str,
    payload: PostUpdate,
    settings: Annotated[Settings, Depends(get_settings)],
) -> PostDetail:
    """Update an existing post."""
    return await update_post(post_id, payload, settings)


@router.delete(
    "/posts/{post_id}",
    response_model=MessageResponse,
    dependencies=[Depends(require_csrf)],
)
async def admin_delete_post(
    post_id: str,
    settings: Annotated[Settings, Depends(get_settings)],
) -> MessageResponse:
    """Delete a post permanently."""
    await delete_post(post_id, settings)
    return MessageResponse(message="Post deleted.")


@router.post(
    "/posts/{post_id}/publish",
    response_model=PostDetail,
    dependencies=[Depends(require_csrf)],
)
async def admin_publish_post(
    post_id: str,
    settings: Annotated[Settings, Depends(get_settings)],
) -> PostDetail:
    """Publish a post and trigger frontend cache revalidation."""
    return await set_post_status(post_id, "published", settings)


@router.post(
    "/posts/{post_id}/unpublish",
    response_model=PostDetail,
    dependencies=[Depends(require_csrf)],
)
async def admin_unpublish_post(
    post_id: str,
    settings: Annotated[Settings, Depends(get_settings)],
) -> PostDetail:
    """Unpublish a post back to draft and purge public routes."""
    return await set_post_status(post_id, "draft", settings)


@router.post(
    "/uploads/image",
    response_model=ImageUploadResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_csrf)],
)
async def admin_upload_image(
    settings: Annotated[Settings, Depends(get_settings)],
    file: Annotated[UploadFile, File(...)],
) -> ImageUploadResponse:
    """Validate and re-encode an image to WebP and upload to object storage."""
    webp_bytes, filename, content_type = await process_uploaded_image(file)
    provider = get_storage_provider(settings)
    stored = await provider.upload(
        data=webp_bytes,
        filename=filename,
        content_type=content_type,
        resource_type="image",
        folder="vistarix/posts",
    )
    return ImageUploadResponse(
        url=stored.url,
        storage_key=stored.storage_key,
        size_bytes=len(webp_bytes),
    )


@router.get("/documents", response_model=PaginatedResponse[DocumentItem])
async def admin_list_documents(
    page: int = Query(default=1, ge=1, le=100),
    limit: int = Query(default=50, ge=1, le=50),
) -> PaginatedResponse[DocumentItem]:
    """List all uploaded PDF resources."""
    return await list_documents(page=page, limit=limit)


@router.post(
    "/documents",
    response_model=DocumentItem,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_csrf)],
)
async def admin_upload_document(
    settings: Annotated[Settings, Depends(get_settings)],
    title: Annotated[str, Form(..., min_length=2, max_length=180)],
    file: Annotated[UploadFile, File(...)],
    description: Annotated[str, Form(max_length=500)] = "",
) -> DocumentItem:
    """Upload a PDF resource (max 10 MB)."""
    return await create_document(
        title=title,
        description=description,
        file=file,
        settings=settings,
    )


@router.put(
    "/documents/{document_id}",
    response_model=DocumentItem,
    dependencies=[Depends(require_csrf)],
)
async def admin_replace_document(
    document_id: str,
    settings: Annotated[Settings, Depends(get_settings)],
    title: Annotated[str | None, Form(max_length=180)] = None,
    description: Annotated[str | None, Form(max_length=500)] = None,
    file: Annotated[UploadFile | None, File()] = None,
) -> DocumentItem:
    """Update metadata and/or replace PDF file for an existing document."""
    return await replace_document(
        document_id=document_id,
        title=title,
        description=description,
        file=file,
        settings=settings,
    )


@router.delete(
    "/documents/{document_id}",
    response_model=MessageResponse,
    dependencies=[Depends(require_csrf)],
)
async def admin_delete_document(
    document_id: str,
    settings: Annotated[Settings, Depends(get_settings)],
) -> MessageResponse:
    """Delete a PDF document and clean up storage."""
    await delete_document(document_id, settings)
    return MessageResponse(message="Document deleted.")


@router.get("/enquiries", response_model=PaginatedResponse[EnquiryAdminItem])
async def admin_list_enquiries(
    _admin: Annotated[Admin, Depends(get_current_admin)],
    page: int = Query(default=1, ge=1, le=500),
    limit: int = Query(default=25, ge=1, le=100),
    status_filter: str | None = Query(default=None, alias="status"),
) -> PaginatedResponse[EnquiryAdminItem]:
    """List submitted enquiries newest first."""
    return await list_enquiries(page=page, limit=limit, status_filter=status_filter)


@router.patch(
    "/enquiries/{enquiry_id}",
    response_model=EnquiryAdminItem,
    dependencies=[Depends(require_csrf)],
)
async def admin_update_enquiry_status(
    enquiry_id: str,
    payload: EnquiryStatusUpdate,
) -> EnquiryAdminItem:
    """Mark an enquiry as handled or reopen it."""
    return await update_enquiry_status(enquiry_id, payload.status)
