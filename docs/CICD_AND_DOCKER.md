# InternAI — Docker & GitHub Actions CI/CD Guide

This document explains the containerized setup and automated GitHub Actions CI/CD pipeline for **InternAI (`SIH25033`)**.

---

## 1. Repository Infrastructure Layout

```text
intern-ai/
├── .github/
│   ├── workflows/
│   │   └── ci-cd.yml            # Full CI/CD pipeline (lint, typecheck, tests, Docker smoke test, GHCR push, deploy)
│   ├── dependabot.yml           # Weekly automated dependency & action updates
│   └── PULL_REQUEST_TEMPLATE.md # Standard PR verification checklist
├── backend/
│   ├── Dockerfile               # Multi-stage, non-root Node 20 Alpine production image
│   └── .env.example             # Backend environment template
├── frontend/
│   ├── Dockerfile               # Multi-stage, non-root Next.js standalone image
│   └── .env.example             # Frontend environment template
├── .dockerignore                # Excludes node_modules, secrets, builds, docs from Docker context
├── .env.docker.example          # Docker Compose environment override template
└── docker-compose.yml           # Full-stack local/staging orchestration (MongoDB 7 + Backend + Frontend)
```

---

## 2. Running Locally with Docker Compose

### Quick Start (Zero-Config Defaults)

```bash
docker compose up --build -d
```

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:5001/api`
- **Health Check:** `http://localhost:5001/api/health`
- **Swagger Docs:** `http://localhost:5001/api-docs`
- **MongoDB:** `mongodb://localhost:27017/sih25033` (persisted in the `mongo_data` volume)

### Customizing Environment Variables

Copy the Docker env template to `.env` in the repository root and update secrets before starting:

```bash
cp .env.docker.example .env
docker compose up --build -d
```

### Useful Docker Commands

```bash
# View container status
docker compose ps

# Tail logs from all services
docker compose logs -f

# Stop containers (preserves MongoDB & upload volumes)
docker compose down

# Stop containers and remove all volumes
docker compose down -v
```

---

## 3. GitHub Actions CI/CD Pipeline

The workflow in [ci-cd.yml](file:///c:/Capstone-Project/intern-ai/.github/workflows/ci-cd.yml) runs automatically on every `push` and `pull_request` targeting `main`, `master`, or `develop` (and can also be triggered manually via **Actions -> Run workflow**).

### Pipeline Stages

1. **`frontend-ci` (Frontend CI)**
   - Installs npm workspace dependencies (`npm ci`)
   - Runs strict TypeScript check (`npx tsc -p frontend/tsconfig.json --noEmit`)
   - Runs ESLint (`npm run lint --prefix frontend`)
   - Builds the Next.js production bundle (`npm run build:frontend`)

2. **`backend-ci` (Backend CI)**
   - Spins up an ephemeral **MongoDB 7** service container on port `27017`
   - Installs npm workspace dependencies (`npm ci`)
   - Compiles backend TypeScript (`npm run build:backend`)
   - Runs the full Jest + Supertest integration test suite (`npm run test:backend`)

3. **`docker-smoke-test` (Full-Stack Container Verification)**
   - Runs after both `frontend-ci` and `backend-ci` pass
   - Builds the full `docker-compose.yml` stack (`docker compose build`)
   - Starts `mongodb`, `backend`, and `frontend` and waits for all container `HEALTHCHECK` probes (`docker compose up -d --wait`)
   - Verifies live HTTP responses from `http://localhost:5001/api/health` and `http://localhost:3000/`

4. **`publish-and-deploy` (Continuous Delivery — `main` / `master` pushes only)**
   - Logs in to **GitHub Container Registry (`ghcr.io`)** using the built-in `GITHUB_TOKEN` (no extra registry secrets required)
   - Pushes multi-tag Docker images (`latest`, `<branch>`, `sha-<commit>`):
     - `ghcr.io/<owner>/<repo>-backend`
     - `ghcr.io/<owner>/<repo>-frontend`
   - Optionally triggers Render deployment webhooks if configured in GitHub Repository Secrets

---

## 4. Optional GitHub Repository Configuration

| Type | Name | Purpose |
| :--- | :--- | :--- |
| **Variable** | `NEXT_PUBLIC_API_URL` | Production backend API URL baked into the frontend Docker image (defaults to `http://localhost:5001/api`). |
| **Secret** | `RENDER_BACKEND_DEPLOY_HOOK` | Optional Render Deploy Hook URL to trigger backend redeployment after CI passes. |
| **Secret** | `RENDER_FRONTEND_DEPLOY_HOOK` | Optional Render Deploy Hook URL to trigger frontend redeployment after CI passes. |
