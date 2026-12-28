import type { NextConfig } from "next";
import articleIndex from "./public/articles/index.json";
import { projectRegistry } from "./lib/project-registry";
import { CANONICAL_SITE_ORIGIN } from "./lib/seo";

function canonicalUrl(path: `/${string}`) {
  return `${CANONICAL_SITE_ORIGIN}${path}`;
}

// The proxy owns extensionless /en/articles and /ug/articles redirects.
// Config rules for them also matched internal rewrites and redirected public articles to themselves.
const canonicalArticleRedirects = articleIndex.flatMap(({ id }) => {
  const destination = canonicalUrl(`/articles/${id}`);

  return [
    {
      source: `/en/articles/${id}.html`,
      destination,
      permanent: true,
    },
    {
      source: `/ug/articles/${id}.html`,
      destination,
      permanent: true,
    },
    {
      source: `/articles/${id}.html`,
      destination,
      permanent: true,
    },
    {
      source: `/blog/${id}`,
      destination,
      permanent: true,
    },
    {
      source: `/blog/${id}.html`,
      destination,
      permanent: true,
    },
    {
      source: `/article/${id}`,
      destination,
      permanent: true,
    },
    {
      source: `/article/${id}.html`,
      destination,
      permanent: true,
    },
  ];
});

// Keep indexed directory links working when a project's hostname changes.
const legacyToolSlugs: Partial<Record<number, readonly string[]>> = {
  // Moved from tilim.net (8, 32, 34) and risale.netlify.app (1), where their
  // slugs came from their names.
  1: ["uyghur-cuisine"],
  8: ["word-chain-game"],
  15: ["uyghur-scholar"],
  // Descriptive aliases for language tools whose canonical slug is the subdomain label.
  31: ["learn-uyghur"],
  32: ["science-hub"],
  34: ["children"],
  36: ["uyghur-words-for-kids"],
  50: ["voice-to-text"],
  52: ["text-to-speech", "uyghur-tts"],
  85: ["uyghur-spell-checker"],
  87: ["uyghur-names-dictionary", "names-dictionary"],
  // Moved from vercel.app / netlify.app on 2026-11-21, where their slugs came
  // from their names; the slug is now the idirak.com subdomain label.
  2: ["greeting-cards"],
  9: ["world-clock"],
  21: ["budget-manager"],
  23: ["stay-healthy"],
  29: ["hashtag-generator"],
  33: ["characters"],
  // Renamed from dunyarim.idirak.com to dunyayim.idirak.com on 2026-11-27.
  57: ["dunyarim"],
};

// Categories merged on 2026-11-21 (21 → 10): each retired category page
// sends visitors and search engines to the group its tools moved to.
const retiredCategories: Readonly<Record<string, string>> = {
  utility: "productivity",
  service: "productivity",
  software: "productivity",
  intelligence: "ai",
  hero: "games",
  smarthome: "design",
  graphics: "design",
  recipe: "lifestyle",
  finance: "lifestyle",
  health: "lifestyle",
  research: "culture",
  crypto: "tools",
};

// Tools taken down for good. Their directory pages send visitors and search
// engines to the category they were in, rather than answering 404.
const removedTools: ReadonlyArray<{ id: number; slugs: readonly string[]; category: string }> = [
  // Ulan AI (ulan.idirak.com), retired 2026-11-21.
  { id: 16, slugs: ["ulan", "ulan-ai"], category: "ai" },
];

const removedToolRedirects = removedTools.flatMap(({ id, slugs, category }) => {
  const destination = canonicalUrl(`/tools/category/${category}`);
  const sources = [
    `/tools/${id}`,
    `/tools/${id}.html`,
    // The English address of a tool page, and the internal Uyghur form.
    `/en/tools/${id}`,
    `/ug/tools/${id}`,
    ...slugs.flatMap((slug) =>
      [`/tools/${slug}`, `/projects/${slug}`, `/tool/${slug}`].flatMap((path) => [path, `${path}.html`]),
    ),
  ];
  return sources.map((source) => ({ source, destination, permanent: true }));
});

const retiredCategoryRedirects = Object.entries(retiredCategories).map(
  ([from, to]) => ({
    source: `/tools/category/${from}`,
    destination: canonicalUrl(`/tools/category/${to}`),
    permanent: true,
  }),
);

const canonicalToolRedirects = projectRegistry.flatMap(
  ({ id, slug, directoryPath }) => {
    const destination = canonicalUrl(directoryPath);
    const slugs = new Set([slug, ...(legacyToolSlugs[id] ?? [])]);
    const slugPaths = [...slugs].flatMap((projectSlug) => [
      `/tools/${projectSlug}`,
      `/projects/${projectSlug}`,
      `/tool/${projectSlug}`,
    ]);

    return [
      ...slugPaths.flatMap((source) => [
        {
          source,
          destination,
          permanent: true,
        },
        {
          source: `${source}.html`,
          destination,
          permanent: true,
        },
      ]),
      {
        source: `/tools/${id}.html`,
        destination,
        permanent: true,
      },
    ];
  },
);

const legacyStaticPageRedirects = [
  {
    source: "/index.html",
    destination: canonicalUrl("/ug"),
    permanent: true,
  },
  {
    source: "/home",
    destination: canonicalUrl("/ug"),
    permanent: true,
  },
  {
    source: "/home.html",
    destination: canonicalUrl("/ug"),
    permanent: true,
  },
  {
    source: "/articles.html",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/blog",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/blog.html",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/article",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/article.html",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/en/articles.html",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/ug/articles.html",
    destination: canonicalUrl("/articles"),
    permanent: true,
  },
  {
    source: "/what-is-idirak.html",
    destination: canonicalUrl("/what-is-idirak"),
    permanent: true,
  },
  {
    source: "/suniy-idrak.html",
    destination: canonicalUrl("/suniy-idrak"),
    permanent: true,
  },
  {
    source: "/uyghur-ai.html",
    destination: canonicalUrl("/uyghur-ai"),
    permanent: true,
  },
  {
    source: "/privacy.html",
    destination: canonicalUrl("/privacy"),
    permanent: true,
  },
  {
    source: "/workspace.html",
    destination: canonicalUrl("/workspace"),
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  // Standalone output for Netlify
  output: "standalone",

  // News posts are read from content/news at build time; ship them with the
  // server bundle too so an on-demand render can read them.
  outputFileTracingIncludes: {
    "/\\[locale\\]/news": ["./content/news/**/*.md"],
    "/\\[locale\\]/news/\\[slug\\]": ["./content/news/**/*.md"],
    "/sitemap.xml": ["./content/news/**/*.md"],
    // Article bodies and FAQs (content/articles/<id>.json) are read the same
    // way; the body search API reads them on every request.
    "/\\[locale\\]/articles/\\[id\\]": ["./content/articles/*.json"],
    "/api/articles/search": ["./content/articles/*.json"],
    // The admin's IndexNow button reads the public key file.
    "/api/admin/indexnow": ["./public/*.txt"],
  },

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
        destination: canonicalUrl("/ug"),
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
        destination: canonicalUrl("/privacy/namaztime"),
        permanent: true,
      },
      ...legacyStaticPageRedirects,
      ...canonicalArticleRedirects,
      ...canonicalToolRedirects,
      ...retiredCategoryRedirects,
      ...removedToolRedirects,
      {
        source: "/:path*",
        has: [{ type: "host", value: "idirak.com" }],
        destination: `${CANONICAL_SITE_ORIGIN}/:path*`,
        permanent: true,
      },
    ];
  },

  // Headers for caching static assets
  async headers() {
    return [
      // Baseline security headers for every response. Framing is left open
      // on purpose: the network embed may be loaded inside other sites.
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // FLOSS/fund ownership check for www.idirak.com (see public/funding.json).
      {
        source: "/.well-known/funding-manifest-urls",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
      // The word-of-the-day widget (public/embed/word.js) runs on other
      // sites: it and the Uyghur font it draws with must be loadable from them.
      {
        source: "/embed/:file*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/fonts/noto-naskh-arabic-uyghur-400.woff2",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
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
