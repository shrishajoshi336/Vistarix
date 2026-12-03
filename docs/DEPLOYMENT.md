# Production Deployment Runbook

This guide covers every manual step required to deploy the Vistarix Consulting Services website to **MongoDB Atlas**, **Cloudinary**, **Resend/Brevo**, **Cloudflare Turnstile**, **Render** (FastAPI backend), and **Vercel** (Next.js frontend).

---

## 1. MongoDB Atlas

1. Create a free `M0` cluster (choose AWS Mumbai `ap-south-1` or Singapore `ap-southeast-1` near Render Singapore).
2. Under **Database Access**, create a dedicated database user with a strong random password (`readWrite` on database `vistarix`).
3. Under **Network Access**, add Render's outbound IPs (or `0.0.0.0/0` if using dynamic Render free/starter IPs; restrict to Render static outbound IPs if using an upgraded Render plan with static IPs).
4. Copy the connection string (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`). URL-encode any special characters in the password.

---

## 2. Cloudinary (Images & PDFs)

_(Storage sits behind `StorageProvider` in `backend/app/services/storage.py` so Cloudflare R2 can replace Cloudinary cleanly later if desired.)_

1. Create a Cloudinary account and copy your **Cloud Name**, **API Key**, and **API Secret**.
2. In Render environment variables, set `STORAGE_PROVIDER=cloudinary` alongside those three values. Never use `STORAGE_PROVIDER=memory` in production.

---

## 3. Transactional Email Domain Setup (Resend or Brevo)

Outlook SMTP is intentionally not used. Configure either **Resend** (recommended) or **Brevo**:

1. Add and verify your sending domain (e.g. `mail.yourdomain.com`) in Resend or Brevo by adding the **SPF** and **DKIM** (and optional DMARC) DNS TXT/CNAME records at your DNS registrar.
2. Generate an API key.
3. Set in Render:
   - `EMAIL_PROVIDER=resend` (or `brevo`)
   - `RESEND_API_KEY=...` (or `BREVO_API_KEY=...`)
   - `EMAIL_FROM=Vistarix Consulting Services <no-reply@mail.yourdomain.com>`
   - `ENQUIRY_TO_EMAIL=vistarixcs@outlook.com`
   - `SEND_ACK_EMAIL=true`

---

## 4. Cloudflare Turnstile

1. In Cloudflare Dashboard → **Turnstile**, add your production domain (and `localhost` if testing locally).
2. Copy the **Site Key** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` on Vercel) and **Secret Key** (`TURNSTILE_SECRET_KEY` on Render).
3. On Render, set `TURNSTILE_MODE=verify`.

---

## 5. Backend Deployment on Render

1. Create a new **Web Service** from the Git repository (or deploy directly via `render.yaml`).
2. Confirm settings:
   - **Root Directory:** `backend`
   - **Runtime:** Python (`PYTHON_VERSION=3.12.8`)
   - **Build Command:** `pip install --no-cache-dir -r requirements.lock`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/v1/health`
3. Set all environment variables (`ENV=production`, `MONGODB_URI`, `MONGODB_DB_NAME=vistarix`, `USE_MOCK_DB=false`, `JWT_SECRET` >= 32 random chars, `IP_HASH_SALT` random secret, `REVALIDATE_SECRET` shared secret matching Vercel, `FRONTEND_URL=https://yourdomain.com`, `CORS_ORIGINS=https://yourdomain.com`, plus email, Turnstile, and Cloudinary keys).
4. **Cold-start recommendation:** Render's **Free** tier sleeps after 15 minutes of inactivity, causing 30–50s wakeups on the first form submit. Use Render's **Starter** paid instance (`plan: starter` in `render.yaml`) **or** configure an external uptime ping (every 10–14 minutes) hitting `https://<your-render-service>.onrender.com/api/v1/health`. The contact form also shows an informative slow-response notice after 4 seconds.
5. **Provision the single admin user:** Once deployed, open the **Render Shell** for the service and run:
   ```bash
   python -m app.scripts.create_admin
   ```

---

## 6. Frontend Deployment on Vercel

1. Import the repository into Vercel and set **Root Directory** to `frontend`.
2. Configure environment variables:
   - `SITE_URL=https://yourdomain.com`
   - `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
   - `BACKEND_URL=https://<your-render-service>.onrender.com`
   - `REVALIDATE_SECRET=<exact same secret as Render>`
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY=<Turnstile site key>`
   - `NEXT_PUBLIC_WHATSAPP_ENABLED=true` _(set to `false` until owner confirms WhatsApp)_
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=` _(optional)_
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=` _(optional)_
   - `NEXT_PUBLIC_BING_SITE_VERIFICATION=` _(optional)_
3. Deploy and verify `https://yourdomain.com/api/v1/health` proxies cleanly through Next.js rewrites to Render.

---

## 7. Custom Domain & Post-Deploy Verification

1. Attach your custom domain in Vercel (`Settings → Domains`) and configure `A` / `CNAME` DNS records at your registrar.
2. Confirm `SITE_URL` on Vercel and `FRONTEND_URL` + `CORS_ORIGINS` on Render match the exact canonical scheme and host (`https://www.yourdomain.com` vs apex `https://yourdomain.com`).
3. Test `/contact` submission end to end (verify MongoDB record, owner email delivery, and acknowledgement email).
4. Test `/admin/login`, publish a test post, confirm it appears on `/blog`, `/sitemap.xml`, and `/blog/rss.xml` within seconds, then delete the test post.
