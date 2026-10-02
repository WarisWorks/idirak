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

interface ArticleSitemapData {
  id: string;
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
  {
    url: siteUrl("/about"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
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
  // The index records a publication month, not a verified modification date.
  // Omit lastModified until real content-update dates are available.
  changeFrequency: "monthly",
  priority: 0.7,
}));

const projectDirectoryPages: MetadataRoute.Sitemap = projectRegistry
  .filter(
    (project) =>
      project.status === "active" && project.includeInMainSitemap,
  )
  .map((project) => ({
    url: siteUrl(project.directoryPath),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...mainPages,
    ...categoryPages,
    ...articlePages,
    ...projectDirectoryPages,
  ];
}
