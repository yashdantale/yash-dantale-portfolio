import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  // Keep Turbopack scoped to this app, not its parent Documents/GitHub folder.
  turbopack: { root: process.cwd() },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
