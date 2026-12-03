"""Application configuration loaded strictly from environment variables."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Typed runtime configuration injected into services and routers."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    env: Literal["development", "test", "production"] = "development"
    port: int = 8000
    log_level: str = "INFO"

    mongodb_uri: str = "mongodb://localhost:27017"
    mongodb_db_name: str = "vistarix"
    use_mock_db: bool = False

    jwt_secret: str = Field(default="dev-only-jwt-key-minimum-32-bytes-placeholder")
    jwt_access_expire_minutes: int = 15
    jwt_refresh_expire_days: int = 7
    ip_hash_salt: str = Field(default="dev-only-ip-hash-salt-placeholder")

    frontend_url: str = "http://localhost:3000"
    cors_origins: str = "http://localhost:3000"
    revalidate_secret: str = Field(default="dev-only-revalidate-placeholder")

    enquiry_to_email: str = "vistarixcs@outlook.com"
    email_provider: Literal["console", "resend", "brevo"] = "console"
    email_from: str = "Vistarix Consulting Services <no-reply@example.com>"
    resend_api_key: str = ""
    brevo_api_key: str = ""
    send_ack_email: bool = True

    turnstile_mode: Literal["bypass", "verify"] = "bypass"
    turnstile_secret_key: str = ""

    storage_provider: Literal["memory", "cloudinary"] = "memory"
    cloudinary_cloud_name: str = ""
    cloudinary_api_key: str = ""
    cloudinary_api_secret: str = ""

    rate_limit_enquiry: str = "5/10minutes"
    rate_limit_login: str = "5/15minutes"

    # Strictly for automated ENV=test E2E harness; forbidden in production
    e2e_admin_email: str = ""
    e2e_admin_password: str = ""

    @model_validator(mode="after")
    def validate_production_secrets(self) -> "Settings":
        """Fail fast if development placeholder secrets are left active in production."""
        if self.env == "production":
            if self.e2e_admin_email or self.e2e_admin_password:
                raise ValueError("e2e_admin_* settings are forbidden in production.")
            for field_name, val in (
                ("jwt_secret", self.jwt_secret),
                ("ip_hash_salt", self.ip_hash_salt),
                ("revalidate_secret", self.revalidate_secret),
            ):
                if val.startswith("dev-only-") or len(val) < 16:
                    raise ValueError(f"{field_name} must be configured securely in production.")
        return self

    @property
    def is_production(self) -> bool:
        """Return True only in production deployments."""
        return self.env == "production"

    @property
    def cors_origin_list(self) -> list[str]:
        """Parse comma-separated CORS origins cleanly without JSON-decoding issues."""
        origins = [
            item.strip().rstrip("/") for item in self.cors_origins.split(",") if item.strip()
        ]
        frontend = self.frontend_url.strip().rstrip("/")
        if frontend and frontend not in origins:
            origins.append(frontend)
        return origins


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached settings instance."""
    return Settings()
