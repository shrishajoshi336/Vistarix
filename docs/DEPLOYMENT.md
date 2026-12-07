# Production Deployment Runbook

This guide covers every manual step required to deploy the Vistarix Consulting Services website to **MongoDB Atlas**, **Cloudinary**, **Render** (FastAPI backend), and **Vercel** (Next.js frontend).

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
2. In Cloudinary **Settings → Security**, enable **Allow delivery of PDF and ZIP files**.
3. In Render environment variables, set `STORAGE_PROVIDER=cloudinary` alongside those three values. Never use `STORAGE_PROVIDER=memory` in production.

---

## 3. Backend Deployment on Render

1. Create a new **Web Service** from the Git repository (never Static Site).
2. Confirm settings:
   - **Root Directory:** `backend`
   - **Runtime:** Python (`PYTHON_VERSION=3.12.8`, pinned via `.python-version` `3.12`)
   - **Build Command:** `pip install --no-cache-dir -r requirements.lock`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/v1/health`
3. Set environment variables (`ENV=production`, `PYTHON_VERSION=3.12.8`, `MONGODB_URI`, `MONGODB_DB_NAME=vistarix`, `USE_MOCK_DB=false`, `JWT_SECRET` >= 32 random chars, `REVALIDATE_SECRET` shared secret matching Vercel, `FRONTEND_URL=https://vistarix.in`, `CORS_ORIGINS=https://vistarix.in,https://www.vistarix.in`, and Cloudinary keys).
4. **Provision the single admin user:** Once deployed, run `python -m app.scripts.create_admin` in Render Shell (or from local `backend/` pointing to Atlas if on the Render Free tier).

---

## 4. Frontend Deployment on Vercel

1. Import the repository into Vercel and set **Root Directory** to `frontend`.
2. Configure environment variables:
   - `SITE_URL=https://vistarix.in`
   - `NEXT_PUBLIC_SITE_URL=https://vistarix.in`
   - `BACKEND_URL=https://vistarix.onrender.com`
   - `REVALIDATE_SECRET=<exact same secret as Render>`
   - `NEXT_PUBLIC_WHATSAPP_ENABLED=true`
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=` _(optional)_
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=` _(optional)_
   - `NEXT_PUBLIC_BING_SITE_VERIFICATION=` _(optional)_
3. Deploy and verify `https://vistarix.in/api/v1/health` proxies cleanly through Next.js rewrites to Render.

---

## 5. Custom Domain & Post-Deploy Verification

1. Attach `vistarix.in` in Vercel (`Settings → Domains`), configure DNS records at your registrar, and redirect `www.vistarix.in` cleanly (or ensure `CORS_ORIGINS` matches both).
2. Verify direct phone (`tel:+918123512929`) and WhatsApp (`https://wa.me/918123512929`) buttons across Desktop Header, Home, Services, `/contact`, and Mobile Action Bar.
3. Test `/admin/login`, publish a test post, confirm it appears on `/blog`, `/sitemap.xml`, and `/blog/rss.xml` within seconds, then delete the test post.
