import type { NextConfig } from "next";

// Static export so the site can live on GitHub Pages, Netlify, or any
// bucket. If serving from a sub-path (e.g. GitHub Pages project site),
// set PAGES_BASE_PATH=/repo-name at build time.
const basePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath ?? "",
  },
  images: { unoptimized: true },
};

export default nextConfig;
