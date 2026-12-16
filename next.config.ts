import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Persona query links serve static, noindex variants of the same canonical
  // homepage. No client-side swap means no headline flicker.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "query", key: "p", value: "(?<persona>ops|founder|agency)" }],
          destination: "/p/:persona",
        },
      ],
    };
  },
};

export default nextConfig;
