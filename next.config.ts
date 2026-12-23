import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/academy",
          destination: "http://localhost:3001/academy/job-switch",
        },
        {
          source: "/academy/:path*",
          destination: "http://localhost:3001/academy/:path*",
        },
        {
          source: "/workr-static/:path*",
          destination: "http://localhost:3002/:path*",
        },
        {
          source: "/",
          destination: "http://localhost:3002/dashboard",
        },
        {
          source: "/:path*",
          destination: "http://localhost:3002/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
