# syntax=docker/dockerfile:1.7

# ==============================================================================
# InternAI Backend — Production Multi-Stage Dockerfile (AWS EC2 / Container)
# Build context: repository root (npm workspaces monorepo)
# Build: docker build -f backend/Dockerfile -t internai-backend .
# ==============================================================================

FROM node:22-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# ------------------------------------------------------------------------------
# Stage 1: Install workspace dependencies (including devDependencies for tsc)
# ------------------------------------------------------------------------------
FROM base AS deps

COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

RUN npm ci --workspace=backend --include-workspace-root=false

# ------------------------------------------------------------------------------
# Stage 2: Compile TypeScript source -> backend/dist
# ------------------------------------------------------------------------------
FROM deps AS builder

COPY backend/tsconfig.json ./backend/
COPY backend/src ./backend/src

RUN npm run build --workspace=backend

# ------------------------------------------------------------------------------
# Stage 3: Install production-only dependencies
# ------------------------------------------------------------------------------
FROM base AS prod-deps

COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

RUN npm ci --workspace=backend --include-workspace-root=false --omit=dev \
    && npm cache clean --force

# ------------------------------------------------------------------------------
# Stage 4: Minimal non-root runtime image
# ------------------------------------------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app/backend

ENV NODE_ENV=production
ENV PORT=5000

RUN mkdir -p /app/backend/uploads/resumes \
    && chown -R node:node /app

COPY --from=prod-deps --chown=node:node /app/node_modules /app/node_modules
COPY --from=builder --chown=node:node /app/backend/package.json ./package.json
COPY --from=builder --chown=node:node /app/backend/dist ./dist

USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5000) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["npm", "start"]
