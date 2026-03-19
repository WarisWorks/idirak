import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for Netlify
  output: "standalone",

  // Image optimization settings
  images: {
    unoptimized: true, // Netlify handles image optimization
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-e996a69c756e4a53b179008287248f05.r2.dev",
      },
    ],
  },

  // No trailing slashes
  trailingSlash: false,

  // Headers for caching static assets
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|png|webp|mp4|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
