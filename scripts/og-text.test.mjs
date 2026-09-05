import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const {
  baseDirection,
  containsArabicScript,
  orderForSatori,
  uyghurNameFontSize,
} = await loadTypeScript(new URL("../lib/og-text.ts", import.meta.url));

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

test("reversing twice returns the original for an RTL-based name", () => {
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

test("reversal is reversible for every RTL-based project name", () => {
  // Not a universal property: reversing a mixed name can move a Latin word to
  // the front and flip the base direction, which is correct rather than a bug.
  for (const project of catalogue) {
    const name = project.uyghurName.trim();
    if (baseDirection(name) !== "rtl") continue;
    const once = orderForSatori(name);
    if (baseDirection(once) !== "rtl") continue;
    assert.equal(orderForSatori(once), name, project.slug);
  }
});

// Regression cover for the two mixed-script names checked by eye against a
// browser. Both were wrong under the earlier rule, which reversed any string
// containing Arabic regardless of where the run started.

test("id 68 keeps OCR on the left, because the name opens with Latin", () => {
  const name = "OCR - تېكىست ئاجرىتىش";
  assert.equal(baseDirection(name), "ltr");
  assert.equal(
    orderForSatori(name),
    name,
    "an LTR-based name must not be reversed",
  );
});

test("id 25 keeps the Uyghur phrase on the right, with Crypto to its left", () => {
  const name = "كىرىپتو بازار Crypto";
  assert.equal(baseDirection(name), "rtl");
  assert.equal(orderForSatori(name), "Crypto بازار كىرىپتو");
});

test("both mixed-script cases still match the registry they came from", () => {
  const byId = new Map(catalogue.map((p) => [p.id, p.uyghurName.trim()]));
  assert.equal(byId.get(68), "OCR - تېكىست ئاجرىتىش");
  assert.equal(byId.get(25), "كىرىپتو بازار Crypto");
});

test("base direction follows the first strong character", () => {
  assert.equal(baseDirection("AI پاراڭ"), "ltr");
  assert.equal(baseDirection("ئوغۇز AI"), "rtl");
  assert.equal(baseDirection("Power QR"), "ltr");
  assert.equal(baseDirection("خەرىتە"), "rtl");
  assert.equal(baseDirection("- 2026 —"), "ltr", "no strong character falls back to ltr");
});
