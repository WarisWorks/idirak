import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { parseTools } from "./lib/project-data.mjs";

const { META_DESCRIPTION_LIMIT, META_TITLE_LIMIT, firstSentence, metaDescription, metaTitle } =
  await loadTypeScript(new URL("../lib/meta-text.ts", import.meta.url));
const { toolGuides } = await loadTypeScript(new URL("../lib/tools/content.ts", import.meta.url));

test("a sentence ends at a mark followed by a space, not inside a number or a name", () => {
  assert.equal(firstSentence("بىرىنچى جۈملە. ئىككىنچى جۈملە."), "بىرىنچى جۈملە.");
  assert.equal(firstSentence("Next.js بىلەن 1.7 مېتىر. ئاندىن"), "Next.js بىلەن 1.7 مېتىر.");
  assert.equal(firstSentence("نېمە؟ جاۋاب."), "نېمە؟");
  assert.equal(firstSentence("بەلگىسىز تېكىست"), "بەلگىسىز تېكىست");
});

test("the English line follows the Uyghur sentence only when both fit", () => {
  assert.equal(metaDescription("قىسقا جۈملە. ئارتۇق.", "Short line."), "قىسقا جۈملە. Short line.");
  const long = `${"ئا".repeat(50)} ${"ب".repeat(40)}.`; // 142 characters
  assert.equal(metaDescription(long, "An English line that no longer fits."), long);
});

test("a single over-long sentence is shortened at a word boundary", () => {
  const words = Array.from({ length: 40 }, (_, i) => `سۆز${i}`).join(" ") + ".";
  const result = metaDescription(words, "English.");
  assert.ok(result.length <= META_DESCRIPTION_LIMIT, result.length);
  assert.ok(result.endsWith("…"));
  assert.ok(words.startsWith(result.slice(0, -1)), "cut must fall on a word boundary");
});

test("every tool page gets an in-limit description, led by its guide when it has one", () => {
  for (const tool of parseTools(assert.fail)) {
    const lead = toolGuides[tool.id]?.what ?? tool.uyghurDescription;
    const description = metaDescription(lead, tool.description);
    assert.ok(description.length <= META_DESCRIPTION_LIMIT, `${tool.id}: ${description.length}`);
    if (toolGuides[tool.id]) assert.ok(description.length >= 50, `${tool.id} is too thin: ${description}`);
  }
});

test("a title takes the first candidate that fits and is never cut", () => {
  assert.equal(metaTitle(["ئۇزۇن | Long | Idirak", "ئۇزۇن | Idirak"], 15), "ئۇزۇن | Idirak");
  assert.equal(metaTitle(["قىسقا | Short"], 60), "قىسقا | Short");
  const long = "ئا".repeat(40);
  assert.equal(metaTitle([`${long} | Idirak`, long]), long);
});

test("every article gets an in-limit description and a title led by its Uyghur name", () => {
  const articles = JSON.parse(readFileSync(new URL("../public/articles/index.json", import.meta.url), "utf8"));
  for (const article of articles) {
    const description = metaDescription(article.description.uy, article.description.en);
    assert.ok(description.length <= META_DESCRIPTION_LIMIT, `${article.id}: ${description.length}`);
    assert.ok(description.startsWith(firstSentence(article.description.uy)), article.id);
    const title = metaTitle([
      `${article.title.uy} | ${article.title.en} | Idirak`,
      `${article.title.uy} | Idirak`,
      article.title.uy,
    ]);
    assert.ok(title.startsWith(article.title.uy), article.id);
    // A Uyghur name longer than the limit is left whole rather than cut.
    assert.ok(title.length <= META_TITLE_LIMIT || title === article.title.uy, `${article.id}: ${title.length}`);
  }
});
