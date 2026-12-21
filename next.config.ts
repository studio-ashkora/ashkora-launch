import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@studio/core"],
  // Parallel builders in one app each set NEXT_DIST_DIR (for example .next-site-vesper) so their builds never collide.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default config;
