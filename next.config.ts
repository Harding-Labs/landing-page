import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // PostHog's API paths end in a slash; redirecting them would break ingestion.
  skipTrailingSlashRedirect: true,

  // First-party relay for PostHog, so ad blockers that drop third-party
  // analytics hosts do not drop our events. Keep in sync with POSTHOG_PROXY_PATH.
  async rewrites() {
    return [
      { source: "/relay-hl/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/relay-hl/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/relay-hl/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
