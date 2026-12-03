# Brand Asset Tools

## `remove_logo_bg.py`

Generates web-ready transparent brand assets and application icons from the owner-supplied files at the repository root without altering or recolouring the official logo artwork.

### Prerequisites

```bash
python -m pip install pillow
```

### Usage

Run from the repository root (`d:\satish`):

```bash
python tools/remove_logo_bg.py
```

### Outputs

- `frontend/public/brand/logo-lockup.png` — trimmed horizontal V-mark + `VISTARIX` lockup extracted from `logo.png` (marked temporary until final SVG/master files are approved by the owner).
- `frontend/public/brand/logo-mark.png` — isolated V-monogram mark cropped from `logo.png`, used as the subtle hero watermark and icon source.
- `frontend/public/brand/company-card-transparent.png` — cream background removed from `company image.jpeg` via border flood-fill + soft alpha feathering.
- `frontend/app/favicon.ico` & `frontend/public/brand/favicon.ico` — multi-size favicon (`16x16`, `32x32`, `48x48`).
- `frontend/public/brand/apple-touch-icon.png` (`180x180`), `icon-192.png`, `icon-512.png` — padded on `--ivory` (`#FAF6EA`).

### Replacing the Temporary Assets

When final vector SVG or master PNG files are supplied by the owner:
1. Place the new files in `frontend/public/brand/`.
2. Update the single image/asset reference inside `frontend/components/ui/Logo.tsx`.
