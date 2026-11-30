# InternAI — System & Future Development Architecture

> **Capstone Project:** AI-Based Smart Allocation Engine for PM Internship Scheme (`SIH25033`)

---

## 1. Monorepo Directory Structure

All backend source code lives strictly inside `backend/`, all frontend source code lives strictly inside `frontend/src/`, and all project reports, diagrams, and technical guides live inside `docs/`.

```text
intern-ai/
├── backend/                     # Node.js + Express + TypeScript + MongoDB API
│   ├── scripts/
│   │   ├── data/                # Seed reference constants & fixtures
│   │   ├── seeders/             # Single-responsibility seed modules
│   │   ├── checkTestDb.ts
│   │   └── seed.ts              # Seed orchestrator
│   ├── src/
│   │   ├── config/              # Environment, DB, CORS, Mail, Swagger configs
│   │   ├── controllers/         # One controller file per domain
│   │   ├── middleware/          # Auth, error, rate-limit, upload, Zod validation
│   │   ├── models/              # Mongoose schemas & models
│   │   ├── routes/              # One route file per domain + central index.ts
│   │   ├── services/            # Business logic + domain helpers
│   │   ├── types/               # Shared backend TypeScript interfaces
│   │   ├── utils/               # Pure utilities (JWT, logger, pagination, scoring)
│   │   ├── validators/          # Zod request schemas
│   │   ├── app.ts               # Express app assembly
│   │   └── server.ts            # Server bootstrap & graceful shutdown
│   └── tests/                   # Jest + Supertest integration test suites
│
├── frontend/                    # Next.js 16 (App Router) + TypeScript + Tailwind CSS
│   ├── public/                  # Static SVG & image assets
│   ├── src/
│   │   ├── app/                 # Thin App Router pages & layouts
│   │   │   ├── (public)/        # Public landing pages
│   │   │   ├── (auth)/          # Login, register, password reset, verify email
│   │   │   ├── (student)/       # Student portal routes
│   │   │   ├── (company)/       # Company portal routes
│   │   │   └── (admin)/         # Admin governance routes
│   │   ├── components/
│   │   │   ├── ui/              # Base UI primitives (Radix / shadcn)
│   │   │   ├── common/          # Reusable domain-agnostic widgets (DataTable, SparklineStatCard, etc.)
│   │   │   ├── layout/          # Shared shell & topbar components (DashboardTopbar, TopbarSearch)
│   │   │   ├── landing/         # Public landing page sections
│   │   │   ├── auth/            # Shared authentication widgets
│   │   │   ├── student/         # Student sidebar, topbar & search config
│   │   │   ├── company/         # Company sidebar, topbar & search config
│   │   │   └── admin/           # Admin sidebar, topbar & search config
│   │   ├── features/            # Feature-scoped UI modules (keeps pages thin & modular)
│   │   │   ├── auth/            # Login & register workspace panels/forms
│   │   │   ├── student/         # Student dashboard, assessments, check-in modules
│   │   │   ├── company/         # Company dashboard widgets
│   │   │   └── admin/           # Admin dashboard & analytics widgets
│   │   ├── hooks/               # Custom React hooks
│   │   ├── services/            # API client, domain services & auth storage/matchers
│   │   ├── store/               # Zustand global state stores
│   │   ├── providers/           # Theme & global context providers
│   │   ├── data/                # Local demo/fallback datasets
│   │   ├── lib/                 # Constants, formatters, permissions, validations
│   │   └── types/               # Frontend TypeScript interfaces
│   ├── components.json
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json            # "@/*" mapped to "./src/*"
│
└── docs/                        # Project documentation, diagrams & academic reports
    ├── ARCHITECTURE.md
    ├── diagrams/
    └── reports/
        ├── admin/
        └── student/
```

---

## 2. Backend Architecture & Separation of Concerns

The backend follows a **strict layered + single-domain file separation** pattern:

1. **Routes (`src/routes/`)**
   - `index.ts` is the single central API router mounted at `/api` in `app.ts`.
   - Every domain has its own route file (`authRoutes.ts`, `skillGapRoutes.ts`, `suitabilityRoutes.ts`, `readinessRoutes.ts`, `simulatorRoutes.ts`, `careerRoadmapRoutes.ts`, `verificationRoutes.ts`, `checkInRoutes.ts`, `swapRoutes.ts`, `outcomeRoutes.ts`, `fairnessRoutes.ts`, etc.).
2. **Controllers (`src/controllers/`)**
   - Thin HTTP adapters: parse request params/body, call services, return standardized responses via `apiResponse.ts`.
   - No multi-domain mega-controllers and no raw database queries inside controllers.
3. **Services & Helpers (`src/services/`)**
   - Business rules, transactions, matching algorithms, and audit/notification side effects.
   - Complex engines (such as `allocationService.ts`) delegate pure mapping/rule-loading helpers to dedicated helper files (`allocationHelpers.ts`).
4. **Models (`src/models/`) & Validators (`src/validators/`)**
   - One Mongoose schema per collection and Zod validation schemas per input domain.
5. **Seeders (`scripts/seeders/` & `scripts/data/`)**
   - Raw seed constants and per-stage seeders (`seedReferenceData.ts`, `seedUsers.ts`, `seedCoreWorkflow.ts`, `seedEngagement.ts`) orchestrated by `scripts/seed.ts`.

---

## 3. Frontend Architecture & Separation of Concerns

The frontend follows a **Next.js `src/` + Feature Modules** architecture:

1. **Thin Routes (`src/app/`)**
   - `page.tsx` files handle route wiring, hooks, and layout composition only.
   - Visual sections, charts, cards, and modals live in `src/features/<role>/<feature>/` rather than inside multi-hundred-line route files.
2. **Shared Layout & Design System (`src/components/`)**
   - `ui/` holds unopinionated primitives.
   - `common/` holds reusable cross-portal widgets (e.g., `SparklineStatCard`, `DataTable`, `StatusBadge`, `ScoreBar`).
   - `layout/` holds shared portal chrome (`DashboardTopbar`, `TopbarSearch`) configured per role via dedicated config files (`adminSearchItems.ts`, `studentSearchItems.ts`, `companySearchItems.ts`).
   - `landing/` isolates marketing/landing sections from portal dashboards.
3. **Services & Auth Layer (`src/services/`)**
   - `services/api/` handles HTTP requests to the Express backend (`apiClient.ts` + domain API clients).
   - `services/auth/` separates local fallback storage (`localAuthStorage.ts`) and demo matching (`demoAuthMatcher.ts`) from the `authService.ts` facade.

---

## 4. Future Development Rules

When adding a new feature to this capstone project:

- **Backend new feature:**
  1. Add/update model in `backend/src/models/<Feature>.ts`.
  2. Add Zod validator in `backend/src/validators/<feature>Validator.ts`.
  3. Add business logic in `backend/src/services/<feature>Service.ts`.
  4. Add thin controller in `backend/src/controllers/<feature>Controller.ts`.
  5. Add route file in `backend/src/routes/<feature>Routes.ts` and register it in `backend/src/routes/index.ts`.
  6. Add integration tests in `backend/tests/<feature>.test.ts`.
- **Frontend new feature:**
  1. Add TypeScript types in `frontend/src/types/<feature>.ts`.
  2. Add API client/service functions in `frontend/src/services/`.
  3. Build modular UI components inside `frontend/src/features/<role>/<feature>/` (one file per card, chart, table, or modal).
  4. Compose them inside a thin `frontend/src/app/(role)/.../<feature>/page.tsx`.
