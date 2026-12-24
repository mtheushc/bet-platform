import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  // Explicitly disable Turbopack to use Webpack (more stable on Free tier)
  experimental: {
    turboRemoveImportSyntax: true,
  },
  webpack(config) {
    // Ensure CSS modules and other webpack optimizations work
    config.module.rules.push({
      test: /\.(ogg|mp3|wav|mpe?t)$/i,
      use: ['url-loader'],
    });
    return config;
  },
};

export default nextConfig;
