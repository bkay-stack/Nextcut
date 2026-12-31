import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Sends the styles with the page, so a slow connection does not have to ask
    // for them before it can show anything
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF files are smaller. Browsers without it get WebP.
    formats: ["image/avif", "image/webp"],
    // 85 is for the Lookbook, where the detail of the cut matters
    qualities: [75, 85],
    // The defaults, and 512 for photos half as wide as a phone. Without it they
    // are fetched at 640
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
