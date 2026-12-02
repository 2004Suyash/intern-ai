import type { NextConfig } from "next";
import path from "path";

const isStandalone = process.env.NEXT_STANDALONE === "true";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isStandalone
    ? {
        output: "standalone" as const,
        outputFileTracingRoot: path.join(__dirname, ".."),
      }
    : {}),
};

export default nextConfig;
