import type { NextConfig } from "next";

// GitHub Pages serves this repo from /school-finder-bangladesh/, not the domain root,
// so the base path is only applied when building in GitHub Actions (`next dev` stays at /).
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const basePath = isGithubActions ? "/school-finder-bangladesh" : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
};

export default nextConfig;
