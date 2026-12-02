# syntax=docker/dockerfile:1.7

# ==============================================================================
# InternAI Frontend — Production Multi-Stage Dockerfile (Next.js Standalone)
# Build context: repository root (npm workspaces monorepo)
# Example: docker build -f frontend/Dockerfile --build-arg NEXT_PUBLIC_API_URL=http://localhost:5001/api -t internai-frontend .
# ==============================================================================

FROM node:20-alpine AS base
WORKDIR /app

# ------------------------------------------------------------------------------
# Stage 1: Install frontend workspace dependencies
# ------------------------------------------------------------------------------
FROM base AS deps

COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

RUN npm ci --workspace=frontend --include-workspace-root=false

# ------------------------------------------------------------------------------
# Stage 2: Build Next.js standalone bundle
# ------------------------------------------------------------------------------
FROM deps AS builder
WORKDIR /app

ARG NEXT_PUBLIC_API_URL=http://localhost:5001/api
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_STANDALONE=true
ENV NEXT_TELEMETRY_DISABLED=1

COPY frontend ./frontend

RUN npm run build --workspace=frontend

# ------------------------------------------------------------------------------
# Stage 3: Minimal non-root runtime image
# ------------------------------------------------------------------------------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/static ./frontend/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/frontend/public ./frontend/public

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/').then(r => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "frontend/server.js"]
