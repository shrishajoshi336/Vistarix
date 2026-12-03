"""Authentication schemas."""

from pydantic import BaseModel, EmailStr, Field


class LoginRequest(BaseModel):
    """Admin login credentials."""

    email: EmailStr
    password: str = Field(..., min_length=1, max_length=256)


class AdminProfile(BaseModel):
    """Current authenticated admin profile."""

    id: str
    email: str


class MessageResponse(BaseModel):
    """Simple confirmation response."""

    message: str
