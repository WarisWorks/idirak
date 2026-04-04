import { MetadataRoute } from "next";
import { tools, articles } from "@/lib/constants";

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
      url: `${baseUrl}/articles`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Article pages
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}${article.url}`,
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
