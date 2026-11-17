import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function readSource(relativePath) {
  return readFileSync(path.join(repoRoot, relativePath), "utf8");
}

test("the About support CTA uses the shared Ko-fi destination", () => {
  const about = readSource("components/about/AboutPageView.tsx");

  assert.match(about, /href=\{SOCIAL_PROFILES\.koFi\}/);
  assert.doesNotMatch(about, /https:\/\/ko-fi\.com/);
});

test("no page mounts a floating Ko-fi widget", () => {
  // The floating button covered the main call to action on phones; support
  // links live in the footer and on the About page instead.
  const about = readSource("components/about/AboutPageView.tsx");
  const layout = readSource("app/[locale]/layout.tsx");

  assert.doesNotMatch(about, /BmcWidget|kofiWidgetOverlay|overlay-widget\.js/);
  assert.doesNotMatch(layout, /BmcWidget|kofiWidgetOverlay|overlay-widget\.js/);
});

test("the ecosystem cards are derived from the project registry", () => {
  const about = readSource("components/about/AboutPageView.tsx");

  assert.match(about, /projectRegistry\.find/);
  assert.match(about, /project\.name\[language\]/);
  assert.match(about, /project\.description\[language\]/);
  assert.match(about, /project\.canonicalUrl/);
});

test("the About route is discoverable from the footer and sitemap", () => {
  assert.match(readSource("components/layout/Footer.tsx"), /href: "\/about"/);
  // Listed on its own or, now that it has an English address, as a language pair.
  assert.match(readSource("app/sitemap.ts"), /(?:siteUrl|languagePair)\("\/about"/);
});
