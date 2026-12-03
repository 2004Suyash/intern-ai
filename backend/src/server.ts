import app                from "./app";
import { env }           from "./config/env";
import { connectDatabase, disconnectDatabase } from "./config/database";
import { logger }        from "./utils/logger";
import fs                from "fs";
import path              from "path";

// Ensure upload directory exists (use writable /tmp on Vercel)
const uploadDir = process.env.VERCEL
  ? "/tmp/uploads/resumes"
  : path.join(__dirname, "../uploads/resumes");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

async function startServer(): Promise<void> {
  await connectDatabase();

  const server = app.listen(env.port, "0.0.0.0", () => {
    logger.info(`🚀 Backend running on http://0.0.0.0:${env.port}`);
    logger.info(`🌐 Frontend URL  : ${env.frontendUrl || env.clientUrl}`);
    logger.info(`🌍 Environment   : ${env.nodeEnv}`);
    logger.info(`✅ Health check  : http://localhost:${env.port}/api/health`);
  });

  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      logger.error(
        `Port ${env.port} is already in use by another process. Stop the existing process on port ${env.port} and restart \`npm run dev\`.`
      );
      logger.info(
        `PowerShell fix: Stop-Process -Id (Get-NetTCPConnection -LocalPort ${env.port} -State Listen).OwningProcess -Force`
      );
      process.exit(1);
    }
    logger.error("Server failed to listen:", err);
    process.exit(1);
  });

  // Graceful shutdown (close idle keep-alive sockets so tsx watch restarts cleanly)
  function shutdown(signal: string) {
    logger.info(`${signal} received — shutting down gracefully`);
    server.closeAllConnections?.();
    server.close(async () => {
      await disconnectDatabase();
      logger.info("Server closed");
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 2000).unref();
  }

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT",  () => shutdown("SIGINT"));

  process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled rejection:", reason);
    shutdown("UNHANDLED_REJECTION");
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    logger.error("Failed to start server:", err);
    process.exit(1);
  });
}

export default app;
