"""FastAPI application entrypoint for Vistarix Consulting Services."""

from fastapi import FastAPI

app = FastAPI(
    title="Vistarix Consulting Services API",
    version="0.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)


@app.get("/api/v1/health")
async def health_check() -> dict[str, str]:
    """Return service liveness status."""
    return {"status": "ok"}
