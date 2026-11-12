import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client asked to remove the Recognition tab entirely (Nov 2026 feedback).
  // The /recap page is kept in the code but sends visitors to Glimpses 2026.
  async redirects() {
    return [{ source: "/recap", destination: "/gallery", permanent: false }];
  },
};

export default nextConfig;
