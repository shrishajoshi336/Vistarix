# Vistarix Consulting Services — Web Platform

Production monorepo for **Vistarix Consulting Services (VCS)** (`Accounting | Tax | Compliance | Finance Operations`), Bengaluru.

## Architecture

- **Frontend (`frontend/`)**: Next.js 16 (App Router), strict TypeScript, Tailwind CSS v4, Motion (`motion/react`), React Hook Form + Zod, Tiptap rich-text editor. Deployed to **Vercel** (`rootDirectory: frontend`).
- **Backend (`backend/`)**: Python 3.12+, FastAPI, Pydantic v2, Beanie ODM + Motor (MongoDB), Argon2id, PyJWT `httpOnly` cookies, SlowAPI rate limiting, `nh3` HTML sanitisation, JSON structured logging. Deployed to **Render** (`rootDir: backend`).
- **Database**: MongoDB Atlas (local development uses Docker `mongo:7.0` or `USE_MOCK_DB=true`).
- **Same-origin API proxy**: `frontend/next.config.ts` rewrites `/api/v1/*` to `BACKEND_URL` so admin cookies stay first-party with no CORS friction.
- **On-demand cache refresh**: When posts or PDFs are published/edited/deleted, the backend triggers `POST /api/revalidate` on the frontend using `REVALIDATE_SECRET`.

## Repository Layout

```text
.
├── frontend/               Next.js App Router application (Vercel)
├── backend/                FastAPI application & Beanie models (Render)
├── docs/                   Decisions, content review, deployment, admin & SEO guides
├── tools/                  Logo background-removal and icon generator utility
├── .github/workflows/      CI pipeline (lint, type-check, tests, build, audit, E2E, LHCI)
├── docker-compose.yml      Local MongoDB 7.0 container
└── render.yaml             Render web service blueprint
```

## Quick Start (Local Development)

### 1. Start MongoDB (recommended)

```bash
docker compose up -d
```

_(If Docker is unavailable locally, set `USE_MOCK_DB=true` in `backend/.env` for an in-memory mock MongoDB during local testing.)_

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.lock
```

Provision the single admin user (or reset password):

```bash
python -m app.scripts.create_admin
```

_(Optional, local development only)_ Seed demo blog posts and a sample PDF checklist:

```bash
python -m app.scripts.seed_local
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (design system styleguide available in development at `http://localhost:3000/_styleguide`).

## Environment Variables

See `frontend/.env.example` and `backend/.env.example` for every variable and default. Never commit real `.env` files or secrets.

## Quality Checks

- **Backend**: `ruff check app tests`, `ruff format --check app tests`, `mypy app`, `pytest -v`, `pip-audit -r requirements.lock`
- **Frontend**: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, `npm run test:e2e`, `npm audit --audit-level=high`
- **Formatting**: `npm run format:check` (from repo root)

## Documentation & Deployment

- **First-Time Local & Live Setup (`vistarix.in` + `vistarix.onrender.com`):** [docs/FIRST_TIME_SETUP.md](docs/FIRST_TIME_SETUP.md)
- **Admin Console Operating Manual:** [docs/ADMIN_GUIDE.md](docs/ADMIN_GUIDE.md)
- **Production Deployment Runbook:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- **Owner Review Checklists:** [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md), [docs/SEO_LAUNCH_CHECKLIST.md](docs/SEO_LAUNCH_CHECKLIST.md), [docs/DECISIONS.md](docs/DECISIONS.md)
