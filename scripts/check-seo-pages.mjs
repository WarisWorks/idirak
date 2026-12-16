import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readProjectCatalogue } from "./lib/project-data.mjs";

// Inspect real server-rendered HTML, including Next.js metadata inheritance.
// Run against a development server, a production build, or an explicit origin.
const base = new URL(process.argv[2] ?? "http://localhost:3000");
const origin = "https://www.idirak.com";
const projects = readProjectCatalogue();
const categories = [...new Set(projects.map((project) => project.categoryKey))];
const health = JSON.parse(readFileSync(new URL("../public/project-health.json", import.meta.url), "utf8"));
const articleIndex = JSON.parse(readFileSync(new URL("../public/articles/index.json", import.meta.url), "utf8"));

function decode(value) {
  return value.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)=(?:"([^"]*)"|'([^']*)')/g)]
    .map((match) => [match[1].toLowerCase(), decode(match[2] ?? match[3])]));
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) => attributes(tag));
}

async function request(path, language) {
  const response = await fetch(new URL(path, base), {
    redirect: "error",
    signal: AbortSignal.timeout(60_000),
    headers: { "User-Agent": "Idirak-SEO-Check/1.0", ...(language ? { Cookie: `lang=${language}` } : {}) },
  });
  assert.equal(response.status, 200, `${path}: expected HTTP 200`);
  return response;
}

async function page(path, language) {
  const html = await (await request(path, language)).text();
  const canonical = tags(html, "link").filter((tag) => tag.rel === "canonical");
  assert.deepEqual(canonical.map((tag) => tag.href), [`${origin}${path}`], `${path}: canonical URL`);
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  assert.ok(title.trim(), `${path}: missing title`);
  // "Oyun Idirak | Idirak" is a tool name plus the brand; "… | Idirak | Idirak"
  // and "… - Idirak | Idirak" are the bug.
  assert.doesNotMatch(title, /(?:^|[|\-–—])\s*Idirak\s*\|\s*Idirak/, `${path}: repeated brand suffix`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${path}: expected one H1`);
  const meta = tags(html, "meta");
  const description = meta.find((tag) => tag.name === "description")?.content?.trim();
  assert.ok(description, `${path}: missing description`);
  // Search snippets stop at about 160 characters (lib/meta-text.ts).
  assert.ok(description.length <= 160, `${path}: description is ${description.length} characters`);
  assert.ok(!meta.some((tag) => /^(robots|googlebot)$/.test(tag.name ?? "") && /noindex/.test(tag.content ?? "")), `${path}: unexpectedly noindex`);
  const jsonLd = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter((match) => attributes(match[1]).type === "application/ld+json")
    .map((match) => JSON.parse(match[2]));
  const links = tags(html, "a").map((tag) => tag.href).filter(Boolean);
  return { html, meta, links, jsonLd };
}

// Tool pages have an English address (lib/i18n/routes.ts); a visitor who
// chose English is redirected there, so English requests go to it directly.
function inLanguage(path, language) {
  return language === "en" && /^\/tools\/\d+$/.test(path) ? `/en${path}` : path;
}

function checkToolLinks(result, expected, path) {
  const detailLinks = new Set(result.links.filter((href) => /^\/tools\/\d+$/.test(href)));
  assert.deepEqual([...detailLinks].sort(), expected.map((project) => `/tools/${project.id}`).sort(), `${path}: tool detail pages must be reachable through HTML links`);
  const list = result.jsonLd.find((node) => node["@type"] === "CollectionPage")?.mainEntity;
  assert.equal(list?.numberOfItems, expected.length, `${path}: structured list count`);
}

const robots = await (await request("/robots.txt")).text();
assert.doesNotMatch(robots, /Disallow:\s*\/_next\/?/i, "rendering assets must be crawlable");
assert.match(robots, /Disallow:\s*\/api\//i);
assert.ok(robots.includes(`${origin}/sitemap.xml`));

const sitemap = await (await request("/sitemap.xml")).text();
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => decode(match[1]));
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, "duplicate sitemap URLs");
assert.ok(sitemapUrls.every((url) => new URL(url).origin === origin), "sitemap must stay on the canonical host");
assert.ok(sitemapUrls.includes(`${origin}/tools`));

for (const locale of ["en", "ug"]) {
  const result = await page(`/${locale}`);
  const alternateLinks = tags(result.html, "link").filter((tag) => tag.rel === "alternate");
  for (const language of ["en", "ug", "x-default"]) {
    assert.ok(alternateLinks.some((tag) => tag.hreflang === language && tag.href === `${origin}/${language === "x-default" ? "ug" : language}`), `/${locale}: reciprocal language alternate ${language}`);
  }
  const faq = result.jsonLd.find((node) => node["@type"] === "FAQPage");
  assert.equal(faq?.inLanguage, locale);
  const visibleHtml = result.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const visibleText = decode(visibleHtml.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  assert.ok(faq.mainEntity.length > 0);
  for (const entry of faq.mainEntity) {
    assert.ok(visibleText.includes(entry.name), `/${locale}: FAQ question missing from page`);
    assert.ok(visibleText.includes(entry.acceptedAnswer.text), `/${locale}: FAQ answer missing from page`);
  }
}

// The Uyghur AI hub: two single-language pages that are translations of each
// other. Each must declare its own language even to a cookieless crawler.
const hubPaths = { en: "/uyghur-ai", ug: "/suniy-idrak" };
const learnPaths = { en: "/learn-uyghur", ug: "/uyghurche-oginish" };
for (const pair of [hubPaths, learnPaths])
for (const [language, path] of Object.entries(pair)) {
  const result = await page(path);
  const html = tags(result.html, "html")[0];
  assert.equal(html.lang, language, `${path}: <html lang>`);
  assert.equal(html.dir, language === "ug" ? "rtl" : "ltr", `${path}: <html dir>`);
  assert.ok(!result.meta.some((tag) => tag.name === "keywords"), `${path}: keyword meta tags are ignored or penalised`);
  assert.ok(result.meta.some((tag) => tag.property === "og:image"), `${path}: share image`);
  const alternateLinks = tags(result.html, "link").filter((tag) => tag.rel === "alternate");
  for (const [hreflang, target] of [["en", pair.en], ["ug", pair.ug], ["x-default", pair.ug]]) {
    assert.ok(alternateLinks.some((tag) => tag.hreflang === hreflang && tag.href === `${origin}${target}`), `${path}: language alternate ${hreflang}`);
  }
  const other = language === "en" ? pair.ug : pair.en;
  assert.ok(result.links.includes(other), `${path}: visible link to its translation`);
  const collection = result.jsonLd.find((node) => node["@type"] === "CollectionPage");
  assert.equal(collection?.inLanguage, language);
  const listed = collection.mainEntity.itemListElement.map((entry) => entry.url.replace(origin, ""));
  assert.ok(listed.length > 0 && listed.every((href) => result.links.includes(href)), `${path}: listed tools must be linked in HTML`);
  const faq = result.jsonLd.find((node) => node["@type"] === "FAQPage");
  assert.equal(faq?.inLanguage, language);
  const visibleText = decode(result.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  for (const entry of faq.mainEntity) {
    assert.ok(visibleText.includes(entry.name), `${path}: visible FAQ question`);
    assert.ok(visibleText.includes(entry.acceptedAnswer.text), `${path}: visible FAQ answer`);
  }
}
for (const locale of ["en", "ug"]) {
  const result = await page(`/${locale}`);
  assert.ok(!result.meta.some((tag) => tag.name === "keywords"), `/${locale}: no site-wide keyword meta tag`);
  assert.ok(result.links.includes(locale === "en" ? hubPaths.en : hubPaths.ug), `/${locale}: links to the Uyghur AI hub`);
  assert.ok(result.links.includes(locale === "en" ? learnPaths.en : learnPaths.ug), `/${locale}: links to the learning hub`);
}

// Catch nested metadata replacement and the standalone English article's language.
for (const path of ["/what-is-idirak", "/workspace", "/privacy", "/privacy/namaztime", "/privacy/aether-newtab"]) {
  for (const language of [undefined, "uy", "en"]) {
    const result = await page(path, language);
    const field = (key) => result.meta.find(tag => tag.property === key || tag.name === key)?.content;
    assert.equal(field("og:image"), `${origin}/og-image.png`, `${path}: raster Open Graph image`);
    assert.equal(field("twitter:image"), field("og:image"), `${path}: Twitter image`);
    assert.equal(field("twitter:title"), field("og:title"), `${path}: page-specific share title`);
    assert.equal(field("twitter:description"), field("og:description"), `${path}: page-specific share description`);
    assert.ok(!tags(result.html, "link").some(tag => tag.hreflang), `${path}: no invented translation URLs`);
    if (path === "/what-is-idirak") {
      assert.equal(tags(result.html, "html")[0].lang, "en", `${path}: English article language`);
      assert.equal(tags(result.html, "html")[0].dir, "ltr", `${path}: English article direction`);
    }
  }
}
for (const [language, paths, prefix] of [["uy", ["/uyghurche-oginish", "/tools/31"], "/ug"], ["en", ["/learn-uyghur", "/tools/31"], ""]]) {
  for (const path of paths) {
    const result = await page(inLanguage(path, language), language);
    for (const route of [prefix || "/", `${prefix}/alphabet`, `${prefix}/phrases`]) {
      assert.ok(result.links.includes(`https://ogen.idirak.com${route}`), `${path}: Ogen learning link ${route}`);
    }
  }
}
for (const language of ["uy", "en"]) {
  assert.ok((await page(inLanguage("/tools/100", language), language)).links.includes("https://lughet.idirak.com/browse"), "dictionary guide: visible browse link");
}
for (const [language, hub, destination] of [["uy", "/uyghurche-oginish", "https://oyun.idirak.com/ug/"], ["en", "/learn-uyghur", projects.find(project => project.id === 63).url]]) {
  for (const path of [hub, inLanguage("/tools/63", language)]) {
    const result = await page(path, language);
    const oyunLinks = new Set(result.links.filter(href => href.startsWith("https://oyun.idirak.com")));
    assert.deepEqual([...oyunLinks], [destination], `${path}: Oyun follows the visitor's language`);
  }
}
for (const path of ["/seo-missing-20261010", "/tools/999999", "/articles/seo-missing-20261010"]) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 404, `${path}: real HTTP 404`);
}
for (const [path, target] of [["/en/articles", "/articles"], ["/ug/articles", "/articles"], ["/en/articles/uyghur-ai-glossary", "/articles/uyghur-ai-glossary"], ["/ug/articles/uyghur-ai-glossary.html", "/articles/uyghur-ai-glossary"], ["/ug/tools/31", "/tools/31"], ["/en/tools/category/games", "/tools/category/games"], ["/what-is-idirak.html", "/what-is-idirak"], ["/tools/learn-uyghur", "/tools/31"]]) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 308, `${path}: permanent legacy redirect`);
  assert.equal(new URL(response.headers.get("location"), base).pathname, target, `${path}: preserved redirect destination`);
}

// Pages with an English address: /en/… answers in English, the plain path in
// Uyghur, each canonical for itself and naming the other through hreflang.
for (const path of ["/tools/31", "/tools/63", "/about", "/platform", "/projects"]) {
  for (const [address, language] of [[path, "ug"], [`/en${path}`, "en"]]) {
    const result = await page(address);
    const html = tags(result.html, "html")[0];
    assert.equal(html.lang, language, `${address}: <html lang>`);
    assert.equal(html.dir, language === "ug" ? "rtl" : "ltr", `${address}: <html dir>`);
    const alternateLinks = tags(result.html, "link").filter((tag) => tag.rel === "alternate" && tag.hreflang);
    for (const [hreflang, target] of [["ug", path], ["en", `/en${path}`], ["x-default", path]]) {
      assert.ok(alternateLinks.some((tag) => tag.hreflang === hreflang && tag.href === `${origin}${target}`), `${address}: language alternate ${hreflang}`);
    }
    assert.ok(sitemapUrls.includes(`${origin}${address}`), `${address}: listed in the sitemap`);
  }
  // A visitor who chose English is sent to the English address; one who
  // chose Uyghur, or a crawler with no cookie, stays on the plain path.
  const english = await fetch(new URL(path, base), { redirect: "manual", headers: { Cookie: "lang=en" } });
  assert.equal(english.status, 307, `${path}: English visitors are redirected`);
  assert.equal(new URL(english.headers.get("location"), base).pathname, `/en${path}`, `${path}: to the English address`);
  await page(path, "uy");
}
// The production hostname permanently redirects the root. Local Next uses 307.
const root = await fetch(new URL("/", base), { redirect: "manual" });
assert.equal(root.status, base.hostname === "www.idirak.com" ? 308 : 307);
assert.equal(new URL(root.headers.get("location"), base).pathname, "/ug");
for (const path of ["/ug", "/en"]) {
  const { links } = await page(path);
  for (const host of ["kitabhumar", "putuk"]) {
    assert.ok(links.includes(`https://${host}.idirak.com/`), `${path} links directly to ${host}`);
  }
}
assert.ok(!sitemapUrls.includes(`${origin}/tools/18`), "retired directory entry is absent");
// The English homepage links straight to English tool pages.
assert.ok((await page("/en")).links.some((href) => /^\/en\/tools\/\d+$/.test(href)), "/en: links to English tool pages");

const index = await page("/tools");
checkToolLinks(index, projects, "/tools");
assert.ok(index.meta.some((tag) => tag.property === "og:image" && tag.content.endsWith(".png")), "tools index needs a raster share image");
await page("/tools/category");
for (const category of categories) {
  const path = `/tools/category/${category}`;
  const result = await page(path);
  checkToolLinks(result, projects.filter((project) => project.categoryKey === category), path);
}

for (const id of [7, 79, 94, 95, 96, 97]) {
  const project = projects.find((entry) => entry.id === id);
  const path = `/tools/${id}`;
  const result = await page(path);
  const app = result.jsonLd.find((node) => node["@type"] === "SoftwareApplication");
  assert.equal(app?.url, project.url);
  assert.equal(app?.mainEntityOfPage?.["@id"], `${origin}${path}`);
  const expectedBreadcrumbs = [`${origin}/ug`, `${origin}/tools`, `${origin}/tools/category/${project.categoryKey}`, `${origin}${path}`];
  const breadcrumb = result.jsonLd.find((node) => node["@type"] === "BreadcrumbList");
  assert.deepEqual(breadcrumb?.itemListElement.map((entry) => entry.item), expectedBreadcrumbs);
  assert.ok(result.links.includes("/tools"));
  assert.ok(result.links.includes(`/tools/category/${project.categoryKey}`));
  const shot = health.projects[project.slug]?.shot;
  if (shot) {
    assert.equal(app.screenshot, `${origin}${shot}`);
    assert.ok(tags(result.html, "img").some((image) => image.src === shot && image.alt), `${path}: schema screenshot must also be visible`);
    const image = await request(shot);
    assert.match(image.headers.get("content-type"), /^image\//);
  }
}

// Every tool with a bilingual guide: the featured directory tools and the games.
const bilingualGuideIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 46, 48, 49, 50, 51, 52, 53, 58, 59, 61, 62, 63, 64, 65, 66, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 94, 95, 96, 97, 98, 99, 100, 102];
for (const id of bilingualGuideIds) {
  for (const language of ["uy", "en"]) {
    const result = await page(inLanguage(`/tools/${id}`, language), language);
    const faqs = result.jsonLd.filter((node) => node["@type"] === "FAQPage");
    assert.equal(faqs.length, 1, `tool ${id}: exactly one FAQ schema`);
    assert.equal(faqs[0].inLanguage, language === "uy" ? "ug" : "en");
    const visibleText = decode(result.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
    for (const entry of faqs[0].mainEntity) {
      assert.ok(visibleText.includes(entry.name), `tool ${id} ${language}: visible FAQ question`);
      assert.ok(visibleText.includes(entry.acceptedAnswer.text), `tool ${id} ${language}: visible FAQ answer`);
    }
    assert.match(result.html, /<ol\b/, `tool ${id}: numbered starting instructions`);
  }
}

await page("/articles");
for (const article of articleIndex) await page(`/articles/${article.id}`);
console.log(`SEO pages passed: bilingual homepages, the bilingual Uyghur AI hub, ${projects.length} crawlable tool links, ${categories.length} category pages, six tool pages, ${bilingualGuideIds.length} bilingual tool guides, ${articleIndex.length} articles, robots, and sitemap (${sitemapUrls.length} URLs).`);
