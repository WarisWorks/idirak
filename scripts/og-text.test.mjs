import test from "node:test";
import assert from "node:assert/strict";

import {
  containsArabicScript,
  orderForSatori,
  uyghurNameFontSize,
} from "../lib/og-text.ts";

test("a single Uyghur word is unchanged", () => {
  assert.equal(orderForSatori("خەرىتە"), "خەرىتە");
});

test("a multi-word Uyghur name has its words reversed for Satori", () => {
  assert.equal(
    orderForSatori("ئۇيغۇر سۈنئىي ئەقىل بېتى"),
    "بېتى ئەقىل سۈنئىي ئۇيغۇر",
  );
});

test("a Latin-only name is never reversed", () => {
  assert.equal(orderForSatori("Power QR"), "Power QR");
  assert.equal(orderForSatori("AI Model"), "AI Model");
});

test("a mixed name is reversed, matching how bidi places the runs", () => {
  assert.equal(orderForSatori("ئوغۇز AI"), "AI ئوغۇز");
});

test("reversing twice returns the original, so the transform is total", () => {
  const name = "ئۇيغۇرچە ئىسىملار لۇغىتى";
  assert.equal(orderForSatori(orderForSatori(name)), name);
});

test("surrounding whitespace is trimmed rather than becoming a word", () => {
  assert.equal(orderForSatori("  خەرىتە  "), "خەرىتە");
});

test("Arabic script is detected, Latin is not", () => {
  assert.equal(containsArabicScript("ئىدراك"), true);
  assert.equal(containsArabicScript("Idirak"), false);
  assert.equal(containsArabicScript("ئوغۇز AI"), true);
});

test("the name font size shrinks so the longest names never wrap", () => {
  assert.equal(uyghurNameFontSize("خەرىتە"), 92);
  assert.equal(uyghurNameFontSize("سۈنئىي ئەقىل مودېلى"), 78);
  // The two longest names in the registry, both 24 characters.
  assert.equal(uyghurNameFontSize("ئۇيغۇر سۈنئىي ئەقىل بېتى"), 72);
  assert.equal(uyghurNameFontSize("ئۇيغۇرچە ئىسىملار لۇغىتى"), 72);
});

test("every size is one a 1056px column was verified to hold", () => {
  const allowed = new Set([92, 84, 78, 72]);
  for (const name of ["ا", "ا".repeat(12), "ا".repeat(18), "ا".repeat(40)]) {
    assert.ok(allowed.has(uyghurNameFontSize(name)), `unexpected size for ${name.length}`);
  }
});

// Data-driven guard over the real registry: a future project whose name is
// longer than anything the layout was verified against should fail here rather
// than silently wrap in a social preview nobody looks at.
const { readProjectCatalogue } = await import("./lib/project-data.mjs");
const catalogue = readProjectCatalogue();

test("every project has a Uyghur name the card can render", () => {
  const missing = catalogue.filter((p) => !p.uyghurName.trim());
  assert.deepEqual(missing.map((p) => p.slug), [], "these have no Uyghur name");
});

test("no project name exceeds the length the 72px layout was checked at", () => {
  const LONGEST_VERIFIED = 24;
  const tooLong = catalogue.filter((p) => p.uyghurName.trim().length > LONGEST_VERIFIED);
  assert.deepEqual(
    tooLong.map((p) => `${p.slug} (${p.uyghurName.trim().length})`),
    [],
    "re-check the OG card layout and uyghurNameFontSize for these",
  );
});

test("reversal is reversible for every real project name", () => {
  for (const project of catalogue) {
    const name = project.uyghurName.trim();
    assert.equal(orderForSatori(orderForSatori(name)), name, project.slug);
  }
});
