import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/ai-automation-agency',
  assetPrefix: '/ai-automation-agency/',
};

export default nextConfig;
