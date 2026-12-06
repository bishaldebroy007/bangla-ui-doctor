import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: [
    "playwright",
    "playwright-core",
    "@sparticuz/chromium",
    "pg",
  ],
  outputFileTracingIncludes: {
    "/api/scans": [
      "./node_modules/playwright-core/browsers.json",
      "./node_modules/axe-core/axe.min.js",
      "./node_modules/@sparticuz/chromium/bin/**/*",
    ],
  },
  outputFileTracingExcludes: {
    "/api/scans": ["./node_modules/playwright-core/lib/vite/**/*"],
    "/api/scans/\\[id\\]": [
      "./node_modules/playwright/**/*",
      "./node_modules/playwright-core/**/*",
      "./node_modules/@sparticuz/chromium/**/*",
      "./node_modules/axe-core/**/*",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
