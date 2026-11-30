import cors from "cors";
import { env } from "./env";

const LOCAL_NETWORK_PATTERNS = [
  /^http:\/\/192\.168\.\d+\.\d+(:\d+)?$/,
  /^http:\/\/10\.\d+\.\d+\.\d+(:\d+)?$/,
];

export const corsMiddleware = cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (
      env.isDev ||
      origin === env.clientUrl ||
      origin.includes("localhost") ||
      origin.includes("127.0.0.1") ||
      origin.includes("vercel.app") ||
      origin.includes("netlify.app") ||
      LOCAL_NETWORK_PATTERNS.some((pattern) => pattern.test(origin))
    ) {
      return callback(null, true);
    }

    const allowed = env.clientUrl.split(",").map((s) => s.trim());
    if (allowed.includes(origin)) return callback(null, true);

    return callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});
