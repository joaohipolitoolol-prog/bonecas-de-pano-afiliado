import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384, 512],
    qualities: [60, 75],
  },
};

export default nextConfig;
