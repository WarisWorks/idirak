import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Fingerprint of the files that decide how a category social card is drawn.
 *
 * The card's URL carries a version so crawlers pick up a changed picture, and
 * the part of that version covering the design has to be written down: the
 * sources are not on disk at runtime, because `output: standalone` ships the
 * build rather than the tree. This module computes what the recorded value
 * should be, and reads back what it actually is.
 *
 * Plain `.mjs` with no TypeScript import on purpose. The build runs on Node 20
 * (`.nvmrc`, `netlify.toml`), which has no type stripping, so the guard that
 * runs at build time cannot import `lib/og-card-version.ts` the way the tests
 * do. It reads the constant out of the source instead; a test then imports the
 * real export and checks the two agree, so the shortcut cannot drift.
 */

export const repoRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

/**
 * What the card is made of: the component, the shared palette, the text
 * ordering rules, and the font it is drawn in.
 *
 * `lib/categories.ts` is deliberately absent even though the card calls into
 * it. That file changes whenever the project registry does, which would churn
 * the design version for reasons that never touch a pixel. The one thing the
 * card takes from it — the tool-count wording — is fed into the version as
 * rendered text instead, so a reworded count still moves the URL.
 */
export const CARD_DESIGN_SOURCES = [
  "app/[locale]/tools/category/[slug]/opengraph-image.tsx",
  "lib/og-theme.ts",
  "lib/og-text.ts",
  "public/fonts/noto-naskh-arabic-card-400.ttf",
];

export const DESIGN_VERSION_SOURCE = "lib/og-card-version.ts";

/** The version those files add up to, in the form the constant records. */
export function fingerprintCardDesign() {
  const hash = createHash("sha256");

  for (const file of CARD_DESIGN_SOURCES) {
    hash.update(file);
    hash.update(readFileSync(path.join(repoRoot, file)));
  }

  return hash.digest("hex").slice(0, 16);
}

/** The version currently recorded in `lib/og-card-version.ts`. */
export function readRecordedDesignVersion() {
  const source = readFileSync(path.join(repoRoot, DESIGN_VERSION_SOURCE), "utf8");
  const match = source.match(
    /OG_CARD_DESIGN_VERSION\s*=\s*"([0-9a-f]{16})"/,
  );

  if (!match) {
    throw new Error(
      `Could not read OG_CARD_DESIGN_VERSION from ${DESIGN_VERSION_SOURCE}`,
    );
  }

  return match[1];
}
