import type { NextConfig } from "next";
import { MERCH_ENABLED } from "./lib/merch";

const nextConfig: NextConfig = {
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
  async redirects() {
    return [
      {
        source: "/directory/health-training/regional-gsp-rehab-starter",
        destination: "/directory/health-training",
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
          ]
        : []),
    ];
  },
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
  },
};

export default nextConfig;
