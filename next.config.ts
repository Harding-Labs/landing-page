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

  // Blueprints used to open on the home page. Links shared from then carry
  // ?demo=<slug> (a blueprint) or ?demo_error=<code> (a failed no-JS run).
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "query", key: "demo", value: "(?<slug>[a-z0-9][a-z0-9-]{2,70})" }],
        destination: "/b/:slug",
        permanent: false,
      },
      {
        source: "/",
        has: [{ type: "query", key: "demo_error", value: "(?<code>[a-z-]{2,40})" }],
        destination: "/sorry/:code",
        permanent: false,
      },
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
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
