import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readProjectCatalogue } from "./lib/project-data.mjs";

/**
 * `/tools` is the one page that lists the whole catalogue without a pager, so
 * a reader or crawler that never runs the homepage's client-side paging still
 * reaches every tool. These checks guard the two ways that quietly breaks: the
 * page drifting into a hand-written list, and the route losing the links that
 * make it reachable.
 */

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function readSource(relativePath) {
  return readFileSync(path.join(repoRoot, relativePath), "utf8");
}

const page = readSource("app/[locale]/tools/page.tsx");

test("the tools index is a server component so its metadata is emitted", () => {
  assert.doesNotMatch(page, /^"use client"/m);
  assert.match(page, /export const metadata: Metadata/);
  assert.match(page, /alternates: \{ canonical: PAGE_URL \}/);
});

test("the hero constellation is decorative, not announced", () => {
  // Its labels and the count it shows are already text elsewhere on the page,
  // so a screen reader repeating the orbit would only add noise.
  assert.match(page, /aria-hidden="true" className="relative hidden lg:block"/);
  assert.match(page, /styles\.constellation/);
});

test("the hero costs no JavaScript", () => {
  // The whole figure is CSS in toolsHero.module.css. Anything reaching for a
  // hook or an effect here would turn the page into a client component and
  // drop its metadata.
  for (const clientOnly of ["useState", "useEffect", "useRef", "requestAnimationFrame"]) {
    assert.doesNotMatch(page, new RegExp(clientOnly), `${clientOnly} would force a client component`);
  }
});

test("the tools index lists every category from the registry", () => {
  assert.match(page, /categoryRegistry\.map\(\(category\) => \(/);
  assert.match(page, /<CategoryProjectGrid slug=\{category\.slug\}/);
  // A hand-written category list would go stale the moment a tool is added.
  assert.doesNotMatch(page, /slug="[a-z]+"/);
});

test("the tools index does not paginate", () => {
  for (const pager of ["getPageCount", "clampPage", "buildPageItems", "v2-pager"]) {
    assert.doesNotMatch(page, new RegExp(pager), `${pager} belongs to the paged homepage directory`);
  }
});

test("every jump-nav chip points at a section that exists on the page", () => {
  // Both are rendered from the same `category.slug`, which is what keeps the
  // 22 anchors and the 22 section ids in step. `page-anchors.test.mjs` can only
  // scan literal anchors, so this pairing is checked here instead.
  assert.match(page, /href=\{`#\$\{category\.slug\}`\}/);
  assert.match(page, /id=\{category\.slug\}/);
  assert.match(page, /aria-labelledby=\{`\$\{category\.slug\}-heading`\}/);
  assert.match(page, /id=\{`\$\{category\.slug\}-heading`\}/);
});

test("the catalogue counts on the page are derived, not typed in", () => {
  const projects = readProjectCatalogue();

  assert.match(page, /const TOOL_COUNT = projectRegistry\.length/);
  assert.match(page, /const CATEGORY_COUNT = categoryRegistry\.length/);
  // Percentages such as the "100% free to use" label are independent of the tool count.
  assert.doesNotMatch(
    page,
    new RegExp(`\\b${projects.length}\\b(?!%)`),
    "the tool count must come from the registry, not a literal",
  );
});

test("the tools index is reachable from the rest of the site", () => {
  assert.match(readSource("components/layout/Footer.tsx"), /href: "\/tools"/);
  assert.match(readSource("app/sitemap.ts"), /siteUrl\(TOOLS_INDEX_PATH\)/);
  assert.match(
    readSource("components/sections/Projects.tsx"),
    /href=\{TOOLS_INDEX_PATH\}/,
  );
  assert.match(
    readSource("app/[locale]/tools/category/page.tsx"),
    /href=\{TOOLS_INDEX_PATH\}/,
  );
});

test("the shared path constant keeps the category route under /tools", () => {
  const categories = readSource("lib/categories.ts");

  assert.match(categories, /export const TOOLS_INDEX_PATH = "\/tools";/);
  assert.match(
    categories,
    /export const CATEGORY_BASE_PATH = `\$\{TOOLS_INDEX_PATH\}\/category`;/,
  );
});
