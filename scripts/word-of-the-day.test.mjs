import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { readGlossaryWords, wordForDay: pick, tokyoDay, wordPath, glossaryAnchorPath } =
  await loadTypeScript(new URL("../lib/word-of-the-day.ts", import.meta.url));
// The glossary page's own slug function, so ids are checked against its anchors.
const { glossarySlug } = await loadTypeScript(new URL("../lib/articles/glossary.ts", import.meta.url));

const glossary = JSON.parse(
  readFileSync(new URL("../content/articles/uyghur-ai-glossary.json", import.meta.url), "utf8"),
);
const glossaryWords = readGlossaryWords(glossary.blocks, glossarySlug);
const wordForDay = (day) => pick(day, glossaryWords);
const glossaryRows = glossary.blocks
  .filter((block) => block.type === "table" && block.rows[0]?.[0] === "ئىنگلىزچە")
  .flatMap((block) => block.rows.slice(1));

test("every glossary row is a word, with a unique id and Uyghur text", () => {
  assert.equal(glossaryWords.length, glossaryRows.length);
  const ids = glossaryWords.map((word) => word.id);
  assert.equal(new Set(ids).size, ids.length, "ids double as URL segments and anchors");
  for (const word of glossaryWords) {
    assert.match(word.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, word.en);
    assert.match(word.uy, /[؀-ۿ]/, `${word.en}: Uyghur term`);
    assert.match(word.definition, /[؀-ۿ]/, `${word.en}: Uyghur definition`);
    assert.ok(word.topic, `${word.en}: glossary section`);
  }
  for (const [en] of glossaryRows) {
    assert.ok(ids.includes(glossarySlug(en)), `${en}: its glossary anchor is a word id`);
  }
});

test("the day's word is the same all day and walks every word before repeating", () => {
  assert.equal(wordForDay("2026-11-21"), wordForDay("2026-11-21"));
  const start = Date.UTC(2026, 0, 1);
  const days = glossaryWords.length;
  const seen = new Set();
  for (let i = 0; i < days; i += 1) {
    const day = new Date(start + i * 86_400_000).toISOString().slice(0, 10);
    seen.add(wordForDay(day).id);
  }
  assert.equal(seen.size, days, "a full cycle shows each word once");
  // Neighbouring days are not neighbouring glossary rows.
  const a = glossaryWords.indexOf(wordForDay("2026-11-21"));
  const b = glossaryWords.indexOf(wordForDay("2026-11-22"));
  assert.ok(Math.abs(a - b) > 1);
});

test("the day turns over at midnight in Tokyo", () => {
  assert.equal(tokyoDay(new Date("2026-11-21T14:59:00Z")), "2026-11-21");
  assert.equal(tokyoDay(new Date("2026-11-21T15:00:00Z")), "2026-11-22");
});

test("word links reach the share page and the glossary row", () => {
  const word = glossaryWords[0];
  assert.equal(wordPath(word), `/word/${word.id}`);
  assert.equal(glossaryAnchorPath(word), `/articles/uyghur-ai-glossary#${word.id}`);
});
