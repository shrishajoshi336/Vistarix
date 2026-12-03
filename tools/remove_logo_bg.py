"""
Brand logo extraction, cream-background removal, and icon generation utility.

Usage:
    python tools/remove_logo_bg.py

Reads the supplied brand assets from the repository root:
  - `logo.png`: transparent horizontal lockup (mark + VISTARIX wordmark)
  - `company image.jpeg`: stacked brand card on textured cream background

Outputs cleaned assets into `frontend/public/brand/` and `frontend/app/favicon.ico`:
  - `frontend/public/brand/logo-lockup.png`  (trimmed official horizontal lockup)
  - `frontend/public/brand/logo-mark.png`    (trimmed V-monogram mark only)
  - `frontend/public/brand/company-card-transparent.png` (cream background removed from JPEG)
  - `frontend/public/brand/apple-touch-icon.png` (180x180 on #FAF6EA ivory)
  - `frontend/public/brand/icon-192.png`     (192x192 on #FAF6EA ivory)
  - `frontend/public/brand/icon-512.png`     (512x512 on #FAF6EA ivory)
  - `frontend/public/brand/favicon.ico`      (16, 32, 48 multi-resolution)
  - `frontend/app/favicon.ico`               (Next.js App Router favicon)
"""

from __future__ import annotations

from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "frontend" / "public" / "brand"
APP_DIR = ROOT / "frontend" / "app"
IVORY_BG = (250, 246, 234, 255)  # #FAF6EA


def remove_cream_background(
    source_path: Path,
    output_path: Path,
    tolerance: int = 38,
    feather: int = 18,
) -> None:
    """
    Remove a textured warm-cream background via border flood-fill + soft alpha feathering.
    Preserves dark navy and metallic gold strokes inside the logo without recolouring.
    """
    img = Image.open(source_path).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    assert pixels is not None

    # Sample corners to estimate the cream background tone
    corners = [
        pixels[4, 4],
        pixels[width - 5, 4],
        pixels[4, height - 5],
        pixels[width - 5, height - 5],
    ]
    bg_r = sum(c[0] for c in corners) / 4
    bg_g = sum(c[1] for c in corners) / 4
    bg_b = sum(c[2] for c in corners) / 4

    def color_dist(r: int, g: int, b: int) -> float:
        return ((r - bg_r) ** 2 + (g - bg_g) ** 2 + (b - bg_b) ** 2) ** 0.5

    # Flood-fill from image borders to identify exterior background pixels (including enclosed loops)
    visited = bytearray(width * height)
    queue: deque[tuple[int, int]] = deque()
    for x in range(width):
        queue.append((x, 0))
        queue.append((x, height - 1))
    for y in range(height):
        queue.append((0, y))
        queue.append((width - 1, y))

    max_threshold = tolerance + feather
    while queue:
        cx, cy = queue.popleft()
        idx = cy * width + cx
        if visited[idx]:
            continue
        r, g, b, _ = pixels[cx, cy]
        dist = color_dist(r, g, b)
        # Background pixels are bright & close to sampled cream; avoid eating gold or navy
        is_bright_neutral = min(r, g, b) > 195 and (max(r, g, b) - min(r, g, b)) < 36
        if dist <= max_threshold and is_bright_neutral:
            visited[idx] = 1
            if dist <= tolerance:
                pixels[cx, cy] = (r, g, b, 0)
            else:
                alpha = int(255 * (dist - tolerance) / feather)
                pixels[cx, cy] = (r, g, b, max(0, min(255, alpha)))
            if cx > 0:
                queue.append((cx - 1, cy))
            if cx + 1 < width:
                queue.append((cx + 1, cy))
            if cy > 0:
                queue.append((cx, cy - 1))
            if cy + 1 < height:
                queue.append((cx, cy + 1))

    # Also clear enclosed light-cream counters (e.g. inside 'A' and 'R') that closely match sampled cream
    for y in range(height):
        for x in range(width):
            idx = y * width + x
            if visited[idx]:
                continue
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            dist = color_dist(r, g, b)
            is_bright_cream = min(r, g, b) > 215 and (max(r, g, b) - min(r, g, b)) < 26
            if dist <= tolerance * 0.85 and is_bright_cream:
                pixels[x, y] = (r, g, b, 0)

    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(output_path, format="PNG", optimize=True)


def extract_official_png_assets(logo_png_path: Path) -> Path:
    """
    Trim transparent padding from the supplied transparent PNG lockup and isolate the V-mark.
    Never alters, recolours, or stretches original opaque pixels.
    """
    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    img = Image.open(logo_png_path).convert("RGBA")

    # Full trimmed horizontal lockup
    lockup_bbox = img.getbbox()
    lockup = img.crop(lockup_bbox) if lockup_bbox else img
    lockup.save(BRAND_DIR / "logo-lockup.png", format="PNG", optimize=True)

    # Locate the first opaque horizontal gap separating the V-mark from the wordmark
    width, height = lockup.size
    alpha = lockup.getchannel("A")
    col_has_ink = [
        any(alpha.getpixel((x, y)) > 10 for y in range(height))
        for x in range(width)
    ]
    split_x = width
    seen_ink = False
    for x, has_ink in enumerate(col_has_ink):
        if has_ink:
            seen_ink = True
        elif seen_ink:
            split_x = x
            break

    mark_raw = lockup.crop((0, 0, split_x, height))
    mark_bbox = mark_raw.getbbox()
    mark = mark_raw.crop(mark_bbox) if mark_bbox else mark_raw
    mark_path = BRAND_DIR / "logo-mark.png"
    mark.save(mark_path, format="PNG", optimize=True)
    return mark_path


def build_square_icon(mark: Image.Image, size: int, background: tuple[int, int, int, int] | None) -> Image.Image:
    """Center the V-mark inside a square icon canvas with comfortable optical padding."""
    canvas = Image.new("RGBA", (size, size), background or (0, 0, 0, 0))
    inner = int(size * 0.74)
    ratio = min(inner / mark.width, inner / mark.height)
    new_w = max(1, round(mark.width * ratio))
    new_h = max(1, round(mark.height * ratio))
    resized = mark.resize((new_w, new_h), Image.Resampling.LANCZOS)
    offset_x = (size - new_w) // 2
    offset_y = (size - new_h) // 2
    canvas.alpha_composite(resized, dest=(offset_x, offset_y))
    return canvas


def generate_icons(mark_path: Path) -> None:
    """Create favicon.ico, Apple Touch icon, and web manifest icons from the extracted mark."""
    mark = Image.open(mark_path).convert("RGBA")

    # Transparent multi-size favicon
    favicon_base = build_square_icon(mark, 256, None)
    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    APP_DIR.mkdir(parents=True, exist_ok=True)
    for target in (BRAND_DIR / "favicon.ico", APP_DIR / "favicon.ico"):
        favicon_base.save(target, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    # Ivory-backed PNG icons (avoids black backdrop on iOS and pure white anywhere)
    build_square_icon(mark, 180, IVORY_BG).save(BRAND_DIR / "apple-touch-icon.png", format="PNG", optimize=True)
    build_square_icon(mark, 192, IVORY_BG).save(BRAND_DIR / "icon-192.png", format="PNG", optimize=True)
    build_square_icon(mark, 512, IVORY_BG).save(BRAND_DIR / "icon-512.png", format="PNG", optimize=True)


def main() -> None:
    jpeg_src = ROOT / "company image.jpeg"
    png_src = ROOT / "logo.png"

    if jpeg_src.exists():
        remove_cream_background(jpeg_src, BRAND_DIR / "company-card-transparent.png")
        print(f"Generated transparent stacked card from {jpeg_src.name}")

    if png_src.exists():
        mark_path = extract_official_png_assets(png_src)
        print(f"Extracted official horizontal lockup & mark from {png_src.name}")
    else:
        mark_path = BRAND_DIR / "company-card-transparent.png"
        print("Fallback: using processed JPEG as mark source (replace with official transparent PNG/SVG)")

    generate_icons(mark_path)
    print("Generated favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png")


if __name__ == "__main__":
    main()
