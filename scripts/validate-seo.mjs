import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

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

function propertyName(property) {
  if (
    ts.isIdentifier(property.name) ||
    ts.isStringLiteral(property.name) ||
    ts.isNumericLiteral(property.name)
  ) {
    return property.name.text;
  }
  return undefined;
}

function objectProperty(object, name) {
  return object.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) && propertyName(property) === name,
  );
}

function literalValue(node) {
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
  return undefined;
}

function parseTools() {
  const source = ts.createSourceFile(
    "lib/constants.ts",
    read("lib/constants.ts"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  let toolsArray;
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === "tools" &&
        declaration.initializer &&
        ts.isArrayLiteralExpression(declaration.initializer)
      ) {
        toolsArray = declaration.initializer;
      }
    }
  }

  if (!toolsArray) {
    report("lib/constants.ts must export tools as an array literal");
    return [];
  }

  return toolsArray.elements.flatMap((element, index) => {
    if (!ts.isObjectLiteralExpression(element)) {
      report(`Tool entry ${index} must be an object literal`);
      return [];
    }

    const idProperty = objectProperty(element, "id");
    const urlProperty = objectProperty(element, "url");
    const nameProperty = objectProperty(element, "name");
    const idText = idProperty && literalValue(idProperty.initializer);
    const rawUrl = urlProperty && literalValue(urlProperty.initializer);
    let englishName;

    if (
      nameProperty &&
      ts.isObjectLiteralExpression(nameProperty.initializer)
    ) {
      const englishNameProperty = objectProperty(nameProperty.initializer, "en");
      englishName =
        englishNameProperty && literalValue(englishNameProperty.initializer);
    }

    if (!idText || !rawUrl || !englishName) {
      report(`Tool entry ${index} must have literal id, name.en, and url fields`);
      return [];
    }

    return [{ id: Number(idText), englishName, rawUrl }];
  });
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function projectSlug(project, url) {
  const suffix = `.${rootDomain}`;
  return url.hostname.endsWith(suffix)
    ? url.hostname.slice(0, -suffix.length)
    : slugify(project.englishName) || `project-${project.id}`;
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

    const { id, date, title, description } = article;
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
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(date) ||
      Number.isNaN(Date.parse(`${date}-01T00:00:00.000Z`))
    ) {
      report(`Article ${id} has an invalid YYYY-MM date: ${String(date)}`);
    }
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
  }

  const contentSource = read("lib/articles/content.ts");
  const contentIds = new Set(
    [...contentSource.matchAll(/^  "([^"]+)": \[$/gm)].map((match) => match[1]),
  );
  for (const id of ids) {
    if (!contentIds.has(id)) report(`Article ${id} has no content entry`);
  }
  for (const id of contentIds) {
    if (!ids.has(id)) report(`Article content ${id} has no index entry`);
  }

  return articles;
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

const projects = parseTools();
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
