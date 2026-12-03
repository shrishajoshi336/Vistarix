# First-Time Setup Guide — Local Development & Production (`vistarix.in` + `vistarix.onrender.com`)

Use this step-by-step guide the very first time you set up **Vistarix Consulting Services** on your local machine and deploy it live to:

- **Frontend (Vercel):** `https://vistarix.in` (Root Directory: `frontend`)
- **Backend (Render):** `https://vistarix.onrender.com` (Root Directory: `backend`)
- **Public Contact Details:** `+91 81235 12929` (Phone & WhatsApp), `vistarixcs@outlook.com`
- **Local Env Files Already Created (gitignored):**
  - `frontend/.env.local` and `frontend/.env.prod`
  - `backend/.env` and `backend/.env.prod`

> **Security note:** `.gitignore` ignores all `.env`, `.env.local`, and `.env.prod` files so none of your passwords, database URIs, or API keys are ever committed to GitHub.

---

## Part 1: What You Need Ready Before Starting

Gather these accounts/values once:

1. **MongoDB Atlas** cluster URI (you noted you will provide this).
2. **Email receiving address**: `ENQUIRY_TO_EMAIL` defaults to `vistarixcs@outlook.com` (the brochure email). If you want client enquiry notifications delivered to your **Gmail** inbox instead, simply replace `ENQUIRY_TO_EMAIL` in `backend/.env.prod` (and `backend/.env`) with your Gmail address.
   - _Note:_ The public contact email shown on the website remains `vistarixcs@outlook.com` in `frontend/lib/site-config.ts` until you decide to change it.
3. **Resend** (recommended) or **Brevo** free account + DNS access for `vistarix.in` (used to send notification and confirmation emails via HTTP API—raw Outlook/Gmail SMTP is intentionally avoided because cloud hosts restrict SMTP ports and deliverability suffers).
4. **Cloudinary** free account (stores uploaded blog images and downloadable PDFs, since Render's local disk resets on every deploy).
5. **Cloudflare Turnstile** free widget on your Cloudflare account (protects `/contact` against automated bots alongside the honeypot and IP rate limiter).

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
  Edit `backend/.env` and set `MONGODB_URI` to a separate development database/cluster URI (keep a different `MONGODB_DB_NAME`, e.g. `vistarix_dev`, so local tests never touch live enquiries).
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

1. **Create your local admin user** (skip if using `USE_MOCK_DB=true` without persistent DB, or run after starting MongoDB):
   ```powershell
   python -m app.scripts.create_admin
   ```
   Enter the admin email (for example your Gmail or `vistarixcs@outlook.com`) and choose a password of at least **12 characters**.
2. _(Optional, local dev only)_ **Seed sample blog post, PDF resource & sample enquiry**:
   ```powershell
   python -m app.scripts.seed_local
   ```
3. **Start FastAPI locally**:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```
   Verify in browser: `http://127.0.0.1:8000/api/v1/health` should show `{"status":"ok","database":"connected"}` (or `"mock"`).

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
- Contact form: `http://localhost:3000/contact` (submissions save to MongoDB and print notification email subject to the backend terminal log because `EMAIL_PROVIDER=console` locally)
- Admin portal: `http://localhost:3000/admin/login`

---

## Part 3: Setting Up External Production Accounts

Complete these 4 external dashboards before pasting values into `backend/.env.prod` and `frontend/.env.prod`.

### 1. MongoDB Atlas (Database)

1. Sign in to MongoDB Atlas and create a free `M0` cluster in **AWS Mumbai (`ap-south-1`)** or **Singapore (`ap-southeast-1`)**.
2. Under **Security → Database Access**, create a database user (strong random password with no unencoded `@`, `:`, `/` issues, or URL-encode special characters) with **Read and write to any database** (or `readWrite` on database `vistarix`).
3. Under **Security → Network Access**, click **Add IP Address** → **Allow Access from Anywhere (`0.0.0.0/0`)** (required for Render free/starter instances whose outbound IPs rotate).
4. Click **Connect → Drivers**, copy the `mongodb+srv://...` connection string, and paste it into `MONGODB_URI=` inside `backend/.env.prod`.

### 2. Cloudinary (Images & PDF Resources)

1. Create or open your Cloudinary account (`cloudinary.com`).
2. From the **Programmable Media Dashboard**, copy:
   - **Cloud Name** → `CLOUDINARY_CLOUD_NAME`
   - **API Key** → `CLOUDINARY_API_KEY`
   - **API Secret** → `CLOUDINARY_API_SECRET`
3. Under Cloudinary **Settings → Security**, ensure **PDF and ZIP files delivery** is allowed so downloadable checklists on `/resources` open smoothly for visitors.
4. Fill those 3 values into `backend/.env.prod`.

### 3. Transactional Email (Resend or Brevo) + Your Outlook/Gmail Inbox

1. Sign up at **Resend** (`resend.com`, recommended) or **Brevo** (`brevo.com`).
2. Add your sending domain (`vistarix.in` or subdomain `mail.vistarix.in` — subdomain recommended so your primary inbox MX records remain untouched) and add the exact **TXT (SPF)** and **CNAME/TXT (DKIM)** records in your domain DNS panel.
3. Wait until Resend/Brevo marks the domain as **Verified**.
4. Create an API key:
   - If using Resend: paste into `RESEND_API_KEY=` in `backend/.env.prod`, keep `EMAIL_PROVIDER=resend`.
   - If using Brevo: paste into `BREVO_API_KEY=` in `backend/.env.prod`, change `EMAIL_PROVIDER=brevo`.
5. Verify sender & recipient fields in `backend/.env.prod`:
   - `EMAIL_FROM=Vistarix Consulting Services <no-reply@mail.vistarix.in>` (matching whichever domain/subdomain you verified in Step 2)
   - `ENQUIRY_TO_EMAIL=vistarixcs@outlook.com` _(or put your Gmail address here so lead notifications land directly in Gmail)_

### 4. Cloudflare Turnstile (Anti-Bot Captcha)

1. Sign in to **Cloudflare Dashboard → Turnstile → Add widget**.
2. Name: `Vistarix Contact Form`.
3. Add **Hostnames**:
   - `vistarix.in`
   - `www.vistarix.in`
   - `localhost` _(helpful if ever testing live Turnstile locally)_
4. Choose **Managed** mode and create the widget.
5. Copy:
   - **Site Key** → paste into `NEXT_PUBLIC_TURNSTILE_SITE_KEY=` in `frontend/.env.prod`
   - **Secret Key** → paste into `TURNSTILE_SECRET_KEY=` in `backend/.env.prod`

---

## Part 4: Deploying Backend to Render (`https://vistarix.onrender.com`)

1. Sign in to **Render (`dashboard.render.com`) → New + → Web Service**.
2. Connect GitHub repository `shrishajoshi336/Vistarix` (branch `main`).
3. Verify build settings (already described in `render.yaml`):
   - **Name**: `vistarix` _(produces `vistarix.onrender.com`, or verify your service URL matches `BACKEND_URL` on Vercel)_
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install --no-cache-dir -r requirements.lock`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path**: `/api/v1/health`
4. Open the Render **Environment** tab and add every variable from your filled `backend/.env.prod` (including `PYTHON_VERSION=3.12.8`). Double-check:
   - `ENV=production`
   - `FRONTEND_URL=https://vistarix.in`
   - `CORS_ORIGINS=https://vistarix.in`
   - `REVALIDATE_SECRET` matches `frontend/.env.prod` character-for-character.
5. Deploy and wait until the build turns **Live**.
6. **Provision your production admin account (first time only):**
   - Open the **Shell** tab inside your Render Web Service.
   - Run:
     ```bash
     python -m app.scripts.create_admin
     ```
   - Enter the admin email you want to sign in with (e.g. your Gmail or `vistarixcs@outlook.com`) and a strong **12+ character** password.
7. **Cold-start protection (if using Render Free plan):**
   Render's Free tier sleeps after 15 minutes of inactivity (causing 30–50s wakeups on the first request). Either upgrade to Render **Starter** or set up a free uptime monitor (such as UptimeRobot / Better Stack) pinging `https://vistarix.onrender.com/api/v1/health` every 10 minutes.

---

## Part 5: Deploying Frontend to Vercel (`https://vistarix.in`)

1. Sign in to **Vercel (`vercel.com`) → Add New → Project**.
2. Import `shrishajoshi336/Vistarix`.
3. Set **Root Directory** to **`frontend`**.
4. Under **Environment Variables**, add every key from your filled `frontend/.env.prod`:
   - `SITE_URL=https://vistarix.in`
   - `NEXT_PUBLIC_SITE_URL=https://vistarix.in`
   - `BACKEND_URL=https://vistarix.onrender.com`
   - `REVALIDATE_SECRET=<exact same string as Render>`
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY=<your Cloudflare Site Key>`
   - `NEXT_PUBLIC_WHATSAPP_ENABLED=true`
   - _(Optional)_ `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, verification tokens
5. Click **Deploy**.
6. Attach your custom domain under Vercel **Settings → Domains**:
   - Add `vistarix.in` as the **primary** domain.
   - Add `www.vistarix.in` configured to **Redirect (308 Permanent Redirect)** to `https://vistarix.in`.
   - Apply the exact `A` (`76.76.21.21` or Vercel's shown IP) and `CNAME` DNS records shown by Vercel at your domain registrar (`vistarix.in` DNS panel).
7. Wait for SSL certificate issuance (usually 1–5 minutes).

---

## Part 6: First-Time Live Verification Checklist

Once both services are live on `https://vistarix.in` and `https://vistarix.onrender.com`, test in order:

- [ ] Open `https://vistarix.in/api/v1/health` → must return `{"status":"ok","database":"connected"}` (proves Vercel → Render proxy and MongoDB Atlas connection both work).
- [ ] Open `https://vistarix.in/_styleguide` → must return **404** (development styleguide is hidden in production).
- [ ] Click phone link (`+91 81235 12929`) and WhatsApp button on mobile/desktop to confirm expected behaviour.
- [ ] Submit a real test enquiry on `https://vistarix.in/contact` (use a test email address you own):
  - Cloudflare Turnstile widget verifies cleanly.
  - Confirmation message appears on screen.
  - Notification email arrives in `ENQUIRY_TO_EMAIL` (your Outlook or Gmail inbox).
  - Auto-acknowledgement email arrives at the submitter's test address.
- [ ] Visit `https://vistarix.in/admin/login` and sign in with the account created in Render Shell.
- [ ] Confirm your test enquiry appears under **Enquiries** with `EMAIL SENT` status, and test toggling **Mark as handled**.
- [ ] Create and publish a test article under **Posts**, confirm it appears on `https://vistarix.in/blog`, `https://vistarix.in/sitemap.xml`, and `https://vistarix.in/blog/rss.xml`, then delete the test post.
- [ ] Upload and open a sample PDF under **Documents**, verify **Resources** appears in the footer and opens cleanly from Cloudinary, then delete the test PDF if not ready to publish checklists yet.
- [ ] Complete post-launch search console submission using [docs/SEO_LAUNCH_CHECKLIST.md](SEO_LAUNCH_CHECKLIST.md) and review copy/compliance items in [docs/CONTENT_REVIEW.md](CONTENT_REVIEW.md).
