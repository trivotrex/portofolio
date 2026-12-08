import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: {
    dangerouslyAllowSVG: true,
    unoptimized: false,
  },
};

export default nextConfig;
