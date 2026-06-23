import fs from "node:fs";
import path from "node:path";

const baseUrl = "https://idirak.com";
const defaultOgImageUrl = `${baseUrl}/og-image.svg`;
const articlesDir = path.join(process.cwd(), "public", "articles");
const indexPath = path.join(articlesDir, "index.json");

const articles = JSON.parse(fs.readFileSync(indexPath, "utf8"));

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function stripBrand(title) {
  return title.replace(/\s*\|\s*Idirak\s*$/i, "").trim();
}

function absoluteAssetUrl(value) {
  return new URL(value || "/og-image.svg", baseUrl).toString();
}

function extractMetaContent(html, attr, key) {
  const match = html.match(
    new RegExp(
      `<meta[^>]+${attr}=["']${key}["'][^>]+content=["']([^"']*)["'][^>]*>`,
      "i"
    )
  );

  return match?.[1]?.trim() || "";
}

function buildKeywords(article) {
  const slugKeywords = article.id
    .split("-")
    .filter(Boolean)
    .map((part) => part.replace(/^\w/, (char) => char.toUpperCase()));

  const values = [
    article.title.uy,
    article.title.en,
    article.category.uy,
    article.category.en,
    ...slugKeywords,
    "ئۇيغۇرچە",
    "Uyghur AI",
    "Idirak",
  ];

  return Array.from(new Set(values))
    .filter(Boolean)
    .join(", ");
}

function buildSeoBlock(article, html) {
  const canonical = `${baseUrl}/articles/${article.file}`;
  const publishedDate = `${article.date}-01`;
  const articleImageUrl = article.image
    ? absoluteAssetUrl(article.image)
    : defaultOgImageUrl;
  const description =
    extractMetaContent(html, "name", "description") ||
    `${article.description.uy}. ${article.description.en}.`;
  const keywords =
    extractMetaContent(html, "name", "keywords") || buildKeywords(article);
  const ogTitle =
    extractMetaContent(html, "property", "og:title") || stripBrand(article.title.uy);
  const ogDescription =
    extractMetaContent(html, "property", "og:description") || description;
  const twitterTitle =
    extractMetaContent(html, "name", "twitter:title") || ogTitle;
  const twitterDescription =
    extractMetaContent(html, "name", "twitter:description") || ogDescription;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: stripBrand(article.title.uy),
    name: stripBrand(article.title.uy),
    alternateName: article.title.en,
    description,
    url: canonical,
    mainEntityOfPage: canonical,
    inLanguage: "ug",
    datePublished: publishedDate,
    dateModified: publishedDate,
    articleSection: article.category.en,
    author: {
      "@type": "Organization",
      name: "Idirak",
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: defaultOgImageUrl,
      },
    },
    image: [articleImageUrl],
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: baseUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Idirak",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: `${baseUrl}/articles`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: stripBrand(article.title.uy),
        item: canonical,
      },
    ],
  };

  return `<!-- ARTICLE SEO START -->
<meta name="description" content="${escapeHtml(description)}">
<meta name="keywords" content="${escapeHtml(keywords)}">
<meta name="author" content="Idirak">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${escapeHtml(ogTitle)}">
<meta property="og:description" content="${escapeHtml(ogDescription)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="Idirak">
<meta property="og:locale" content="ug">
<meta property="og:image" content="${articleImageUrl}">
<meta property="og:image:alt" content="${escapeHtml(stripBrand(article.title.uy))}">
<meta property="article:published_time" content="${publishedDate}">
<meta property="article:section" content="${escapeHtml(article.category.en)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(twitterTitle)}">
<meta name="twitter:description" content="${escapeHtml(twitterDescription)}">
<meta name="twitter:image" content="${articleImageUrl}">
<script id="article-seo-json-ld" type="application/ld+json">${JSON.stringify(articleJsonLd)}</script>
<script id="article-breadcrumb-json-ld" type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>
<!-- ARTICLE SEO END -->`;
}

function syncArticle(article) {
  const filePath = path.join(articlesDir, article.file);
  let html = fs.readFileSync(filePath, "utf8");
  const brandedTitle = `${stripBrand(article.title.uy)} | Idirak`;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(brandedTitle)}</title>`
  );

  html = html
    .replace(/<!-- ARTICLE SEO START -->[\s\S]*?<!-- ARTICLE SEO END -->\s*/gi, "")
    .replace(/<meta[^>]+name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+name=["']keywords["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+name=["']author["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+name=["']robots["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+name=["']twitter:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta[^>]+property=["']article:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<script[^>]+id=["']article-(?:seo|breadcrumb)-json-ld["'][\s\S]*?<\/script>\s*/gi, "");

  const seoBlock = buildSeoBlock(article, html);
  html = html.replace(/<\/title>/i, `</title>\n${seoBlock}`);

  fs.writeFileSync(filePath, html);
}

articles.forEach(syncArticle);

console.log(`Synced SEO metadata for ${articles.length} article pages.`);
