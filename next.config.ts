import type { NextConfig } from "next";

// Standard security headers on every page. No Content-Security-Policy yet: a strict one
// can break Google Analytics or the Amazon links, so it needs a report-only trial first.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// Guides folded into a stronger one on 2026-12-22, and the old full-catalog page.
const merged: Record<string, string> = {
  "/desk": "/categories/air",
  "/guides/air-purifier-room-size": "/guides/how-to-choose-an-air-purifier",
  "/guides/air-purifier-pollen-season": "/guides/how-to-choose-an-air-purifier",
  "/guides/air-purifier-home-office": "/guides/best-air-purifier-small-bedroom",
  "/guides/where-to-put-an-air-purifier-in-a-bedroom": "/guides/best-air-purifier-small-bedroom",
  "/guides/air-purifier-studio-apartment": "/guides/best-air-purifier-living-room",
  "/guides/should-you-run-an-air-purifier-24-7": "/guides/air-purifier-electricity-cost",
  "/guides/air-purifier-litter-box-smell": "/guides/do-you-need-a-carbon-filter-air-purifier",
  "/guides/air-purifier-bedroom-with-cat": "/guides/are-air-purifiers-safe-for-cats-and-birds",
  "/guides/air-purifier-dog-hair-apartment": "/guides/are-air-purifiers-safe-for-cats-and-birds",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(merged).map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
