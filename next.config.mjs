/** @type {import('next').NextConfig} */
// On GitHub Actions the site is published to https://shubham2437.github.io/ds-art/
const basePath = process.env.GITHUB_ACTIONS ? "/ds-art" : "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
