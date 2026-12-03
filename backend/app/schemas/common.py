"""Shared API response schemas."""

from typing import Any

from pydantic import BaseModel


class ErrorDetail(BaseModel):
    """Error payload wrapped inside ErrorResponse."""

    code: str
    message: str
    details: Any = None


class ErrorResponse(BaseModel):
    """Canonical API error envelope."""

    error: ErrorDetail


class HealthResponse(BaseModel):
    """Health check payload."""

    status: str
    database: str


class PaginatedResponse[T](BaseModel):
    """Standard paginated collection response."""

    items: list[T]
    total: int
    page: int
    limit: int
    pages: int
