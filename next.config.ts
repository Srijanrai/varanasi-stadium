import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is built to plain HTML files (no server functions), so every page is served straight from the CDN.
  output: "export",
  // Lets a second build (e.g. a production audit) run without touching the dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  trailingSlash: true,
  // Always render <title>, description and share tags in <head> (no metadata streaming),
  // so every crawler and link-preview bot (WhatsApp, Facebook, SEO tools) sees them.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  images: {
    // Resizing is done by Netlify's Image CDN (see lib/image-loader.ts), which picks AVIF/WebP itself.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // All photos are self-hosted in /public/images (CC-licensed ones are credited on /credits/).
  },
};

export default nextConfig;
