import { MetadataRoute } from "next";
import { tools } from "@/lib/constants";
import fs from "fs";
import path from "path";

interface ArticleJson {
  id: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  date: string;
}

function getArticles(): ArticleJson[] {
  try {
    const filePath = path.join(process.cwd(), "public", "articles", "index.json");
    const fileContent = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(fileContent);
  } catch {
    return [];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://idirak.com";
  const currentDate = new Date().toISOString();

  // Main pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/workspace`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/what-is-idirak`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/suniy-idrak`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/uyghur-ai`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy/aether-newtab`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy/namaztime`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Article pages (read from JSON file)
  const articles = getArticles();
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.id}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Filter only idirak.com subdomains and force HTTPS
  const idirakSubdomainTools: MetadataRoute.Sitemap = tools
    .filter((tool) => {
      try {
        const url = new URL(tool.url);
        return url.hostname.endsWith("idirak.com");
      } catch {
        return false;
      }
    })
    .map((tool) => {
      const url = new URL(tool.url);
      url.protocol = "https:";

      return {
        url: url.toString(),
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    });

  return [...mainPages, ...articlePages, ...idirakSubdomainTools];
}

