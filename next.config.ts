import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    domains: ["viajandowild.cl", "www.viajandowild.cl"],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;