# Editorial Photography Shotlist & Art Direction

**Policy:** No stock photos are used anywhere on the website. All page layouts are designed to stand complete typographically until original photographs are approved by the business owner.

---

## Visual Grading & Technical Standard

When original photographs are captured, prepare them to match the **"ledger and red pen"** aesthetic:

- **Lighting & Tone:** Warm natural daylight or warm studio tungsten; slightly desaturated cream highlights (`#FAF6EA` harmony) and deep navy-tinted shadows (`#0F1C36` depth). Avoid harsh pure-white backdrops or cold cyan fluorescence.
- **Aspect Ratios:** `4:5` (portrait / vertical editorial frames) or `3:2` (horizontal workspace / desk frames).
- **Formatting & Delivery:** Store originals safely outside Git; place web-optimised files in `frontend/public/images/` and render strictly via `next/image` with `AVIF` / `WebP`, explicit `width`/`height` or `aspect-[...]`, descriptive `alt` text, and `sizes` attributes. Set `priority` **only** on an above-the-fold hero image if added later.
- **Framing:** Display inside `1px` `--rule` (`#D9D0BB`) hairline borders with `0–2px` corners and zero drop shadows.

---

## Planned Photography Slots

| #   | Subject                                                                | Crop  | Intended Placement                                      | Suggested Alt Text Template                                                            |
| --- | ---------------------------------------------------------------------- | ----- | ------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 01  | **Hands with ledger and pen**                                          | `3:2` | Home hero right column or About introduction            | _"Consulting notes and financial ledger reviewed with a pen on a warm timber desk"_    |
| 02  | **Calculator and files on a desk**                                     | `3:2` | `/services` directory header or Accounting service page | _"Printed accounting folders and desk calculator arranged for monthly reconciliation"_ |
| 03  | **A stack of organised folders**                                       | `4:5` | `/who-we-serve` or Services compliance detail           | _"Indexed compliance folders prepared for GST, TDS, and payroll records"_              |
| 04  | **Office entrance** (No. 500, Banashankari 1st Stage, Hanumanthanagar) | `3:2` | `/contact` office ledger column above directions link   | _"Entrance to Vistarix Consulting Services office in Hanumanthanagar, Bengaluru"_      |
| 05  | **Owner / Principal consultant portrait**                              | `4:5` | `/about` company profile section (once approved)        | _"Principal consultant at Vistarix Consulting Services in Bengaluru"_                  |

---

## Adding Photographs Later

1. Place approved optimised `.webp` or `.jpg` images in `frontend/public/images/`.
2. Reference them via `next/image` inside the target component (`Home`, `About`, `Contact`, or `Services`) with descriptive `alt` text and `sizes`.
3. Never use unapproved stock photography.
