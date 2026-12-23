import type { NextConfig } from "next";

const WORKR_URL = process.env.WORKR_URL || "http://localhost:3002";
const INTERVIEWCALL_URL = process.env.INTERVIEWCALL_URL || "http://localhost:3001";
  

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
        {
          source: "/workr-static/:path*",
          destination: `${WORKR_URL}/:path*`,
        },
        {
          source: "/",
          destination: `${WORKR_URL}/dashboard`,
        },
        {
          source: "/:path*",
          destination: `${WORKR_URL}/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;