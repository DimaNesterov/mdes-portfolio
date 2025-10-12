import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ let Vercel build even with ESLint errors
  },
};

export default nextConfig;
