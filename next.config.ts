import type { NextConfig } from "next";
import articleIndex from "./public/articles/index.json";

const canonicalArticleRedirects = articleIndex.flatMap(({ id }) => {
  const destination = `https://www.idirak.com/articles/${id}`;

  return [
    {
      source: `/en/articles/${id}`,
      destination,
      permanent: true,
    },
    {
      source: `/en/articles/${id}.html`,
      destination,
      permanent: true,
    },
    {
      source: `/articles/${id}.html`,
      destination,
      permanent: true,
    },
  ];
});

const nextConfig: NextConfig = {
  // Standalone output for Netlify
  output: "standalone",

  // Allow local dev access via 127.0.0.1 (in addition to localhost)
  allowedDevOrigins: ["127.0.0.1"],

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

  // Preserve indexed legacy article URLs after the native React migration
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "idirak.com" }],
        destination: "https://www.idirak.com/ug",
        permanent: true,
      },
      {
        source: "/",
        has: [{ type: "host", value: "www.idirak.com" }],
        destination: "/ug",
        permanent: true,
      },
      {
        source: "/",
        destination: "/ug",
        permanent: false,
      },
      {
        source: "/privacy/namaztime.html",
        destination: "https://www.idirak.com/privacy/namaztime",
        permanent: true,
      },
      ...canonicalArticleRedirects,
      {
        source: "/:path*",
        has: [{ type: "host", value: "idirak.com" }],
        destination: "https://www.idirak.com/:path*",
        permanent: true,
      },
    ];
  },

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
