# InternAI — AI-Based Smart Allocation Engine (`SIH25033`)

> **Full-Stack Capstone Platform for the Prime Minister’s Internship Scheme (PMIS)**  
> **End-to-End Workflow:** `MATCH → ASSESS → ANALYZE → SIMULATE → ALLOCATE FAIRLY → EXPLAIN → VERIFY → CHECK-IN → EVALUATE → IMPROVE`

InternAI is a full-stack, role-based internship matching, readiness intelligence, and quota-constrained smart allocation platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Node.js / Express**, and **MongoDB**.

It serves **Students**, **Partner Companies**, and **Ministry / Platform Administrators** with explainable AI matching scores, skill-gap diagnostics, what-if career simulations, automated seat-constrained allocation, identity/QR check-in verification, post-internship evaluations, and governance audit trails.

---

## Table of Contents

1. [Project Overview & Core Capabilities](#1-project-overview--core-capabilities)
2. [Technology Stack](#2-technology-stack)
3. [Complete Repository & File Structure](#3-complete-repository--file-structure)
   - [Root Directory](#31-root-directory)
   - [Backend Architecture (`backend/`)](#32-backend-architecture-backend)
   - [Frontend Architecture (`frontend/`)](#33-frontend-architecture-frontend)
   - [Documentation & Reports (`docs/`)](#34-documentation--reports-docs)
4. [Portal Modules & Pages](#4-portal-modules--pages)
5. [AI Matching & Smart Allocation Engine](#5-ai-matching--smart-allocation-engine)
6. [Backend API Endpoints](#6-backend-api-endpoints)
7. [Getting Started & Local Setup](#7-getting-started--local-setup)
8. [Demo Accounts & Credentials](#8-demo-accounts--credentials)
9. [Build, Lint & Test Commands](#9-build-lint--test-commands)
10. [Deployment & Future Development](#10-deployment--future-development)

---

## 1. Project Overview & Core Capabilities

Traditional internship portals stop at keyword listings. InternAI covers the complete lifecycle:

- **Explainable AI Matching:** Scores student-internship fit across skills, qualification, location, interests, and experience—showing *why* each match scored as it did.
- **Skill Gap & Readiness Digital Twin:** Compares student profiles against target internship requirements, identifies missing skills, and computes multi-dimensional readiness scores.
- **What-If Opportunity Simulator:** Lets students preview how learning a new skill, finishing a project, or changing work-mode/location preferences affects match scores without altering their live profile.
- **Personalized Career Roadmap:** Generates milestone steps from skill gaps to help students become placement-ready.
- **Online Skill Assessments:** Companies publish timed assessments (MCQ, multi-select, true/false) and students complete them with instant scoring and result history.
- **Seat-Constrained Smart Allocation & Swaps:** Deterministically ranks eligible applicants, allocates available corporate seats atomically, waitlists overflow candidates, records human-readable decision reasons, and supports reallocation and mutual student swaps.
- **Verification & Smart Check-In:** Supports QR generation/verification plus simulated RFID, fingerprint, and facial check-in logs for workplace attendance verification.
- **Governance, Fairness & Audit Trail:** Tracks seat capacity, affirmative/score distributions, system reports, and immutable admin audit logs.

---

## 2. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | Next.js `16.3.0` (App Router, Turbopack dev / Webpack build), React `19.2.8`, TypeScript `5` |
| **UI & Styling** | Tailwind CSS `v4`, Radix UI / shadcn primitives, Lucide React icons, Recharts, Framer Motion |
| **State & Forms** | Zustand `5`, React Hook Form `7`, Zod `3` |
| **Backend Runtime** | Node.js `20+`, Express `4`, TypeScript `5`, `tsx` |
| **Database & ODM** | MongoDB + Mongoose `8` |
| **Security & Docs** | JWT (access + refresh tokens), `bcryptjs`, Helmet, CORS, `express-rate-limit`, Swagger UI (`swagger-jsdoc`) |
| **File Upload & Mail** | Multer (resume uploads), Nodemailer |
| **Testing** | Jest `30`, `ts-jest`, Supertest |

---

## 3. Complete Repository & File Structure

All backend code is consolidated inside **`backend/`**, all frontend application code is inside **`frontend/src/`**, and all project documentation, architecture diagrams, and progress reports live inside **`docs/`**.

### 3.1 Root Directory

```text
intern-ai/
├── .github/
│   ├── workflows/
│   │   └── ci-cd.yml            # GitHub Actions CI/CD (lint, test, Docker smoke test, GHCR publish)
│   ├── dependabot.yml           # Automated weekly npm, Docker, and Actions updates
│   └── PULL_REQUEST_TEMPLATE.md # Standard PR verification checklist
├── backend/                     # Node.js + Express + TypeScript + MongoDB API (+ Dockerfile)
├── frontend/                    # Next.js 16 + TypeScript + Tailwind CSS web app (+ Dockerfile)
├── docs/                        # Architecture guides, CI/CD docs, SVG diagrams, and reports
├── .vscode/
│   └── settings.json            # Editor configuration
├── .dockerignore                # Excludes dependencies, builds, and secrets from Docker context
├── .env.docker.example          # Docker Compose environment template
├── .gitignore                   # Ignores node_modules, .env, .next, dist, uploads, coverage
├── docker-compose.yml           # Full-stack Docker setup (MongoDB 7 + Backend + Frontend)
├── InternAI.code-workspace      # Multi-root VS Code workspace (Root, Frontend, Backend)
├── package.json                 # Monorepo workspace scripts (dev, build, lint, seed, test, docker)
├── render.yaml                  # Render.com deployment blueprint for backend & frontend
├── start-dev.bat                # Windows CMD one-click launcher (Backend + Frontend)
├── start-dev.ps1                # Windows PowerShell one-click launcher (Backend + Frontend)
└── README.md                    # Complete project documentation (this file)
```

---

### 3.2 Backend Architecture (`backend/`)

The backend uses a **clean layered + single-domain file separation** architecture—every domain has its own route, controller, service, model, and validator file.

```text
backend/
├── .env                         # Local backend environment variables (gitignored)
├── .env.example                 # Environment variable template
├── .gitignore
├── README.md                    # Backend-specific API & setup notes
├── package.json
├── package-lock.json
├── tsconfig.json                # Compiles src/ -> dist/
│
├── scripts/                     # Database utilities & modular seeding
│   ├── checkTestDb.ts           # Verifies test MongoDB connectivity
│   ├── seed.ts                  # Clean orchestrator that clears & seeds the database
│   ├── data/
│   │   └── seedConstants.ts     # Realistic Indian skills, sectors, locations, students, companies, internships
│   └── seeders/
│       ├── seedReferenceData.ts # Seeds skills, sectors, locations, and default rules
│       ├── seedUsers.ts         # Seeds admin, company, and student users/profiles
│       ├── seedCoreWorkflow.ts  # Seeds internships, applications, and allocations
│       └── seedEngagement.ts    # Seeds notifications and skill assessments
│
├── tests/                       # Jest + Supertest integration test suite
│   ├── globalSetup.ts
│   ├── globalTeardown.ts
│   ├── jestSetupEnv.ts
│   ├── jestSetupFile.ts
│   ├── setup.ts
│   ├── auth.test.ts
│   ├── internship.test.ts
│   ├── application.test.ts
│   ├── matching.test.ts
│   └── allocation.test.ts
│
└── src/
    ├── app.ts                   # Express assembly (Helmet, CORS, rate-limit, Swagger, /api router, error handler)
    ├── server.ts                # Connects MongoDB (with resilient offline fallback), starts HTTP server, graceful shutdown
    │
    ├── config/                  # Infrastructure configuration
    │   ├── cors.ts              # Dynamic origin allowlist (localhost, LAN IPs, Vercel/Netlify, CLIENT_URL)
    │   ├── database.ts          # Mongoose connection & reconnect/disconnect handlers
    │   ├── env.ts               # Validated environment config (PORT, MONGO_URI, JWT, SMTP, uploads, rate-limit)
    │   ├── mail.ts              # Nodemailer transporter & email helper
    │   └── swagger.ts           # OpenAPI 3.0 spec served at /api-docs and /api-docs.json
    │
    ├── middleware/              # Express middleware pipeline
    │   ├── authMiddleware.ts    # JWT verification + role guards (requireStudent, requireCompany, requireAdmin)
    │   ├── errorMiddleware.ts   # AppError class, asyncHandler wrapper, 404 notFound, global errorHandler
    │   ├── rateLimitMiddleware.ts # Global and auth-specific rate limiters
    │   ├── uploadMiddleware.ts  # Multer disk storage configuration for resumes
    │   └── validationMiddleware.ts # Zod request schema validator middleware
    │
    ├── types/
    │   └── common.types.ts      # Shared backend interfaces (UserRole, PaginationMeta, ScoreBreakdown, AllocationRunSummary)
    │
    ├── utils/                   # Pure, stateless helper utilities
    │   ├── apiResponse.ts       # Standardized sendSuccess, sendCreated, sendList, sendError responses
    │   ├── constants.ts         # Shared backend constants & enums
    │   ├── jwt.ts               # Access & refresh token signing and verification
    │   ├── logger.ts            # Structured console logger
    │   ├── pagination.ts        # Page/limit extraction and pagination metadata builder
    │   ├── password.ts          # bcrypt password hashing and comparison
    │   ├── scoreCalculator.ts   # Weighted student-internship compatibility scoring engine
    │   └── studentLookup.ts     # Shared helper to resolve Student profile from authenticated userId
    │
    ├── validators/              # Zod input validation schemas
    │   ├── applicationValidator.ts
    │   ├── authValidator.ts
    │   ├── internshipValidator.ts
    │   ├── ruleValidator.ts
    │   └── studentValidator.ts
    │
    ├── models/                  # Mongoose schemas (23 models)
    │   ├── Allocation.ts
    │   ├── Application.ts
    │   ├── Assessment.ts
    │   ├── AssessmentAttempt.ts
    │   ├── AuditLog.ts
    │   ├── CareerRoadmap.ts
    │   ├── CheckIn.ts
    │   ├── Company.ts
    │   ├── Evaluation.ts
    │   ├── Feedback.ts
    │   ├── Internship.ts
    │   ├── Location.ts
    │   ├── Notification.ts
    │   ├── Recommendation.ts
    │   ├── Report.ts
    │   ├── Resume.ts
    │   ├── Rule.ts
    │   ├── Sector.ts
    │   ├── Skill.ts
    │   ├── SkillEvidence.ts
    │   ├── Student.ts
    │   ├── Swap.ts
    │   └── User.ts
    │
    ├── controllers/             # Thin HTTP handlers (one controller per domain)
    │   ├── adminController.ts
    │   ├── allocationController.ts
    │   ├── analyticsController.ts
    │   ├── applicationController.ts
    │   ├── assessmentController.ts
    │   ├── auditLogController.ts
    │   ├── authController.ts
    │   ├── careerRoadmapController.ts
    │   ├── checkInController.ts
    │   ├── companyController.ts
    │   ├── fairnessController.ts
    │   ├── feedbackController.ts
    │   ├── internshipController.ts
    │   ├── matchingController.ts
    │   ├── notificationController.ts
    │   ├── outcomeController.ts
    │   ├── readinessController.ts
    │   ├── reportController.ts
    │   ├── resumeController.ts
    │   ├── ruleController.ts
    │   ├── simulatorController.ts
    │   ├── skillController.ts
    │   ├── skillEvidenceController.ts
    │   ├── skillGapController.ts
    │   ├── studentController.ts
    │   ├── suitabilityController.ts
    │   ├── swapController.ts
    │   └── verificationController.ts
    │
    ├── services/                # Business logic & domain helpers
    │   ├── aiService.ts
    │   ├── allocationHelpers.ts # Profile mappers, rule loaders, eligibility & transaction checks
    │   ├── allocationService.ts # Seat-constrained allocation runner, approvals, rejections, listings
    │   ├── allocationSimulatorService.ts
    │   ├── analyticsService.ts
    │   ├── applicationService.ts
    │   ├── auditLogService.ts
    │   ├── authService.ts
    │   ├── careerRoadmapService.ts
    │   ├── checkInService.ts
    │   ├── companyService.ts
    │   ├── fairnessService.ts
    │   ├── internshipService.ts
    │   ├── matchingService.ts
    │   ├── notificationService.ts
    │   ├── outcomeService.ts
    │   ├── readinessService.ts
    │   ├── resumeService.ts
    │   ├── simulatorService.ts
    │   ├── skillGapService.ts
    │   ├── studentService.ts
    │   ├── suitabilityService.ts
    │   ├── swapService.ts
    │   └── verificationService.ts
    │
    └── routes/                  # Modular Express routers + central index
        ├── index.ts             # Mounts all 27 domain routers under /api
        ├── adminRoutes.ts
        ├── allocationRoutes.ts
        ├── applicationRoutes.ts
        ├── assessmentRoutes.ts
        ├── auditLogRoutes.ts
        ├── authRoutes.ts
        ├── careerRoadmapRoutes.ts
        ├── checkInRoutes.ts
        ├── companyRoutes.ts
        ├── fairnessRoutes.ts
        ├── feedbackRoutes.ts
        ├── internshipRoutes.ts
        ├── matchingRoutes.ts
        ├── notificationRoutes.ts
        ├── outcomeRoutes.ts
        ├── readinessRoutes.ts
        ├── reportRoutes.ts
        ├── resumeRoutes.ts
        ├── ruleRoutes.ts
        ├── simulatorRoutes.ts
        ├── skillEvidenceRoutes.ts
        ├── skillGapRoutes.ts
        ├── skillRoutes.ts
        ├── studentRoutes.ts
        ├── suitabilityRoutes.ts
        ├── swapRoutes.ts
        └── verificationRoutes.ts
```

---

### 3.3 Frontend Architecture (`frontend/`)

All Next.js source files live inside **`frontend/src/`** with TypeScript path alias `@/*` mapped to `./src/*`. Pages in `src/app/` are thin route entry points that compose modular components from `src/features/` and `src/components/`.

```text
frontend/
├── .env.local                   # NEXT_PUBLIC_API_URL=http://localhost:5001/api (gitignored)
├── .gitignore
├── components.json              # shadcn/ui config (css -> src/app/globals.css)
├── eslint.config.mjs            # ESLint 9 + Next core-web-vitals/TypeScript config
├── next.config.ts               # Next.js configuration
├── package.json
├── package-lock.json
├── postcss.config.mjs           # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                # "@/*" -> ["./src/*"]
├── public/                      # Static SVG icons (file, globe, next, vercel, window)
│
└── src/
    ├── app/                     # Next.js App Router layouts & route pages
    │   ├── favicon.ico
    │   ├── globals.css          # Theme CSS variables, dark/light tokens, cyber glow styles
    │   ├── layout.tsx           # Root HTML shell, theme bootstrap script, ThemeProvider, Toaster
    │   ├── auth/callback/page.tsx
    │   ├── (public)/            # Public marketing landing page & layout
    │   ├── (auth)/              # login, register, forgot-password, reset-password, verify-email, onboarding
    │   ├── (student)/           # 22 student portal routes under /student/*
    │   ├── (company)/           # 13 company portal routes under /company/*
    │   └── (admin)/             # 31 admin governance routes under /admin/*
    │
    ├── components/              # Shared UI & portal chrome
    │   ├── ui/                  # 25 base Radix/shadcn primitives (button, card, dialog, input, table, tabs, toast, etc.)
    │   ├── common/              # 17 reusable app widgets (DataTable, StatCard, SparklineStatCard, StatusBadge, ScoreBar, PageHeader, FilterBar, Pagination, SearchInput, ConfirmDialog, EmptyState, ErrorState, LoadingState, Logo, SectionHeader, ThemeToggle, FloatingThemeButton)
    │   ├── layout/              # Shared portal topbar shell (DashboardTopbar.tsx, TopbarSearch.tsx)
    │   ├── landing/             # 11 public landing sections (Navbar, HeroSection, FeaturesSection, AIAgentsSection, HubsSection, IntegrationsSection, RoleCardsSection, StatsSection, HowItWorksSection, CTASection, Footer)
    │   ├── auth/                # GoogleAuthButton.tsx, GoogleIcon.tsx
    │   ├── student/             # StudentSidebar.tsx, StudentTopbar.tsx, studentSearchItems.ts
    │   ├── company/             # CompanySidebar.tsx, CompanyTopbar.tsx, companySearchItems.ts
    │   └── admin/               # AdminSidebar.tsx, AdminTopbar.tsx, adminSearchItems.ts
    │
    ├── features/                # Domain-sliced feature modules (keeps route pages clean & modular)
    │   ├── auth/                # DemoCredentialsPanel, LoginFormCard, LoginHighlightsPanel, RegisterHighlightsPanel, RegisterWorkspace
    │   ├── student/
    │   │   ├── assessments/     # AssessmentModal
    │   │   ├── check-in/        # CheckInHeroBanner, CheckInMetricCards, CheckInRecordCard, VerificationModalitiesGrid
    │   │   └── dashboard/       # StudentDashboardHero, StudentMetricsOverview, CurrentAllocationCard, ApplicationStatusCard, ProfileCompletionCard, RecentApplicationsCard, TopMatchSpotlightCard, TopRecommendationsSection, ReadinessProgressCard, AiAnalysisToolsCard, DashboardNotificationsCard
    │   ├── company/
    │   │   └── dashboard/       # CompanyDashboardHero, CompanyMetricsGrid, ActiveListingsCard, TalentFunnelCard, CorporateStatusCard, RecentCandidateInflowCard, AllocatedCandidatesCard
    │   └── admin/
    │       ├── dashboard/       # AdminDashboardHero, AdminMetricsGrid, AdminDashboardCharts, PendingCompaniesCard, AutonomousModulesCard
    │       └── analytics/       # AnalyticsHeroBanner, AnalyticsStatCardsGrid, AnalyticsTimeCharts, AnalyticsDistributionCharts, AnalyticsSkillsAndStates
    │
    ├── hooks/                   # Custom React hooks
    │   ├── useAdmin.ts
    │   ├── useAllocations.ts
    │   ├── useAnalytics.ts
    │   ├── useApplications.ts
    │   ├── useAuth.ts
    │   ├── useCompany.ts
    │   ├── useInternships.ts
    │   ├── useNotifications.ts
    │   ├── useRecommendations.ts
    │   └── useStudent.ts
    │
    ├── services/                # Data fetching, API clients & offline-resilient services
    │   ├── api/                 # Backend HTTP clients (apiClient.ts, authApiService.ts, studentApiService.ts, companyApiService.ts, adminApiService.ts, internshipApiService.ts, index.ts)
    │   ├── auth/                # Modular auth helpers (localAuthStorage.ts, demoAuthMatcher.ts)
    │   ├── adminService.ts
    │   ├── allocationService.ts
    │   ├── analyticsService.ts
    │   ├── applicationService.ts
    │   ├── assessmentService.ts
    │   ├── authService.ts
    │   ├── companyService.ts
    │   ├── evaluationService.ts
    │   ├── internshipService.ts
    │   ├── notificationService.ts
    │   ├── readinessService.ts
    │   ├── reallocationService.ts
    │   ├── recommendationService.ts
    │   ├── studentService.ts
    │   ├── suitabilityService.ts
    │   └── verificationService.ts
    │
    ├── store/                   # Zustand global state stores
    │   ├── index.ts
    │   ├── authStore.ts
    │   ├── notificationStore.ts
    │   └── themeStore.ts
    │
    ├── providers/
    │   └── ThemeProvider.tsx    # Dark/light + accent theme synchronization
    │
    ├── lib/                     # Pure frontend utilities & configs
    │   ├── constants.ts         # App routes, chart colors, scheme metadata
    │   ├── formatters.ts        # Date, relative time, stipend, initials helpers
    │   ├── googleAuth.ts        # Google OAuth flow helpers
    │   ├── permissions.ts       # Role-to-home routing & access rules
    │   ├── utils.ts             # Tailwind class merge (`cn`)
    │   └── validations.ts       # Zod form schemas
    │
    ├── data/                    # Demo & fallback datasets (21 domain files)
    │   ├── allocations.ts, analytics.ts, applications.ts, assessments.ts, auditLogs.ts,
    │   ├── companies.ts, evaluations.ts, internships.ts, locations.ts, notifications.ts,
    │   ├── readiness.ts, reallocation.ts, recommendations.ts, reports.ts, rules.ts,
    │   └── sectors.ts, skills.ts, students.ts, suitability.ts, users.ts, verification.ts
    │
    └── types/                   # TypeScript domain definitions (22 type files)
        ├── allocation.ts, analytics.ts, application.ts, assessment.ts, auditLog.ts,
        ├── auth.ts, company.ts, education.ts, evaluation.ts, internship.ts,
        ├── notification.ts, readiness.ts, reallocation.ts, recommendation.ts, report.ts,
        └── resume.ts, rule.ts, skill.ts, student.ts, suitability.ts, user.ts, verification.ts
```

---

### 3.4 Documentation & Reports (`docs/`)

```text
docs/
├── ARCHITECTURE.md                              # System & future development architecture guide
├── diagrams/
│   ├── admin-panel-architecture.svg             # Admin panel system diagram
│   └── student-panel-architecture.svg           # Student panel system diagram
└── reports/
    ├── admin/
    │   ├── 00_ADMIN_PANEL_PROJECT_REPORT.md
    │   ├── ADMIN_PANEL_LPU_PROGRESS_REPORT.html
    │   ├── ADMIN_PANEL_LPU_PROGRESS_REPORT.md
    │   ├── ADMIN_PANEL_PROJECT_REPORT_OFFICIAL.md
    │   ├── ADMIN_PANEL_REPORT_PRINTABLE.html
    │   └── ADMIN_QUICK_START.md
    └── student/
        ├── STUDENT_PANEL_LPU_PROGRESS_REPORT.html
        └── STUDENT_PANEL_LPU_PROGRESS_REPORT.md
```

---

## 4. Portal Modules & Pages

### Public & Authentication Routes
- `/` — Landing page (AI Hero, Connected Features, 24/7 AI Agents, Radar Hubs, Integrations, Role Portals, CTA)
- `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/onboarding`, `/auth/callback`

### Student Portal (`/student/*`)
- **Core:** `dashboard`, `profile`, `resume`, `settings`, `notifications`
- **Discovery & Applications:** `internships`, `internships/[id]`, `recommendations`, `saved`, `applications`, `applications/[id]`
- **AI Intelligence Suite:** `skill-gap`, `suitability`, `readiness`, `what-if`, `career-roadmap`
- **Assessments & Allocation:** `assessments`, `allocations`, `allocations/[id]`, `check-in`, `feedback`, `outcomes`

### Company Portal (`/company/*`)
- **Overview & Profile:** `dashboard`, `profile`, `settings`, `notifications`, `analytics`
- **Postings & Applicants:** `internships`, `internships/create`, `internships/[id]/applicants`, `applications`, `applications/[id]`
- **Talent & Allocation:** `candidates`, `candidates/[id]`, `evaluations`, `allocations`

### Admin Governance Portal (`/admin/*`)
- **Command Center:** `dashboard`, `analytics`, `reports`, `audit-logs`, `settings`, `notifications`
- **Stakeholders & Verification:** `students`, `students/[id]`, `students/verification`, `companies`, `companies/[id]`, `companies/verification`, `administrators`, `verification`
- **Internships & Applications:** `internships`, `internships/pending`, `internships/[id]`, `applications`, `applications/[id]`
- **AI Matching & Allocation:** `ai-matching`, `ai-matching/run`, `ai-matching/results`, `allocations`, `allocations/[id]`, `reallocation`, `swaps`, `fairness`, `capacity`
- **Policy & Monitoring:** `rules`, `skills`, `sectors`, `locations`, `check-in`, `feedback`, `outcomes`

---

## 5. AI Matching & Smart Allocation Engine

### Compatibility Scoring (`backend/src/utils/scoreCalculator.ts`)
Configurable via admin rules (`Rule` model), with default weights:

| Factor | Default Weight | Purpose |
| :--- | :---: | :--- |
| **Skill Match** | `40%` | Overlap between student skills and required internship skills |
| **Qualification** | `20%` | Degree, branch eligibility, and minimum CGPA satisfaction |
| **Location** | `15%` | Preferred cities/states and work-mode alignment (`Remote` / `Hybrid` / `On-site`) |
| **Interest** | `15%` | Sector and domain preference alignment |
| **Experience** | `10%` | Projects and prior internship count |

### Deterministic Allocation Flow (`backend/src/services/allocationService.ts`)
1. Load active matching weights and eligibility rules (`minimumCGPA`, `minimumSkills`, verification flags).
2. Fetch active internships with `availableSeats > 0`.
3. Score every `Applied` / `Shortlisted` candidate and evaluate eligibility.
4. Sort deterministically by: **Eligibility → Total Score (desc) → CGPA (desc) → Application Timestamp (asc)**.
5. Assign top `N` eligible candidates as `Recommended`, waitlist overflow eligible candidates as `Waitlisted`, and mark ineligible candidates as `Cancelled` with clear `selectionReasons`.
6. Update `availableSeats` atomically (using MongoDB transactions when running on a replica set/sharded cluster), notify students, and write an immutable `AuditLog`.

---

## 6. Backend API Endpoints

All routes are mounted under `http://localhost:5001/api` via [backend/src/routes/index.ts](file:///c:/Users/suyas/OneDrive/Attachments/Desktop/Capstone-Project/intern-ai/backend/src/routes/index.ts). Interactive OpenAPI documentation is available at `http://localhost:5001/api-docs`.

| Prefix | Route File | Purpose |
| :--- | :--- | :--- |
| `/api/health` | `app.ts` | Health & environment status check |
| `/api/auth` | `authRoutes.ts` | Register, login, Google OAuth, refresh, logout, verify email, password reset |
| `/api/students` | `studentRoutes.ts` | Student profile, skills, education, dashboard, directory |
| `/api/companies` | `companyRoutes.ts` | Company profile, dashboard, directory |
| `/api/internships` | `internshipRoutes.ts` | Public listing, company CRUD, admin approve/reject |
| `/api/applications` | `applicationRoutes.ts` | Apply, withdraw, company pipeline status, admin overview |
| `/api/matching` | `matchingRoutes.ts` | Student recommendations, batch AI matching run, score lookup |
| `/api/allocations` | `allocationRoutes.ts` | Run allocation engine, approve/reject, student/company allocations |
| `/api/assessments` | `assessmentRoutes.ts` | Create/manage tests, start/submit attempts, view results |
| `/api/skill-gap` | `skillGapRoutes.ts` | Overall and per-internship missing skill analysis |
| `/api/suitability` | `suitabilityRoutes.ts` | Job suitability score per student/internship or application |
| `/api/readiness` | `readinessRoutes.ts` | Readiness Digital Twin metrics |
| `/api/simulator` | `simulatorRoutes.ts` | What-If scenario simulation |
| `/api/career-roadmap` | `careerRoadmapRoutes.ts` | Generate and track career milestone roadmaps |
| `/api/verification` | `verificationRoutes.ts` | QR generation/verification & simulated RFID/biometric verification |
| `/api/check-in`, `/api/check-out` | `checkInRoutes.ts` | Workplace check-in/out & attendance logs |
| `/api/swaps` | `swapRoutes.ts` | Request, inspect, approve, or reject mutual allocation swaps |
| `/api/outcomes`, `/api/insights` | `outcomeRoutes.ts` | Internship outcomes & performance insights |
| `/api/fairness` | `fairnessRoutes.ts` | Fairness dashboard & score distributions |
| `/api/feedback` | `feedbackRoutes.ts` | Student internship feedback & company candidate evaluations |
| `/api/resumes` | `resumeRoutes.ts` | Resume upload & retrieval |
| `/api/notifications` | `notificationRoutes.ts` | In-app notifications & unread counts |
| `/api/rules` | `ruleRoutes.ts` | Matching, allocation & eligibility rule configuration |
| `/api/skills`, `/api/sectors`, `/api/locations` | `skillRoutes.ts` | Reference taxonomy endpoints |
| `/api/skill-evidence` | `skillEvidenceRoutes.ts` | Skill verification evidence endpoints |
| `/api/reports` | `reportRoutes.ts` | Platform summary & exportable reports |
| `/api/audit-logs` | `auditLogRoutes.ts` | Immutable governance audit logs |
| `/api/admin` | `adminRoutes.ts` | Admin dashboard, analytics, user status, simulators, reallocation |

---

## 7. Getting Started & Local Setup

### Prerequisites
- **Node.js** `20+` and **npm** `10+`
- **MongoDB** (local `mongodb://localhost:27017/sih25033` or MongoDB Atlas URI)

### Step 1: Install All Workspace Dependencies
From the root directory (`intern-ai/`):
```bash
npm install
```

### Step 2: Configure Environment Files

**`backend/.env`** (copy from `backend/.env.example`):
```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/sih25033
JWT_ACCESS_SECRET=your_super_secret_access_key_change_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

**`frontend/.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

### Step 3: Seed the Database (Optional, Recommended when MongoDB is running)
```bash
npm run seed
```
Seeds 50 skills, 15 sectors, 15 Indian locations, 3 rules, 21 students, 11 companies, 25 internships, applications, allocations, notifications, and 5 assessments.

### Step 4: Run the Project

**Option A — One-Click Windows Launcher:**
- Double-click **`start-dev.bat`**, or run `.\start-dev.ps1` in PowerShell.

**Option B — Two Terminals:**
```bash
# Terminal 1 (Backend on http://localhost:5001)
cd backend
npm run dev

# Terminal 2 (Frontend on http://localhost:3000)
cd frontend
npm run dev
```

**Option C — Root Workspace Scripts:**
```bash
npm run dev:backend
npm run dev:frontend
```

- **Frontend App:** `http://localhost:3000`
- **Backend API:** `http://localhost:5001/api`
- **Swagger API Docs:** `http://localhost:5001/api-docs`

> Note: If local MongoDB is temporarily offline, the Express server runs in resilient mode while the frontend also provides demo/localStorage fallback data so every portal remains explorable.

---

## 8. Demo Accounts & Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@sih25033.com` (or `admin@internai.gov.in`) | `Admin@123` |
| **Company** | `company@sih25033.com` (or `hr@technova.com`) | `Company@123` |
| **Student** | `student@sih25033.com` (or `aashikrock1254@gmail.com`) | `Student@123` |

On `http://localhost:3000/login`, you can also use the **Quick Demo Credentials** cards to autofill any role with one click.

---

## 9. Build, Lint & Test Commands

Run from the root directory:

```bash
# Build both backend (tsc) and frontend (next build)
npm run build

# Build individually
npm run build:backend
npm run build:frontend

# Lint frontend (ESLint)
npm run lint --prefix frontend

# Run backend Jest + Supertest suite (requires local MongoDB for integration tests)
npm run test:backend
```

---

## 10. Docker, CI/CD & Deployment

- **Docker Compose:** Run the full stack (`mongodb` + `backend` + `frontend`) locally in containers with `docker compose up --build -d` (see [docs/CICD_AND_DOCKER.md](docs/CICD_AND_DOCKER.md)).
- **GitHub Actions CI/CD:** Pushing or opening a PR to `main`/`master`/`develop` automatically runs [ci-cd.yml](.github/workflows/ci-cd.yml) — frontend typecheck/lint/build, backend build & Jest integration tests against MongoDB 7, full-stack Docker Compose health smoke tests, and (on `main`/`master` pushes) image publishing to `ghcr.io`.
- **Render Blueprint:** `render.yaml` provides a pre-configured Render Blueprint for deploying `internai-backend` (`backend/`) and `internai-frontend` (`frontend/`).
- **Adding New Features:** Follow the step-by-step backend & frontend conventions documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) so new modules stay separated into dedicated models, validators, services, controllers, routes, and feature UI components.
