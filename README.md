# JanSahayak

**JanSahayak** is a multilingual, voice-first personal government services assistant designed for Indian citizens. This repository contains the initial foundation setup: a responsive React + Vite + Tailwind CSS frontend, a modular FastAPI + SQLAlchemy + PostgreSQL backend, and a Docker Compose orchestration setup.

> **Foundation Phase Notice:** Voice services (ASR, TTS, Gemini) and government portal integrations are intentionally not active in this phase. The six service modules are structured navigation placeholders ready for upcoming workflow implementations.

---

## Project Structure

```text
JanSahayak/
├── frontend/                  # React + Vite + Tailwind CSS + React Router (JavaScript)
│   ├── src/
│   │   ├── assets/            # Logo and static media
│   │   ├── components/        # Reusable accessible UI components
│   │   ├── hooks/             # Custom React hooks (language, services)
│   │   ├── pages/             # Route-level pages (Dashboard, Service placeholder, Privacy)
│   │   └── services/          # API client and EN/HI/MR translations
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                   # Python + FastAPI + Pydantic + SQLAlchemy + PostgreSQL
│   ├── app/
│   │   ├── api/               # Health and versioned API v1 routers
│   │   ├── core/              # Settings, database session, logging, exception handlers
│   │   ├── models/            # Non-PII SQLAlchemy models (users, workflow_sessions)
│   │   ├── schemas/           # Pydantic response/domain schemas
│   │   ├── services/          # Planned service catalog & voice readiness status
│   │   └── workflows/         # Base workflow contracts for upcoming citizen flows
│   ├── tests/                 # Backend API & model tests
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Planned Citizen Service Modules

1. **Government Application Assistant** (`government-application-assistant`)
2. **Civic Grievance Assistant** (`civic-grievance-assistant`)
3. **Record and Transaction Verification** (`record-and-transaction-verification`)
4. **Scheme Discovery and Registration** (`scheme-discovery-and-registration`)
5. **Identity and Document Manager** (`identity-and-document-manager`)
6. **Government Obligations and Benefits Tracker** (`government-obligations-and-benefits-tracker`)

---

## Environment Variables

Copy `.env.example` to `.env` before running the application:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Update `POSTGRES_PASSWORD` in `.env` with a local development value before starting Docker Compose.

| Variable | Default | Description |
| :--- | :--- | :--- |
| `APP_NAME` | `JanSahayak` | Service display name |
| `APP_ENV` | `development` | Runtime environment (`development`, `production`) |
| `APP_VERSION` | `0.1.0` | Application semantic version |
| `LOG_LEVEL` | `INFO` | Backend logging level |
| `POSTGRES_USER` | `jansahayak` | PostgreSQL database username |
| `POSTGRES_PASSWORD` | *(required in `.env`)* | PostgreSQL password (never committed to Git) |
| `POSTGRES_DB` | `jansahayak_db` | PostgreSQL database name |
| `POSTGRES_HOST` | `postgres` (`localhost` for local dev) | PostgreSQL hostname |
| `POSTGRES_PORT` | `5432` | PostgreSQL port |
| `DATABASE_URL` | *(optional)* | Full SQLAlchemy connection string (overrides `POSTGRES_*` if set) |
| `BACKEND_PORT` | `8000` | Exposed host port for FastAPI |
| `CORS_ORIGINS` | `http://localhost:3000,http://localhost:5173` | Allowed frontend origins |
| `FRONTEND_PORT` | `3000` | Exposed host port for Frontend Nginx container |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Backend base URL used by the frontend at build/dev time |
| `GEMINI_API_KEY` | *(empty)* | Optional Gemini API key (not required to start) |
| `ASR_PROVIDER` | `unconfigured` | Optional speech-to-text provider name |
| `ASR_API_KEY` | *(empty)* | Optional ASR credential (not required to start) |
| `TTS_PROVIDER` | `unconfigured` | Optional text-to-speech provider name |
| `TTS_API_KEY` | *(empty)* | Optional TTS credential (not required to start) |

---

## Running with Docker Compose (Recommended)

1. Create your `.env` file from `.env.example` and set `POSTGRES_PASSWORD`:

   ```bash
   cp .env.example .env
   ```

2. Build and start PostgreSQL, FastAPI backend, and React frontend:

   ```bash
   docker compose up --build
   ```

3. Verify the running services:
   - **Frontend Dashboard:** [http://localhost:3000](http://localhost:3000)
   - **Backend Health Check:** [http://localhost:8000/health](http://localhost:8000/health)
   - **Backend API Root:** [http://localhost:8000/api/v1/](http://localhost:8000/api/v1/)
   - **Service Modules Endpoint:** [http://localhost:8000/api/v1/services](http://localhost:8000/api/v1/services)
   - **Interactive OpenAPI Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)

PostgreSQL runs a `pg_isready` health check, and the backend waits until PostgreSQL is healthy before starting.

To stop all containers:

```bash
docker compose down
```

---

## Running Locally Without Docker

### Backend (FastAPI)

Ensure a PostgreSQL instance is running and configured in `.env` (with `POSTGRES_HOST=localhost`), then run:

```bash
cd backend
python -m venv .venv
# Activate virtual environment:
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Run backend unit tests:

```bash
cd backend
pytest
```

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs at [http://localhost:5173](http://localhost:5173).

---

## API Endpoints

- `GET /health` — Returns service metadata and live PostgreSQL connectivity status (`connected` / HTTP `200`, or `disconnected` / HTTP `503`).
- `GET /api/v1/` — Returns API metadata, supported languages (`en`, `hi`, `mr`), and voice configuration status.
- `GET /api/v1/services` — Returns all six planned JanSahayak service modules as structured JSON.
- `GET /api/v1/services/{slug}` — Returns structured metadata for a specific planned service module.

---

## Privacy & Security Principles

- `.env` is excluded via `.gitignore`; no API keys or database credentials are hardcoded.
- Database credentials are never exposed to the frontend.
- The foundation starts cleanly without Gemini, ASR, or TTS credentials.
- Database models (`users`, `workflow_sessions`) store only non-sensitive language preferences, consent acknowledgment state, and workflow metadata — no Aadhaar, PAN, bank, or sensitive citizen identity information is collected or stored.
