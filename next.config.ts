import type { NextConfig } from "next";
import { MERCH_ENABLED } from "./lib/merch";

const localePrefix = "/:locale(de|fr|es|it)";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/directory/health-training/regional-gsp-rehab-starter",
        destination: "/directory/health-training",
        permanent: false,
      },
      {
        source: `${localePrefix}/directory/health-training/regional-gsp-rehab-starter`,
        destination: `${localePrefix}/directory/health-training`,
        permanent: false,
      },
      ...(!MERCH_ENABLED
        ? [
            {
              source: "/merch",
              destination: "/",
              permanent: false,
            },
            {
              source: "/merch/:path*",
              destination: "/",
              permanent: false,
            },
            {
              source: `${localePrefix}/merch`,
              destination: "/:locale",
              permanent: false,
            },
            {
              source: `${localePrefix}/merch/:path*`,
              destination: "/:locale",
              permanent: false,
            },
          ]
        : []),
    ];
  },
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
  },
};

export default nextConfig;
