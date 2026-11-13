import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parseTools, projectSlug } from "./lib/project-data.mjs";

const projectRoot = process.cwd();
const expectedOrigin = "https://www.idirak.com";
const rootDomain = "idirak.com";
const forbiddenAiOcrHost = ["ai", "cor.idirak.com"].join("");
const misspelledRootDomain = ["idir", "ka.com"].join("");
const expectedAiOcrUrl = "https://aiocr.idirak.com/";
const errors = [];

function report(message) {
  errors.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(projectRoot, relativePath), "utf8");
}


function validateProjects(projects) {
  const ids = new Set();
  const slugs = new Set();
  const canonicalUrls = new Set();
  const directoryUrls = new Set();

  for (const project of projects) {
    let canonical;
    try {
      canonical = new URL(project.rawUrl);
    } catch {
      report(`Project ${project.id} has an invalid URL: ${project.rawUrl}`);
      continue;
    }

    const slug = projectSlug(project, canonical);
    const canonicalUrl = canonical.toString();
    const directoryUrl = `${expectedOrigin}/tools/${project.id}`;

    if (!Number.isSafeInteger(project.id) || project.id < 1) {
      report(`Project id must be a positive integer: ${project.id}`);
    }
    if (ids.has(project.id)) report(`Duplicate project id: ${project.id}`);
    if (slugs.has(slug)) report(`Duplicate project slug: ${slug}`);
    if (canonicalUrls.has(canonicalUrl)) {
      report(`Duplicate project canonical URL: ${canonicalUrl}`);
    }
    if (directoryUrls.has(directoryUrl)) {
      report(`Duplicate project directory URL: ${directoryUrl}`);
    }

    ids.add(project.id);
    slugs.add(slug);
    canonicalUrls.add(canonicalUrl);
    directoryUrls.add(directoryUrl);

    if (canonical.protocol !== "https:") {
      report(`Project ${project.id} must use HTTPS: ${canonicalUrl}`);
    }
    if (canonical.username || canonical.password || canonical.search || canonical.hash) {
      report(`Project ${project.id} canonical URL must not contain credentials, query, or hash`);
    }
    if (
      canonical.hostname === forbiddenAiOcrHost ||
      canonical.hostname === misspelledRootDomain ||
      canonical.hostname.endsWith(`.${misspelledRootDomain}`)
    ) {
      report(`Project ${project.id} uses forbidden hostname ${canonical.hostname}`);
    }
    if (canonical.hostname === rootDomain) {
      report(`Project ${project.id} uses the redirecting apex origin`);
    }
    if (new URL(directoryUrl).origin !== expectedOrigin) {
      report(`Project ${project.id} directory URL has the wrong canonical origin`);
    }
  }

  const aiOcr = projects.find((project) => project.id === 68);
  if (!aiOcr || new URL(aiOcr.rawUrl).toString() !== expectedAiOcrUrl) {
    report(`Project 68 must use ${expectedAiOcrUrl}`);
  }
}

function validateArticles() {
  let articles;
  try {
    articles = JSON.parse(read("public/articles/index.json"));
  } catch (error) {
    report(`public/articles/index.json is invalid JSON: ${error.message}`);
    return [];
  }

  if (!Array.isArray(articles)) {
    report("public/articles/index.json must contain an array");
    return [];
  }

  const ids = new Set();
  const urls = new Set();
  for (const [index, article] of articles.entries()) {
    if (!article || typeof article !== "object") {
      report(`Article entry ${index} must be an object`);
      continue;
    }

    const { id, date, updatedAt, title, description } = article;
    if (typeof id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      report(`Article entry ${index} has an invalid id: ${String(id)}`);
      continue;
    }
    if (ids.has(id)) report(`Duplicate article id: ${id}`);
    ids.add(id);

    const articleUrl = `${expectedOrigin}/articles/${id}`;
    if (urls.has(articleUrl)) report(`Duplicate article URL: ${articleUrl}`);
    urls.add(articleUrl);

    if (new URL(articleUrl).origin !== expectedOrigin) {
      report(`Article ${id} has the wrong canonical origin`);
    }
    if (
      typeof date !== "string" ||
      !/^\d{4}-(0[1-9]|1[0-2])(?:-\d{2})?$/.test(date) ||
      Number.isNaN(Date.parse(`${date.length === 7 ? `${date}-01` : date}T00:00:00.000Z`))
    ) {
      report(`Article ${id} has an invalid publication date: ${String(date)}`);
    }
    if (updatedAt !== undefined && (
      typeof updatedAt !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(updatedAt) ||
      Number.isNaN(Date.parse(updatedAt)) ||
      new Date(updatedAt).toISOString().slice(0, 10) !== updatedAt ||
      updatedAt < date
    )) report(`Article ${id} has an invalid review date: ${String(updatedAt)}`);
    for (const locale of ["uy", "en"]) {
      if (typeof title?.[locale] !== "string" || !title[locale].trim()) {
        report(`Article ${id} is missing title.${locale}`);
      }
      if (
        typeof description?.[locale] !== "string" ||
        !description[locale].trim()
      ) {
        report(`Article ${id} is missing description.${locale}`);
      }
    }

    // Keywords are optional, but a malformed or duplicated list silently
    // weakens the very tag it is there to strengthen.
    if (article.keywords !== undefined) {
      if (
        !Array.isArray(article.keywords) ||
        article.keywords.some(
          (keyword) => typeof keyword !== "string" || !keyword.trim(),
        )
      ) {
        report(`Article ${id} has a malformed keywords list`);
      } else if (
        new Set(article.keywords).size !== article.keywords.length
      ) {
        report(`Article ${id} has duplicate keywords`);
      }
    }
  }

  // One file per article: content/articles/<id>.json holds its blocks and
  // FAQ (lib/articles/content.ts and lib/articles/faq.ts read them).
  const contentDir = path.join(projectRoot, "content/articles");
  const contentFiles = fs.existsSync(contentDir)
    ? fs.readdirSync(contentDir).filter((file) => file.endsWith(".json"))
    : [];
  const contentIds = new Set();
  const faqIds = [];
  for (const file of contentFiles) {
    const id = file.slice(0, -".json".length);
    let data;
    try {
      data = JSON.parse(read(`content/articles/${file}`));
    } catch (error) {
      report(`content/articles/${file} is invalid JSON: ${error.message}`);
      continue;
    }
    if (!Array.isArray(data?.blocks) || data.blocks.length === 0) {
      report(`content/articles/${file} has no blocks`);
    } else {
      contentIds.add(id);
    }
    if (data?.faq !== undefined) {
      if (!Array.isArray(data.faq)) report(`content/articles/${file} has a malformed faq`);
      else faqIds.push(id);
    }
  }
  for (const id of ids) {
    if (!contentIds.has(id)) report(`Article ${id} has no content entry`);
  }
  for (const id of contentIds) {
    if (!ids.has(id)) report(`Article content ${id} has no index entry`);
  }

  // FAQ entries become FAQPage structured data, so an entry pointing at an
  // article that no longer exists would publish schema for a dead URL.
  for (const id of faqIds) {
    if (!ids.has(id)) report(`Article FAQ ${id} has no index entry`);
  }

  validateToolLinks(ids);

  return articles;
}

/**
 * The tool/article mapping and the tool guides are hand-maintained, and a stale
 * key in either one is invisible at runtime: a bad article id silently drops a
 * link, a bad tool id silently drops a whole page's copy. Both are checked
 * against the registries they point into.
 */
function validateToolLinks(articleIds) {
  const toolSource = read("lib/constants.ts");
  const toolIds = new Set(
    [...toolSource.matchAll(/^    id: (\d+),$/gm)].map((match) =>
      Number(match[1]),
    ),
  );

  if (toolIds.size === 0) {
    report("Could not read any tool ids from lib/constants.ts");
    return;
  }

  const relatedSource = read("lib/tools/related.ts");
  for (const [, rawId, rawList] of relatedSource.matchAll(
    /^    (\d+): (\[[^\]]*\]),$/gms,
  )) {
    const toolId = Number(rawId);
    if (!toolIds.has(toolId)) {
      report(`Tool link ${toolId} is not a tool in lib/constants.ts`);
    }
    for (const [, articleId] of rawList.matchAll(/"([^"]+)"/g)) {
      if (!articleIds.has(articleId)) {
        report(`Tool ${toolId} links to unknown article ${articleId}`);
      }
    }
  }

  const guideSource = read("lib/tools/content.ts");
  for (const [, rawId] of guideSource.matchAll(/^  (\d+): \{$/gm)) {
    if (!toolIds.has(Number(rawId))) {
      report(`Tool guide ${rawId} is not a tool in lib/constants.ts`);
    }
  }
}

function validateCanonicalConfiguration() {
  const seoSource = read("lib/seo.ts");
  const originMatch = seoSource.match(
    /CANONICAL_SITE_ORIGIN\s*=\s*"([^"]+)"/,
  );
  if (originMatch?.[1] !== expectedOrigin) {
    report(`CANONICAL_SITE_ORIGIN must be ${expectedOrigin}`);
  }

  for (const relativePath of ["app/sitemap.ts", "app/robots.ts"]) {
    const source = read(relativePath);
    const redirectingOrigin = `https://${rootDomain}`;
    if (source.includes(redirectingOrigin)) {
      report(`${relativePath} must not use redirecting origin ${redirectingOrigin}`);
    }
    if (!source.includes("CANONICAL_SITE_ORIGIN")) {
      report(`${relativePath} must derive URLs from CANONICAL_SITE_ORIGIN`);
    }
  }

  if (fs.existsSync(path.join(projectRoot, "public/robots.txt"))) {
    report("public/robots.txt duplicates app/robots.ts and must not exist");
  }
}

function scanForbiddenHostSpellings() {
  const allowedExtensions = new Set([
    ".cjs",
    ".html",
    ".js",
    ".json",
    ".jsx",
    ".md",
    ".mjs",
    ".toml",
    ".ts",
    ".tsx",
    ".txt",
    ".xml",
  ]);
  const ignoredDirectories = new Set([".git", ".next", "node_modules"]);

  function visit(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        visit(absolutePath);
        continue;
      }
      if (!allowedExtensions.has(path.extname(entry.name))) continue;

      const source = fs.readFileSync(absolutePath, "utf8").toLowerCase();
      if (
        source.includes(forbiddenAiOcrHost) ||
        source.includes(misspelledRootDomain)
      ) {
        report(
          `${path.relative(projectRoot, absolutePath)} contains a forbidden hostname spelling`,
        );
      }
    }
  }

  visit(projectRoot);
}

const projects = parseTools(report);
validateProjects(projects);
const articles = validateArticles();
validateCanonicalConfiguration();
scanForbiddenHostSpellings();

if (errors.length) {
  console.error("SEO validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `SEO validation passed: ${projects.length} projects and ${articles.length} articles have unique, valid canonical URLs.`,
  );
}
