import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const nextConfig = {
  // A stray package-lock.json in the parent directory makes Turbopack guess the
  // wrong workspace root. Pin it to this project.
  turbopack: { root: here },
  // Pages visited in the last minute open from the browser's cache when you
  // come back to them, instead of waiting for the server again.
  experimental: {
    staleTimes: { dynamic: 60, static: 300 },
  },
  // The installed-app service worker must never be cached, so updates reach
  // everyone on their next visit.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Other sites may not show this one inside a frame (stops click-stealing pages).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Sign-in only works on the main domain, so the old addresses go there, same page.
      // API calls and the service worker file are left alone: neither copes with a redirect.
      ...["complykitapp.vercel.app", "cacompliancetool.vercel.app"].map((host) => ({
        source: "/:path((?!api/|sw\\.js).*)",
        has: [{ type: "host", value: host }],
        destination: "https://cacompliancetool.com/:path",
        permanent: true,
      })),
      // The forms library was removed; old links land on the dashboard.
      { source: "/forms", destination: "/dashboard", permanent: false },
    ];
  },
};

export default nextConfig;
