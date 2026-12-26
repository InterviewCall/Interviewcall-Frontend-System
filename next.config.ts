import type { NextConfig } from "next";

const INTERVIEWCALL_URL =
  process.env.INTERVIEWCALL_URL || "http://localhost:3001";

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

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/academy",
          destination: `${INTERVIEWCALL_URL}/academy/job-switch`,
        },
        {
          source: "/academy/:path*",
          destination: `${INTERVIEWCALL_URL}/academy/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;