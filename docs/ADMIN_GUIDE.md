# Vistarix Admin Operating Manual

This manual explains every screen and task inside the **Vistarix Consulting Services** administration console (`https://vistarix.in/admin/login` in production, or `http://localhost:3000/admin/login` locally).

The admin area is intentionally hidden from public menus, sitemaps, and search engines (`noindex, nofollow`). Bookmark `/admin/login` directly in your browser.

---

## 1. Account Security & Signing In

1. Open `/admin/login` and enter your administrator email address and password, then click **Sign in**.
2. **Single-admin security model:** For security, there is only **one** active administrator account in the database and no public sign-up page.
3. **Brute-force protection:** Entering an incorrect password **5 times** temporarily locks sign-in for **15 minutes** (and login requests are rate-limited to 5 attempts per 15 minutes). Wait 15 minutes before retrying, or reset the password using the CLI tool below.
4. **Session lifetime:** Your browser holds secure `httpOnly` access and refresh cookies across `/admin/*` (access tokens renew silently using the 7-day refresh cookie while active). Always click **Sign out** in the top navigation bar when using a shared computer.
5. **Changing or resetting the password (or changing the admin email):**
   There is intentionally no public "Forgot password" form. On the server (Render Shell in production, or `backend/` terminal locally), run:
   ```bash
   python -m app.scripts.create_admin
   ```
   Enter the desired email address and a password of **at least 12 characters**. If you supply a different email than before, it replaces the previous administrator credentials while keeping your single-admin security intact.

---

## 2. Dashboard Overview (`/admin`)

After signing in, the top navigation bar provides four tabs plus quick links:

- **Overview (`/admin`)**: Displays three live ledger summary cards:
  - **Blog Posts**: total posts vs. currently published articles on `/blog`.
  - **PDF Resources**: count of downloadable PDFs on `/resources`.
  - **New Enquiries**: count of unreviewed contact form submissions (`NEW` status).
- **Write a new post**: shortcut button to open the article editor.
- **Public site**: opens the public homepage (`/`) in standard browsing view.
- **Sign out**: clears your session cookies cleanly.

---

## 3. Managing Consultation Enquiries (`/admin/enquiries`)

Every time a visitor submits the form on `/contact`, their enquiry is saved to MongoDB **first**, and email alerts are dispatched immediately afterwards.

1. Click **Enquiries** in the top bar to open the **Lead Ledger** (sorted newest first).
2. Each row shows:
   - **Date**: formatted `en-IN` submission date.
   - **Contact**: visitor's full name, optional company name, phone number, and email address.
   - **Service & Email badge**: the selected service (`01`–`08` or `Not sure yet`) and either `EMAIL SENT` or `EMAIL NOT SENT`.
     > **Important:** Even if an external email provider has a temporary outage (`EMAIL NOT SENT`), the client's enquiry is still safely stored in this ledger so no lead is ever lost.
   - **Message**: the visitor's enquiry message (HTML-sanitised on the server).
   - **Status**: `NEW` or `HANDLED`.
3. **Follow-up workflow:** After calling, WhatsApping, or emailing the client back, click **Mark as handled** so your team knows it has been addressed. If additional follow-up is needed later, click **Reopen** to move it back to `NEW`.

---

## 4. Writing, Editing & Publishing Blog Posts (`/admin/posts`)

### Creating a Draft or Live Article

1. Click **Posts** → **New post** (or **Write a new post** from Overview).
2. Fill in the core metadata at the top:
   - **Title\***: clear headline (required).
   - **URL Slug**: generates automatically from the title (e.g. `/blog/monthly-gst-checklist`). Edit this only before publishing so existing links stay stable.
   - **Category**: choose one of the suggestions (`Accounting`, `GST`, `TDS`, `Income Tax`, `Payroll`, `MIS`, `Registrations`) or type a custom category.
   - **Excerpt**: short 1–2 sentence summary for `/blog` cards and search snippets. Leave blank to auto-generate cleanly from the first lines of your article.
3. Compose the article in the editor toolbar:
   - Supported structure: **H2**, **H3**, **Bold**, **Italic**, **Bullet List**, **Numbered List**, **Quote**, and **Link**.
   - Heading `H1` is reserved for the page title; raw scripts/HTML are stripped on save for security.
4. **Adding an inline image inside the article:**
   - Type descriptive **Alt text for inline image (required)** in the bottom bar of the editor.
   - Click **Insert image** and select a `JPEG`, `PNG`, or `WebP` file (max **5 MB**).
   - Uploaded images are automatically stripped of camera EXIF metadata, resized if oversized, converted to WebP, and hosted securely on Cloudinary in production.
5. **Adding a Cover Image (right sidebar):**
   - Click **Upload cover image (JPEG/PNG/WebP)** (max **5 MB**).
   - Fill in **Cover image alt text\*** describing what the photo shows (required whenever a cover image is present).
   - Click **Remove cover image** if you want a clean typographic header instead.
6. **Preview before publishing:** Click **Preview** in the top-right bar to inspect how headings, cover art, and typography will appear on the live site. Click **Close preview** to continue editing.
7. **Saving & Publishing:**
   - **Save draft**: saves the article privately without showing it to visitors.
   - **Publish** (or **Update published** when editing a live post): publishes immediately and triggers automatic on-demand cache refresh across `/blog`, `/blog/<slug>`, `/sitemap.xml`, and `/blog/rss.xml`.
   - **Unpublish**: moves a live article back to `draft` and removes it from public blog listings, sitemap, and RSS immediately.

### Deleting a Post Permanently

1. Open the post under **Posts** → **Edit**.
2. Scroll to **Danger Zone** in the right sidebar and click **Delete post**.
3. Click **Confirm delete** to permanently remove the post (or **Cancel** to keep it).

### Regulatory & Compliance Reminder for Articles

- Static pages never hardcode tax rates, deadlines, or penalties. Whenever you publish time-sensitive updates (such as ITR timelines or statutory updates) in a blog post, state the exact **Assessment Year / Financial Year** and date clearly inside the article body.
- Maintain Vistarix's calm consulting voice: describe **assistance**, **preparation**, **reconciliation**, and **filing support**; never describe VCS as a Chartered Accountancy (CA) firm or guarantee refunds/approvals.

---

## 5. Managing Downloadable PDF Checklists (`/admin/documents`)

Visitors only see the **Resources** link in the website footer when at least one PDF document exists in the database:

- **1 or more PDFs uploaded:** **Resources** appears in the public footer and all PDFs are listed on `/resources`.
- **0 PDFs uploaded:** the **Resources** footer link hides automatically.

### Uploading, Replacing & Removing PDFs

1. Click **Documents** in the admin bar.
2. Under **Upload new PDF**, enter:
   - **Title\*** (for example, `New Business Document Checklist`)
   - **PDF file (max 10 MB)\*** (validated by genuine `%PDF-` file header, not just file extension)
   - **Short description** (1–2 plain sentences explaining what the checklist covers)
3. Click **Upload PDF**. The PDF uploads to Cloudinary in production and refreshes `/resources` and `/sitemap.xml` immediately.
4. **Updating a file later:** Click **Replace PDF** on the existing item and select the new PDF file. The public listing updates cleanly in place without breaking the resource entry.
5. **Inspecting / removing:** Click **Open PDF** to verify the hosted file opens cleanly in a new tab, or click **Delete** to remove it from `/resources` and Cloudinary.

> **Cloudinary PDF check:** If an uploaded PDF opens with an authorization or access error on Cloudinary, open Cloudinary **Settings → Security** and make sure **Allow delivery of PDF and ZIP files** is enabled.
