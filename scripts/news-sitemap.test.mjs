import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const articleIndex = require("../public/articles/index.json");

async function loadNewsSitemapModule() {
  const dir = mkdtempSync(join(tmpdir(), "idirak-news-sitemap-"));
  writeFileSync(
    join(dir, "seo.mjs"),
    `export const CANONICAL_SITE_ORIGIN = "https://www.idirak.com";\nexport const SITE_NAME = "Idirak";\n`,
  );
  writeFileSync(
    join(dir, "articles.mjs"),
    `export default ${JSON.stringify(articleIndex)};\n`,
  );

  for (const name of ["news-meta", "news"]) {
    const source = readFileSync(new URL(`../lib/${name}.ts`, import.meta.url), "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.ES2022,
        target: ts.ScriptTarget.ES2022,
      },
    });
    writeFileSync(
      join(dir, `${name}.mjs`),
      outputText.replace(/from "\.\/news-meta"/g, 'from "./news-meta.mjs"'),
    );
  }

  const source = readFileSync(new URL("../lib/news-sitemap.ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  });
  writeFileSync(
    join(dir, "news-sitemap.mjs"),
    outputText
      .replace(/from "@\/lib\/seo"/g, 'from "./seo.mjs"')
      .replace(/from "@\/lib\/news"/g, 'from "./news.mjs"')
      .replace(/from "@\/public\/articles\/index\.json"/g, 'from "./articles.mjs"'),
  );
  return import(pathToFileURL(join(dir, "news-sitemap.mjs")).href);
}

const mod = await loadNewsSitemapModule();

test("tokyoCutoffDate is two calendar days before Tokyo today", () => {
  const now = new Date("2026-10-27T15:00:00+09:00");
  assert.equal(mod.tokyoDateString(now), "2026-10-27");
  assert.equal(mod.tokyoCutoffDate(2, now), "2026-10-25");
});

test("news sitemap includes Terra news and recent articles for Oct 27", () => {
  const now = new Date("2026-10-27T23:00:00+09:00");
  const entries = mod.collectNewsSitemapEntries(now);
  const locs = entries.map((entry) => entry.loc);
  assert.ok(
    locs.includes(
      "https://www.idirak.com/news/2026-10-27-openai-gpt-6-1-terra",
    ),
    "Terra news URL",
  );
  assert.ok(
    locs.some((loc) => loc.includes("/articles/jensen-huang-nvidia")),
    "recent Jensen article",
  );
  assert.ok(
    locs.every((loc) => !loc.includes("2026-10-22-php")),
    "old news excluded",
  );
});

test("buildNewsSitemapXml emits news: tags and escapes titles", () => {
  const xml = mod.buildNewsSitemapXml([
    {
      loc: "https://www.idirak.com/news/example",
      title: 'Terra & "GPT" <test>',
      publicationDate: "2026-10-27",
    },
  ]);
  assert.match(xml, /xmlns:news="http:\/\/www\.google\.com\/schemas\/sitemap-news\/0\.9"/);
  assert.match(xml, /<news:name>Idirak<\/news:name>/);
  assert.match(xml, /<news:language>ug<\/news:language>/);
  assert.match(xml, /<news:publication_date>2026-10-27<\/news:publication_date>/);
  assert.match(xml, /Terra &amp; &quot;GPT&quot; &lt;test&gt;/);
});

test("robots.ts lists both sitemaps", () => {
  const source = readFileSync(new URL("../app/robots.ts", import.meta.url), "utf8");
  assert.match(source, /sitemap\.xml/);
  assert.match(source, /news-sitemap\.xml/);
});
