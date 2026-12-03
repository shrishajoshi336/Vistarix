"""Aggregated API v1 router."""

from fastapi import APIRouter

from app.api.v1 import admin, auth, documents, enquiries, health, media, posts

api_v1_router = APIRouter(prefix="/api/v1")
api_v1_router.include_router(health.router)
api_v1_router.include_router(enquiries.router)
api_v1_router.include_router(auth.router)
api_v1_router.include_router(posts.router)
api_v1_router.include_router(documents.router)
api_v1_router.include_router(media.router)
api_v1_router.include_router(admin.router)
