import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { readProjectCatalogue } from "./lib/project-data.mjs";
import {
  fingerprintCardDesign,
  readRecordedDesignVersion,
} from "./lib/og-card-fingerprint.mjs";

const { orderForSatori, uyghurNameFontSize } = await loadTypeScript(
  new URL("../lib/og-text.ts", import.meta.url),
);
const { OG_CARD_DESIGN_VERSION, ogCardVersion } = await loadTypeScript(
  new URL("../lib/og-card-version.ts", import.meta.url),
);

/**
 * Category cards are derived from the same registry as the project cards, so
 * these guard the data the card depends on rather than the JSX: every category
 * must have both labels, and no label may be long enough to wrap — the
 * bidi compensation in og-text only reads correctly on a single line.
 */

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function readSource(relativePath) {
  return readFileSync(path.join(repoRoot, relativePath), "utf8");
}

const catalogue = readProjectCatalogue();

/** Categories exactly as lib/categories.ts derives them, keyed by slug. */
const categories = (() => {
  const groups = new Map();
  for (const project of catalogue) {
    if (!groups.has(project.categoryKey)) {
      groups.set(project.categoryKey, {
        labels: new Set(),
        uyghurLabels: new Set(),
        count: 0,
      });
    }
    const group = groups.get(project.categoryKey);
    group.labels.add(project.categoryLabel);
    group.uyghurLabels.add(project.categoryLabelUy);
    group.count += 1;
  }
  return groups;
})();

test("every category is a valid URL slug, so its image route resolves", () => {
  for (const slug of categories.keys()) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `bad slug: ${slug}`);
  }
});

test("no category uses the reserved word that would collide with the index", () => {
  assert.ok(!categories.has("category"));
});

test("every category has at least one project, so no card reads zero tools", () => {
  for (const [slug, group] of categories) {
    assert.ok(group.count >= 1, `${slug} has no projects`);
  }
});

test("every category has an English label for the card", () => {
  for (const [slug, group] of categories) {
    for (const label of group.labels) {
      assert.ok(label && label.trim(), `${slug} has an empty label`);
    }
  }
});

test("every category groups several tools", () => {
  // The 2026-11-21 regrouping folded the one- and two-tool categories into
  // broader ones, so a category page always has a real list to show. The card
  // still words a count of one as "tool" should a category ever shrink to one.
  const counts = [...categories.values()].map((group) => group.count);
  assert.ok(counts.every((count) => count >= 3), `small category: ${counts.join(", ")}`);
});

test("every category has a Uyghur label, which is what the card renders", () => {
  for (const [slug, group] of categories) {
    for (const label of group.uyghurLabels) {
      assert.ok(label && label.trim(), `${slug} has no Uyghur label`);
    }
  }
});

test("no Uyghur category label is long enough to wrap on the card", () => {
  // Measures label.uy, not label.en: the card renders the Uyghur label, so a
  // category with a short English name and a long Uyghur one would otherwise
  // slip through and wrap, which invalidates the Satori word-order fix.
  const LONGEST_VERIFIED = 24;
  const uyghurLabels = new Set(catalogue.map((p) => p.categoryLabelUy));

  const tooLong = [...uyghurLabels].filter(
    (label) => label.trim().length > LONGEST_VERIFIED,
  );
  assert.deepEqual(tooLong, [], "re-check the category card layout for these");
});

test("Uyghur category labels survive the Satori ordering round trip", () => {
  for (const label of new Set(catalogue.map((p) => p.categoryLabelUy))) {
    assert.ok(uyghurNameFontSize(label) > 0, `no size for ${label}`);
    assert.equal(typeof orderForSatori(label), "string");
  }
});

test("the guard measures Uyghur, proven by a label that differs by script", () => {
  // `ai` carries a short English label and a longer Uyghur one; if the guard
  // were reading English it could never see the difference.
  const ai = categories.get("ai");
  const english = [...ai.labels][0];
  const uyghur = [...ai.uyghurLabels].find((l) => l.length > english.length);
  assert.ok(uyghur, "expected an ai Uyghur label longer than its English one");
  assert.ok(uyghur.length > english.length);
});

test("the registry yields the ten categories of the 2026-11-21 regrouping", () => {
  assert.deepEqual(
    [...categories.keys()].sort(),
    ["ai", "culture", "design", "education", "faith", "games", "language", "lifestyle", "productivity", "tools"],
  );
});

test("no two categories would produce the same card description", () => {
  // The alt text is built from the Uyghur label, the English label and the
  // count, so those three together have to tell the categories apart. If two
  // categories ever matched on all three, every alt derived from them would
  // read the same and the description would stop describing anything.
  const seen = new Map();

  for (const [slug, group] of categories) {
    const signature = JSON.stringify([
      [...group.uyghurLabels].sort(),
      [...group.labels].sort(),
      group.count,
    ]);
    assert.ok(
      !seen.has(signature),
      `${slug} and ${seen.get(signature)} would share one description`,
    );
    seen.set(signature, slug);
  }
});

test("the category card is described per category, not by one shared string", () => {
  // A static `alt` export on the image route can only carry one string for all
  // 22 cards, which is the regression this guards. The page names the image
  // itself so the alt can come from the category record.
  const image = readSource("app/[locale]/tools/category/[slug]/opengraph-image.tsx");
  assert.doesNotMatch(
    image,
    /^export const alt\b/m,
    "a static alt export would describe every category identically",
  );

  const page = readSource("app/[locale]/tools/category/[slug]/page.tsx");
  assert.match(
    page,
    /alt: describeCategoryCard\(category\)/,
    "the page must derive its image alt text from the category",
  );
  assert.match(
    page,
    /url: `\$\{url\}\/opengraph-image\?\$\{version\}`/,
    "the named image must point at the route opengraph-image.tsx serves",
  );
});

test("the recorded design version matches the files that draw the card", () => {
  const actual = fingerprintCardDesign();
  assert.equal(
    OG_CARD_DESIGN_VERSION,
    actual,
    `the card design changed. Set OG_CARD_DESIGN_VERSION in lib/og-card-version.ts to "${actual}" so shared links pick up the new picture.`,
  );
});

test("the build guard reads the same version the app compiles in", () => {
  // The guard runs on Node 20, which cannot import the TypeScript module, so
  // it reads the constant out of the source. This is what keeps that shortcut
  // honest: the value it extracts must be the value the app actually uses.
  assert.equal(readRecordedDesignVersion(), OG_CARD_DESIGN_VERSION);
});

test("the design guard runs on the way to production, not only in tests", () => {
  // Nothing runs this suite before a deploy, so the assertion above would
  // never fire on a redesign shipped straight to Netlify. prebuild is the hook
  // the deploy does go through.
  const manifest = JSON.parse(readSource("package.json"));
  assert.ok(
    manifest.scripts["check:og-version"],
    "expected a check:og-version script",
  );
  assert.match(
    manifest.scripts.prebuild,
    /check:og-version/,
    "prebuild must run the card version guard",
  );
});

test("the count wording reaches the version as rendered text", () => {
  // The card draws categoryToolCount(category), so rewording it changes the
  // picture while every raw count stays put. Passing the number alone would
  // leave those URLs frozen.
  const page = readSource("app/[locale]/tools/category/[slug]/page.tsx");
  assert.match(
    page,
    /categoryToolCount\(category\),/,
    "the version inputs must include the rendered count phrase",
  );
  assert.notEqual(
    ogCardVersion(["ئويۇن", "Games", "10 tools"]),
    ogCardVersion(["ئويۇن", "Games", "10 apps"]),
    "a reworded count must move the version",
  );
});

test("a card version is stable for unchanged inputs", () => {
  // Social crawlers key on the URL, so a version that moved on its own would
  // invalidate every shared link on an ordinary rebuild.
  const inputs = ["ئويۇن", "Games", "10 tools"];
  assert.equal(ogCardVersion(inputs), ogCardVersion([...inputs]));
  assert.match(ogCardVersion(inputs), /^[0-9a-f]{16}$/);
});

test("a card version moves when the card would look different", () => {
  const base = ["ئويۇن", "Games", "10 tools"];
  const cases = [
    ["ئويۇنلار", "Games", "10 tools"],
    ["ئويۇن", "Play", "10 tools"],
    ["ئويۇن", "Games", "11 tools"],
  ];
  for (const changed of cases) {
    assert.notEqual(
      ogCardVersion(base),
      ogCardVersion(changed),
      `${changed.join("/")} should not reuse the base version`,
    );
  }
});

test("no two categories share a card version", () => {
  const versions = new Map();
  for (const [slug, group] of categories) {
    const version = ogCardVersion([
      [...group.uyghurLabels].sort().join(" "),
      [...group.labels].sort().join(" "),
      `${group.count} ${group.count === 1 ? "tool" : "tools"}`,
    ]);
    assert.ok(
      !versions.has(version),
      `${slug} and ${versions.get(version)} would share one image URL`,
    );
    versions.set(version, slug);
  }
  assert.equal(versions.size, categories.size);
});
