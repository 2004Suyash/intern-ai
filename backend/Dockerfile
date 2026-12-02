# syntax=docker/dockerfile:1.7

# ==============================================================================
# InternAI Backend — Production Multi-Stage Dockerfile
# Build context: repository root (npm workspaces monorepo)
# Example: docker build -f backend/Dockerfile -t internai-backend .
# ==============================================================================

FROM node:20-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# ------------------------------------------------------------------------------
# Stage 1: Install workspace dependencies (including devDependencies for tsc)
# ------------------------------------------------------------------------------
FROM node:20-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

RUN npm ci --workspace=backend --include-workspace-root=false

# ------------------------------------------------------------------------------
# Stage 2: Compile TypeScript source -> backend/dist
# ------------------------------------------------------------------------------
FROM deps AS builder
WORKDIR /app

COPY backend/tsconfig.json ./backend/
COPY backend/src ./backend/src

RUN npm run build --workspace=backend

# ------------------------------------------------------------------------------
# Stage 3: Install production-only dependencies
# ------------------------------------------------------------------------------
FROM node:20-alpine AS prod-deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

RUN npm ci --workspace=backend --include-workspace-root=false --omit=dev \
    && npm cache clean --force

# ------------------------------------------------------------------------------
# Stage 4: Minimal non-root runtime image
# ------------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app/backend

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nodejs \
    && mkdir -p /app/backend/uploads/resumes \
    && chown -R nodejs:nodejs /app

COPY --from=prod-deps --chown=nodejs:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=nodejs:nodejs /app/backend/package.json ./package.json
COPY --from=builder --chown=nodejs:nodejs /app/backend/dist ./dist

USER nodejs

ENV PORT=5001
EXPOSE 5001

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5001) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/server.js"]
