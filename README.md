# Sri Venkateswara Jewellery Works - Fullstack Project

This repository contains a minimal full-stack jewellery showcase website with an admin panel.

Folders:

- `frontend/` - React (Vite) + Tailwind frontend.
- `backend/` - Flask API with SQLite for local development. Image uploads saved to `backend/uploads`.

Quick start (Windows):

Backend:

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\activate
pip install -r backend\requirements.txt
set FLASK_ENV=development
set SECRET_KEY=change-me
set ADMIN_USER=admin
set ADMIN_PASS=adminpass
python -m backend.app
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Optional convenience scripts (PowerShell, Windows):

```powershell
./start-backend.ps1
./start-frontend.ps1
./start-dev.ps1
```

API endpoints are proxied from the Vite dev server to `http://localhost:5000`.

Notes:
- Change environment variables for production and use PostgreSQL URL in `DATABASE_URL`.
- Uploaded images are served from `/uploads/<filename>`.

Production deployment (one common setup):

Backend (Linux server or PaaS):

```bash
pip install -r backend/requirements.txt
export SECRET_KEY="replace-this"
export DATABASE_URL="postgresql://user:pass@host:5432/dbname"
export ADMIN_USER="admin"
export ADMIN_PASS="change-me"
export CORS_ORIGINS="https://your-frontend-domain.com"
export SESSION_COOKIE_SECURE="true"
export SESSION_COOKIE_SAMESITE="Lax"
export PORT=5000
gunicorn -w 4 -b 0.0.0.0:$PORT backend.wsgi:app
```

Frontend:

```bash
cd frontend
npm install
VITE_API_BASE_URL="https://your-api-domain.com" npm run build
```

Serve `frontend/dist` with your static host (Vercel, Netlify, Nginx, etc.).

Railway (two services from same repo):

1) Backend service
	- Root Directory: `backend`
	- Start command: `gunicorn -w 4 -b 0.0.0.0:$PORT backend.wsgi:app`
	- Add env vars from `.env.example` (use Railway Postgres `DATABASE_URL`)

2) Frontend service
	- Root Directory: `frontend`
	- Build command: `npm install && npm run build`
	- Start command: `npx serve -s dist`
	- Set `VITE_API_BASE_URL` to your backend URL
