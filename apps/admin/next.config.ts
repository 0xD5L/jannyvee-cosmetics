import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  transpilePackages: ["@jannyvee/shared", "@jannyvee/ui"],
};

export default nextConfig;
