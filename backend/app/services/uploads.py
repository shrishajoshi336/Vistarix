"""Strict upload validation: magic bytes, size ceilings, random names, and WebP re-encoding."""

from io import BytesIO
from uuid import uuid4

from fastapi import UploadFile
from PIL import Image, ImageOps, UnidentifiedImageError

from app.core.errors import AppError

MAX_IMAGE_BYTES = 5 * 1024 * 1024  # 5 MB
MAX_PDF_BYTES = 10 * 1024 * 1024  # 10 MB
MAX_IMAGE_DIMENSION = 1600
ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}


async def process_uploaded_image(upload: UploadFile) -> tuple[bytes, str, str]:
    """
    Validate an uploaded image by magic-byte decoding, strip EXIF, resize if wide,
    and re-encode to WebP with a random filename.
    """
    raw = await upload.read(MAX_IMAGE_BYTES + 1)
    if not raw:
        raise AppError(400, "EMPTY_FILE", "Uploaded image file is empty.")
    if len(raw) > MAX_IMAGE_BYTES:
        raise AppError(413, "FILE_TOO_LARGE", "Image must be 5 MB or smaller.")

    try:
        with Image.open(BytesIO(raw)) as probe:
            fmt = probe.format
            probe.verify()
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise AppError(
            400,
            "INVALID_IMAGE",
            "Unsupported or corrupted image. Allowed types: JPEG, PNG, WebP.",
        ) from exc

    if fmt not in ALLOWED_IMAGE_FORMATS:
        raise AppError(
            400,
            "UNSUPPORTED_MEDIA_TYPE",
            "Only JPEG, PNG, and WebP images are permitted.",
        )

    with Image.open(BytesIO(raw)) as source:
        transposed = ImageOps.exif_transpose(source)
        mode = "RGBA" if transposed.mode in ("RGBA", "LA", "P") else "RGB"
        converted = transposed.convert(mode)
        if converted.width > MAX_IMAGE_DIMENSION or converted.height > MAX_IMAGE_DIMENSION:
            converted.thumbnail(
                (MAX_IMAGE_DIMENSION, MAX_IMAGE_DIMENSION),
                Image.Resampling.LANCZOS,
            )
        out = BytesIO()
        converted.save(out, format="WEBP", quality=85, method=6)
        webp_bytes = out.getvalue()

    random_name = f"{uuid4().hex}.webp"
    return webp_bytes, random_name, "image/webp"


async def process_uploaded_pdf(upload: UploadFile) -> tuple[bytes, str, str]:
    """Validate an uploaded PDF by %PDF- magic bytes and 10 MB ceiling."""
    raw = await upload.read(MAX_PDF_BYTES + 1)
    if not raw:
        raise AppError(400, "EMPTY_FILE", "Uploaded PDF file is empty.")
    if len(raw) > MAX_PDF_BYTES:
        raise AppError(413, "FILE_TOO_LARGE", "PDF must be 10 MB or smaller.")

    stripped_head = raw[:16].lstrip()
    if not stripped_head.startswith(b"%PDF-"):
        raise AppError(400, "INVALID_PDF", "Uploaded file is not a valid PDF document.")

    random_name = f"{uuid4().hex}.pdf"
    return raw, random_name, "application/pdf"
