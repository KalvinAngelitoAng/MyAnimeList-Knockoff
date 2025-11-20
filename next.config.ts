import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Ensure CSS is properly handled in production
  experimental: {
    optimizeCss: true,
  },
  images: {
    domains: [
      "cdn.myanimelist.net"
    ]
  }
};

export default nextConfig;
