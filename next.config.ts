import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standard Next.js build (was output: 'export') so middleware.ts runs and can write the crawl log.
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
