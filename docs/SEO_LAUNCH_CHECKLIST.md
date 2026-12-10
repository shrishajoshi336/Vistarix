# SEO & Local Search Launch Checklist

Complete these steps after connecting the production domain (`SITE_URL`) and confirming business details.

---

## 1. Pre-Launch Technical Verification

- [ ] Confirm `SITE_URL` and `NEXT_PUBLIC_SITE_URL` are set to **exactly one** canonical domain URL (for example `https://www.vistarix.in` if `vistarix.in` redirects to `www`, with no trailing slash and never comma-separated).
- [ ] Verify `/sitemap.xml` loads with clean single-host URLs (static pages, 8 `/services/[slug]` pages, published blog posts, and `/resources` if PDFs exist).
- [ ] Verify `/robots.txt` allows `/` and disallows `/admin`, `/api`, and `/_styleguide`, and points to `<SITE_URL>/sitemap.xml`.
- [ ] Verify `/blog/rss.xml` validates as RSS 2.0.
- [ ] Validate Schema.org JSON-LD blocks on `/`, `/services/gst-services`, `/contact`, and a published `/blog/[slug]` article using Google's Rich Results Test / Schema Markup Validator.
- [ ] Once the owner confirms office operating days (currently only `9:30 AM – 7:30 PM` is confirmed), add `openingHoursSpecification` to `buildOrganizationAndServiceJsonLd()` in `frontend/lib/seo.ts`.

---

## 2. Search Console & Bing Webmaster Verification

1. Add the property in **Google Search Console** (HTML meta tag method) and **Bing Webmaster Tools**.
2. Copy the verification token strings into Vercel environment variables (no code edits required):
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>`
   - `NEXT_PUBLIC_BING_SITE_VERIFICATION=<token>`
3. Redeploy Vercel, verify ownership in both consoles, and submit:
   - `https://<domain>/sitemap.xml`
   - `https://<domain>/blog/rss.xml`

---

## 3. Google Business Profile (Local Bengaluru SEO)

Keep Name, Address, and Phone (**NAP**) **character-for-character identical** to `frontend/lib/site-config.ts`:

- **Business Name:** `Vistarix Consulting Services`
- **Primary Category:** Accounting / Financial Consultant _(avoid claiming Chartered Accountant / CPA firm status)_
- **Address:** `No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India`
- **Phone:** `+91 81235 12929`
- **Website:** `<SITE_URL>`
- **Hours:** Confirm days with the owner before publishing (`9:30 AM – 7:30 PM`).
- Upload genuine exterior/interior office photos once taken (`docs/IMAGE_SHOTLIST.md`).

---

## 4. Client Review Request Process

- Never publish fabricated testimonials or unverified review counts.
- After completing a written engagement, send a polite email with the Google Business Profile direct review link inviting honest feedback on clarity, responsiveness, and record organisation.
- Only publish client testimonials on the website once written approval from the named client is archived.

---

## 5. Cookie-Free Analytics (Vercel Web Analytics & Optional Plausible)

1. **Vercel Web Analytics (wired in `frontend/app/layout.tsx`):**
   - Open your project in Vercel → **Analytics** tab → click **Enable**.
   - Deploy once so `/_vercel/insights/script.js` becomes active on `https://vistarix.in` (private `/admin/*` routes are excluded automatically via `beforeSend`).
   - Aggregate page views and custom click goals (`phone_click`, `whatsapp_click`, `email_click` wired in `frontend/lib/analytics.ts`) operate without cookies.
2. **Optional Plausible Analytics:**
   - Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=<your-domain>` in Vercel environment variables and redeploy if you also want Plausible reporting.
