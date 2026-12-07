# First-Time Setup Guide — Local Development & Production (`vistarix.in` + `vistarix.onrender.com`)

Use this step-by-step guide the very first time you set up **Vistarix Consulting Services** on your local machine and deploy it live to:

- **Frontend (Vercel):** `https://vistarix.in` (Root Directory: `frontend`)
- **Backend (Render):** `https://vistarix.onrender.com` (Root Directory: `backend`)
- **Public Contact Channels:** `+91 81235 12929` (Phone call & WhatsApp everywhere), `vistarixcs@outlook.com`
- **Local Env Files (gitignored):**
  - `frontend/.env.local` and `frontend/.env.prod`
  - `backend/.env` and `backend/.env.prod`

> **Security note:** `.gitignore` ignores all `.env`, `.env.local`, and `.env.prod` files so none of your passwords, database URIs, or API keys are ever committed to GitHub. Any legacy Turnstile/Resend variables in older env files are harmlessly ignored.

---

## Part 1: What You Need Ready Before Starting

Only **two** external services are required because visitors contact you directly via **Phone (`+91 81235 12929`)**, **WhatsApp**, or **Email** (no web enquiry form / captcha / email API needed):

1. **MongoDB Atlas** cluster URI (stores admin login, blog posts, and downloadable PDF metadata).
2. **Cloudinary** free account (stores uploaded blog images and downloadable PDFs, since Render's local disk resets on every deploy).

---

## Part 2: First-Time Local Setup (Windows PowerShell)

### Step 1 — Choose How MongoDB Runs Locally

In `backend/.env`, `USE_MOCK_DB=false` and `MONGODB_URI=mongodb://localhost:27017` are configured. Choose **one** option:

- **Option A — Local Docker MongoDB (recommended):**
  Open Docker Desktop, then from `d:\satish` run:
  ```powershell
  docker compose up -d
  ```
- **Option B — MongoDB Atlas Dev Database:**
  Edit `backend/.env` and set `MONGODB_URI` to your Atlas cluster URI (`MONGODB_DB_NAME=vistarix_dev` recommended so local tests don't touch live blog posts).
- **Option C — Zero-DB Quick UI Testing (`USE_MOCK_DB=true`):**
  In `backend/.env`, set `USE_MOCK_DB=true`. Data stays in memory while uvicorn runs and clears when stopped.

### Step 2 — Set Up & Run the Backend (`backend/`)

Open a PowerShell terminal in `d:\satish\backend`:

```powershell
cd d:\satish\backend
.\.venv\Scripts\Activate.ps1
# Run pip install only if setting up on a fresh machine without .venv:
# python -m venv .venv ; .\.venv\Scripts\Activate.ps1 ; pip install -r requirements.lock
```

1. **Create your admin user:**
   ```powershell
   python -m app.scripts.create_admin
   ```
   Enter the admin email (for example your Gmail or `vistarixcs@outlook.com`) and choose a password of at least **12 characters**.
2. _(Optional, local dev only)_ **Seed sample blog posts & PDF checklist**:
   ```powershell
   python -m app.scripts.seed_local
   ```
3. **Start FastAPI locally**:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```
   Verify in browser: `http://127.0.0.1:8000/api/v1/health` should show `{"status":"ok","database":"ok"}`.

### Step 3 — Run the Frontend (`frontend/`)

Open a **second** PowerShell terminal in `d:\satish\frontend`:

```powershell
cd d:\satish\frontend
# Run npm install only on a brand-new clone:
# npm install
npm run dev
```

Verify locally:

- Website: `http://localhost:3000`
- Development typography/token styleguide: `http://localhost:3000/_styleguide`
- Direct Contact page: `http://localhost:3000/contact`
- Admin portal: `http://localhost:3000/admin/login`

---

## Part 3: Setting Up External Production Accounts

### 1. MongoDB Atlas (Database)

1. Sign in to MongoDB Atlas and create a free `M0` cluster in **AWS Mumbai (`ap-south-1`)** or **Singapore (`ap-southeast-1`)**.
2. Under **Security → Database Access**, create a database user (avoid unencoded `@`, `:`, `/`, `#`, `?` in passwords) with **Read and write to any database**.
3. Under **Security → Network Access**, add **`0.0.0.0/0`** (required because Render Free/Starter outbound IPs rotate).
4. Click **Connect → Drivers**, copy the `mongodb+srv://...` connection string, and replace `<db_password>`.

### 2. Cloudinary (Images & PDF Resources)

1. Create or open your Cloudinary account (`cloudinary.com`).
2. From the **Programmable Media Dashboard**, copy:
   - **Cloud Name** → `CLOUDINARY_CLOUD_NAME`
   - **API Key** → `CLOUDINARY_API_KEY`
   - **API Secret** → `CLOUDINARY_API_SECRET`
3. Under Cloudinary **Settings → Security**, enable **Allow delivery of PDF and ZIP files** so `/resources` PDFs open smoothly.

---

## Part 4: Deploying Backend to Render (`https://vistarix.onrender.com`)

1. Sign in to **Render (`dashboard.render.com`) → + New → Web Service** _(never Static Site)_.
2. Connect GitHub repository `shrishajoshi336/Vistarix` (branch `main`).
3. Verify build settings:
   - **Name:** `vistarix`
   - **Root Directory:** `backend`
   - **Language / Runtime:** `Python 3`
   - **Build Command:** `pip install --no-cache-dir -r requirements.lock`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/v1/health`
4. Open the Render **Environment** tab and add:
   - `ENV=production`
   - `PYTHON_VERSION=3.12.8`
   - `MONGODB_URI=<your Atlas URI>`
   - `MONGODB_DB_NAME=vistarix`
   - `USE_MOCK_DB=false`
   - `JWT_SECRET=<copy from backend/.env.prod>`
   - `REVALIDATE_SECRET=<exact match with Vercel>`
   - `FRONTEND_URL=https://vistarix.in`
   - `CORS_ORIGINS=https://vistarix.in,https://www.vistarix.in`
   - `STORAGE_PROVIDER=cloudinary`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
5. Deploy and verify `https://vistarix.onrender.com/api/v1/health` returns `{"status":"ok","database":"ok"}`.
6. **Provision your production admin account:**
   - On Render Starter/paid plans, run `python -m app.scripts.create_admin` in Render **Shell**.
   - On Render's Free plan (where Shell is locked), run it locally from `d:\satish\backend` pointing `MONGODB_URI` to the same Atlas cluster and `MONGODB_DB_NAME=vistarix`.
   - _(Do not run `seed_local.py` against the live production database.)_

---

## Part 5: Deploying Frontend to Vercel (`https://vistarix.in`)

1. Sign in to **Vercel (`vercel.com`) → Add New → Project**.
2. Import `shrishajoshi336/Vistarix` and set **Root Directory** to **`frontend`**.
3. Under **Environment Variables**, set:
   - `SITE_URL=https://vistarix.in`
   - `NEXT_PUBLIC_SITE_URL=https://vistarix.in`
   - `BACKEND_URL=https://vistarix.onrender.com`
   - `REVALIDATE_SECRET=<exact same string as Render>`
   - `NEXT_PUBLIC_WHATSAPP_ENABLED=true`
   - _(Optional)_ `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, verification tokens
4. Deploy (or **Redeploy** whenever changing env vars so Next.js picks up `BACKEND_URL` at build time).
5. In Vercel **Settings → Domains**, attach `vistarix.in` and `www.vistarix.in` consistently.

---

## Part 6: First-Time Live Verification Checklist

- [ ] Open `https://vistarix.in/api/v1/health` → returns `{"status":"ok","database":"ok"}`.
- [ ] Open `https://vistarix.in/_styleguide` → returns **404**.
- [ ] Confirm phone (`tel:+918123512929`) and WhatsApp (`https://wa.me/918123512929`) buttons work in Header, Home, Services, `/contact`, Footer, and Mobile bottom bar.
- [ ] Visit `https://vistarix.in/admin/login` and sign in with the admin account created via `create_admin`.
- [ ] Create and publish a test article under **Posts**, confirm it appears on `/blog`, `/sitemap.xml`, and `/blog/rss.xml`, then delete the test post.
- [ ] Upload and open a sample PDF under **Documents**, verify **Resources** appears in the footer and opens cleanly from Cloudinary, then delete the test PDF if not ready to publish checklists yet.
- [ ] Complete post-launch search console checks using [docs/SEO_LAUNCH_CHECKLIST.md](SEO_LAUNCH_CHECKLIST.md) and review copy/compliance items in [docs/CONTENT_REVIEW.md](CONTENT_REVIEW.md).
