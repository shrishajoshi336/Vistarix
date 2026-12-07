# Architectural & Content Decisions — Vistarix Consulting Services

**Status:** Pending owner confirmation on items marked _[Owner to confirm]_  
**Date:** 2026-12-03

This document records our full reading of the supplied brand assets (`company image.jpeg`, `logo.png`, `Vistarix Print.pdf`, and `Vistarix_Consulting_Services_Website_Design_Brief.pdf`), every conflict identified across sources, how each conflict was resolved per the master build specification, and every assumption made prior to implementation.

---

## 1. Understanding of Supplied Materials

1. **`company image.jpeg` (1535 x 1024 JPEG):**
   Stacked brand lockup on a textured warm cream background. Contains the navy-and-gold V-shaped monogram mark, the `VISTARIX` serif wordmark (with a gold arc inside the `A`), horizontal gold rules flanking `CONSULTING SERVICES`, and the bottom descriptor `ACCOUNTING | TAX | COMPLIANCE | BUSINESS SUPPORT`.
2. **`logo.png` (2172 x 724 RGBA PNG):**
   Transparent horizontal logo lockup containing the V-monogram mark on the left and the `VISTARIX` wordmark on the right. Used directly (without redrawing, recolouring, or stretching) to derive cropped horizontal lockup, standalone mark, and favicon/manifest assets, alongside a background-removal script in `tools/` for `company image.jpeg`.
3. **`Vistarix Print.pdf` (2-page trifold brochure):**
   - Brand lines: _"Your success, our commitment"_ and `ACCOUNTING | TAX | COMPLIANCE | FINANCE OPERATIONS`.
   - About Us paragraph explaining VCS's accounting, bookkeeping, taxation, and compliance support for individuals, entrepreneurs, startups, traders, and business organisations.
   - `WHOM DO WE SERVE`: Proprietorship Businesses, Partnership Firms, MSMEs, Startups & Entrepreneurs, Private Limited Companies.
   - Eight numbered services (`01.` through `08.`) with explicit itemised inclusions.
   - Contact facts: Phone `8123512929`, Email `vistarixcs@outlook.com`, Address `No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru - 560050`, Office Hours `9:30 AM – 7:30 PM` (no operating days specified).
4. **`Vistarix_Consulting_Services_Website_Design_Brief.pdf` (8-page brief):**
   - Brand promise: _"Your Success, Our Commitment."_ and _"Simplifying Finance. Strengthening Businesses."_
   - Proposed platform: Google Sites; 5-page sitemap (`Home`, `About Us`, `Our Services`, `Who We Serve`, `Contact Us`).
   - Full copy for Home, About Us (Profile, Vision, Mission, Values), Services (6 categories), Who We Serve, Why Choose VCS (6 points), and Contact Us.
   - Brand & Visual Guidelines proposing Deep Navy `#101D36`, Beige `#E8DCC5`, Metallic Gold `#C5A66A`, Playfair Display + Lato/Open Sans, and a deep navy header.
   - Compliance note (Section 13): describe VCS strictly as a business and financial consulting service; never claim Chartered Accountancy / CA firm status or statutory authority.

---

## 2. Conflicts & Intentional Deviations

### 2.1 Platform: Google Sites Replaced with Custom Full-Stack Monorepo

- **Conflict:** The Design Brief (Page 1, Section 11) proposes building on Google Sites.
- **Decision (Deviation):** Replaced intentionally with a custom monorepo (`frontend/` Next.js App Router on Vercel, `backend/` FastAPI on Render, MongoDB Atlas database).
- **Rationale:** Custom code delivers the bespoke "ledger and red pen" typography/aesthetic, full SEO/JSON-LD control, dynamic Open Graph images, a first-party admin CMS for blog posts and downloadable PDF resources, and WCAG 2.2 AA / Lighthouse 90–95+ targets.

### 2.2 Colour System & Header Treatment _[Owner to approve]_

- **Conflict:** Brief Section 9 proposes Deep Navy `#101D36`, Beige `#E8DCC5`, Metallic Gold `#C5A66A`, and a deep navy top navigation bar. The master build specification (Section 7) defines the "ledger and red pen" light palette:
  - `--ivory: #FAF6EA` (page background, ~90% of surface area)
  - `--ivory-raised: #FFFCF2` (cards and form fields)
  - `--ivory-deep: #EFE8D6` (alternate sections)
  - `--rule: #D9D0BB` (1px hairline dividers)
  - `--ink: #0F1C36` (primary text, buttons, and dark sections)
  - `--ink-soft: #4B5568` (secondary text)
  - `--brass: #B08A3E` (thin rules and decorative shapes only, never text)
  - `--red-pen: #B5412C` (sparingly used hand-drawn decorative ticks/circles/underlines)
  - Sticky ivory header (`--ivory`) with hairline border; dark `--ink` restricted to text, buttons, the closing contact band, and the footer. Zero `#FFFFFF` or `#000000` anywhere.
- **Decision (Deviation):** Section 7 palette and light ivory header supersede Brief Section 9.

### 2.3 Typography _[Owner to approve]_

- **Conflict:** Brief Section 9 proposes `Playfair Display` (headings) and `Lato` or `Open Sans` (body).
- **Decision (Deviation):** Section 7 supersedes Brief Section 9 with `Fraunces` (headings), `Instrument Sans` (body at 17–18px, 1.65 line-height), and `IBM Plex Mono` (section labels, step numbers, tabular metadata) loaded via `next/font`.

### 2.4 Service Taxonomy: 6 Categories vs. 8 Services & Ledger Layout

- **Conflict:** Brief Section 5 lists 6 service categories (`01 Accounting & Bookkeeping`, `02 GST Services`, `03 Income Tax & TDS`, `04 MIS & Financial Reporting`, `05 Payroll & Statutory Compliance`, `06 Business Registration & Other Services`) and suggests icon cards. The Brochure and master specification Section 4 list 8 distinct services:
  - Brief's `03 Income Tax & TDS` splits into `03 TDS Services` and `06 Income Tax Services / ITR`.
  - Brief's `05 Payroll & Statutory Compliance` splits into `05 Payroll & Employee Compliance` and `07 Professional Tax Services`.
  - Brief's `06 Business Registration & Other Services` becomes `08 All Business Registration & Support`.
  - Brief mentions `GSTR-2B reconciliation` under GST; Brochure/Section 4 specifies `Input Tax Credit (ITC) reconciliation` and `GST reconciliation`.
- **Decision:** Brochure + Section 4 win. All 8 services appear in exact order (`01–08`) with Section 4's exact inclusions (fixing capitalisation only). Rendered as a numbered Ledger Index with expandable inclusions and dedicated `/services/[slug]` pages instead of icon cards.

### 2.5 Contact Details & Office Hours

- **Conflict:** Brief Section 8 omits `2nd Floor`, `Karnataka, India`, office hours, and has `[Insert official business contact number]` for phone. Brochure provides `8123512929`, `2nd Floor`, and `Office Hours: 9:30 AM – 7:30 PM`.
- **Decision:** Brochure + Section 3 win: Phone `+91 81235 12929` (`tel:+918123512929`), full address `No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India`, and `9:30 AM – 7:30 PM` (without guessing days).

### 2.6 Brand Descriptor Line

- **Conflict:** `company image.jpeg` displays `ACCOUNTING | TAX | COMPLIANCE | BUSINESS SUPPORT`; `Vistarix Print.pdf` displays `ACCOUNTING | TAX | COMPLIANCE | FINANCE OPERATIONS`.
- **Decision:** Brochure + Section 3 win (`Accounting | Tax | Compliance | Finance Operations`).

### 2.7 Segment Section Heading

- **Conflict:** Brochure titles the section `WHOM DO WE SERVE`; Brief titles it `Who We Serve`.
- **Decision:** Brief wins (`Who We Serve`).

### 2.8 Vision Copy vs. Prohibited Filler Words

- **Conflict:** Brief Section 4 (Our Vision) writes _"To become a trusted financial and business consulting partner, empowering businesses through reliable financial solutions."_ Master specification Section 5 explicitly forbids filler words including `"empower"`.
- **Decision:** Replaced `"empowering"` with `"supporting"` (_"To become a trusted financial and business consulting partner, supporting businesses through reliable financial solutions."_) to keep the exact meaning while respecting the strict prose guideline. Listed in `docs/CONTENT_REVIEW.md` for owner sign-off.

### 2.9 Spelling & Locale Normalisation

- British/Indian English enforced consistently (`organisations`, `licence`, `finalisation`, `personalised`, `organised`, `Hanumanthanagar`). `Shops & Establishments` (Brief) aligned to `Shop and Establishment` (Brochure/Section 4). Locale set to `en-IN`.

### 2.10 Additional Public & Admin Routes

- Beyond the Brief's 5 core pages, the build includes 8 service detail pages (`/services/[slug]`), `/blog`, `/blog/[slug]`, `/blog/rss.xml`, `/resources`, `/privacy-policy`, `/disclaimer`, custom `/not-found` and error views, and a `noindex`/`nofollow` admin console (`/admin/*`).

---

## 3. Assumptions & Items Requiring Owner Confirmation

1. **Logo Assets _[Owner to confirm]_:** `logo.png` in the workspace root already provides a transparent horizontal lockup; cropped mark and lockup PNGs in `frontend/public/brand/` and generated favicons/icons are marked temporary until the owner supplies final vector SVG/PNG master files. A background-removal utility (`tools/remove_logo_bg.py`) is included for processing `company image.jpeg`.
2. **WhatsApp Number _[Owner to confirm]_:** Assumed to match the phone line (`https://wa.me/918123512929`) with a polite prefilled consultation message, gated by `NEXT_PUBLIC_WHATSAPP_ENABLED`.
3. **Operating Days _[Owner to confirm]_:** Brochure states `9:30 AM – 7:30 PM` without days. Days are omitted from all pages and `OpeningHoursSpecification` is omitted from JSON-LD until confirmed.
4. **Domain Name (`SITE_URL`) _[Owner to confirm]_:** Not yet supplied. All canonical URLs, sitemap, RSS, Open Graph URLs, and CORS rules read `SITE_URL` from environment variables.
5. **Photography, Testimonials, Team & Social Profiles _[Owner to confirm]_:** None supplied; completely omitted. Layouts stand complete with typographic/ledger framing and documented image slots in `docs/IMAGE_SHOTLIST.md`.
6. **Direct Phone & WhatsApp Contact Mode _[Owner Requested]_:** Per owner direction, the online consultation request form, Turnstile CAPTCHA, Resend/Brevo email pipeline, and `/admin/enquiries` ledger were removed cleanly so every CTA across Header, Hero, Services, `/contact`, Footer, and Mobile Action Bar connects visitors directly via phone (`+91 81235 12929`) and WhatsApp (`https://wa.me/918123512929`).
7. **Legal & Compliance Pages _[Owner to review]_:** `/privacy-policy` (updated to reflect direct phone/WhatsApp/email contact with no web forms under DPDP Act 2023), `/disclaimer`, and all evergreen compliance/FAQ copy are catalogued in `docs/CONTENT_REVIEW.md` for owner review before launch.
8. **Admin Provisioning:** Single admin user provisioned via `python -m app.scripts.create_admin` (never via public UI).
