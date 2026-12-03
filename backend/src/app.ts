import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import swaggerUi from "swagger-ui-express";

import { corsMiddleware } from "./config/cors";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";
import { swaggerSpec } from "./config/swagger";
import { errorHandler, notFound } from "./middleware/errorMiddleware";
import { globalRateLimiter } from "./middleware/rateLimitMiddleware";
import apiRouter from "./routes";

const app = express();

app.set("trust proxy", 1);

/* ── Security ────────────────────────────────────────────── */
app.use(helmet());
app.use(corsMiddleware);
app.use(globalRateLimiter);

/* ── Parsing ─────────────────────────────────────────────── */
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* ── Logging ─────────────────────────────────────────────── */
if (env.isDev) app.use(morgan("dev"));

/* ── Static uploads ──────────────────────────────────────── */
const staticUploadsDir = process.env.VERCEL
  ? "/tmp/uploads"
  : path.join(__dirname, "../uploads");
app.use("/uploads", express.static(staticUploadsDir));

/* ── Root & Health check ─────────────────────────────────── */
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "SIH25033 InternAI Backend API",
    health: "/api/health",
    docs: "/api-docs",
    environment: env.nodeEnv,
  });
});

app.get("/favicon.ico", (_req, res) => {
  res.status(204).end();
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "SIH25033 Backend is running",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

/* ── Swagger docs ────────────────────────────────────────── */
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "SIH25033 API Docs",
    customCss: ".swagger-ui .topbar { background-color: #1e1b4b; }",
  })
);
app.get("/api-docs.json", (_req, res) => res.json(swaggerSpec));

/* ── API Routes ──────────────────────────────────────────── */
app.use("/api", async (_req, _res, next) => {
  if (env.nodeEnv !== "test") {
    await connectDatabase();
  }
  next();
});
app.use("/api", apiRouter);

/* ── 404 + Error handler ─────────────────────────────────── */
app.use(notFound);
app.use(errorHandler);

export default app;
