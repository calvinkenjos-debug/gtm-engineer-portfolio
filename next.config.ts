import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /?p=founder serves the static /p/founder page. No client-side swap, so there
  // is no headline flicker, and "/" without a param stays the indexed default.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "query", key: "p", value: "(?<persona>founder|agency)" }],
          destination: "/p/:persona",
        },
      ],
    };
  },
};

export default nextConfig;
