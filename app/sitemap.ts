import type { MetadataRoute } from "next";
import articleIndex from "@/public/articles/index.json";
import { projectRegistry } from "@/lib/project-registry";
import {
  categoryRegistry,
  CATEGORY_BASE_PATH,
  TOOLS_INDEX_PATH,
} from "@/lib/categories";
import { CANONICAL_SITE_ORIGIN } from "@/lib/seo";
import { LEARN_HUB_PATHS, UYGHUR_AI_HUB_PATHS } from "@/lib/i18n/routes";
import { NEWS_PATH, getNewsPosts } from "@/lib/news";
import { glossaryWords, wordPath } from "@/lib/glossary-words";

interface ArticleSitemapData {
  id: string;
  updatedAt?: string;
}

const articles = articleIndex as ArticleSitemapData[];

function siteUrl(path: `/${string}`) {
  return path === "/" ? CANONICAL_SITE_ORIGIN : `${CANONICAL_SITE_ORIGIN}${path}`;
}

const homeLanguageAlternates = {
  languages: {
    en: siteUrl("/en"),
    ug: siteUrl("/ug"),
    "x-default": siteUrl("/ug"),
  },
};

// The Uyghur AI hub is one page in two languages at two URLs.
const uyghurAiHubAlternates = {
  languages: {
    en: siteUrl(UYGHUR_AI_HUB_PATHS.en),
    ug: siteUrl(UYGHUR_AI_HUB_PATHS.uy),
    "x-default": siteUrl(UYGHUR_AI_HUB_PATHS.uy),
  },
};

// The learning hub is also one page in two languages at two URLs.
const learnHubAlternates = {
  languages: {
    en: siteUrl(LEARN_HUB_PATHS.en),
    ug: siteUrl(LEARN_HUB_PATHS.uy),
    "x-default": siteUrl(LEARN_HUB_PATHS.uy),
  },
};

/**
 * A page with an English address (lib/i18n/routes.ts): both versions are
 * listed, each naming the other, so a crawler finds the English one even
 * though it sends no language cookie.
 */
function languagePair(
  path: `/${string}`,
  entry: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">,
): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      ug: siteUrl(path),
      en: siteUrl(`/en${path}`),
      "x-default": siteUrl(path),
    },
  };
  return [
    { ...entry, url: siteUrl(path), alternates },
    { ...entry, url: siteUrl(`/en${path}`), alternates },
  ];
}

const mainPages: MetadataRoute.Sitemap = [
  {
    url: siteUrl("/en"),
    changeFrequency: "weekly",
    priority: 1,
    alternates: homeLanguageAlternates,
  },
  {
    url: siteUrl("/ug"),
    changeFrequency: "weekly",
    priority: 1,
    alternates: homeLanguageAlternates,
  },
  {
    url: siteUrl("/workspace"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  ...languagePair("/projects", { changeFrequency: "weekly", priority: 0.8 }),
  ...languagePair("/platform", { changeFrequency: "monthly", priority: 0.6 }),
  ...languagePair("/about", { changeFrequency: "monthly", priority: 0.9 }),
  {
    url: siteUrl("/what-is-idirak"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: siteUrl(UYGHUR_AI_HUB_PATHS.uy),
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: uyghurAiHubAlternates,
  },
  {
    url: siteUrl(UYGHUR_AI_HUB_PATHS.en),
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: uyghurAiHubAlternates,
  },
  {
    url: siteUrl(LEARN_HUB_PATHS.uy),
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: learnHubAlternates,
  },
  {
    url: siteUrl(LEARN_HUB_PATHS.en),
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: learnHubAlternates,
  },
  {
    url: siteUrl("/developers"),
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    url: siteUrl("/status"),
    changeFrequency: "daily",
    priority: 0.3,
  },
  {
    url: siteUrl("/privacy"),
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: siteUrl("/privacy/aether-newtab"),
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: siteUrl("/privacy/namaztime"),
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: siteUrl("/articles"),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: siteUrl(NEWS_PATH),
    changeFrequency: "daily",
    priority: 0.8,
  },
  {
    url: siteUrl(TOOLS_INDEX_PATH),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: siteUrl(CATEGORY_BASE_PATH),
    changeFrequency: "weekly",
    priority: 0.8,
  },
];

const categoryPages: MetadataRoute.Sitemap = categoryRegistry.map(
  (category) => ({
    url: siteUrl(category.path as `/${string}`),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }),
);

const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
  url: siteUrl(`/articles/${article.id}`),
  // Only use dates recorded during an actual editorial review.
  lastModified: article.updatedAt,
  changeFrequency: "monthly",
  priority: 0.7,
}));

// One entry per file in content/news; adding a post adds its URL here.
const newsPages: MetadataRoute.Sitemap = getNewsPosts().map((post) => ({
  url: siteUrl(`${NEWS_PATH}/${post.slug}`),
  lastModified: post.date,
  changeFrequency: "monthly",
  priority: 0.6,
}));

const projectDirectoryPages: MetadataRoute.Sitemap = projectRegistry
  .filter(
    (project) =>
      project.status === "active" && project.includeInMainSitemap,
  )
  .flatMap((project) =>
    languagePair(project.directoryPath as `/${string}`, {
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

// One page per row of the AI glossary: "RAG نېمە؟", "مودېل نېمە؟".
const wordPages: MetadataRoute.Sitemap = glossaryWords.map((word) => ({
  url: siteUrl(wordPath(word) as `/${string}`),
  changeFrequency: "monthly",
  priority: 0.5,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...mainPages,
    ...categoryPages,
    ...articlePages,
    ...newsPages,
    ...projectDirectoryPages,
    ...wordPages,
  ];
}
