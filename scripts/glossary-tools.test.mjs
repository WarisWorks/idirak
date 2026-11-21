import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { GLOSSARY_TOOLS, toolIdsForWord, wordIdsForTool } = await loadTypeScript(
  new URL("../lib/glossary-tools.ts", import.meta.url),
);
const { readGlossaryWords } = await loadTypeScript(new URL("../lib/word-of-the-day.ts", import.meta.url));
const { glossarySlug } = await loadTypeScript(new URL("../lib/articles/glossary.ts", import.meta.url));
const { toolSearchNames } = await loadTypeScript(new URL("../lib/tools/search-names.ts", import.meta.url));

const glossary = JSON.parse(readFileSync(new URL("../content/articles/uyghur-ai-glossary.json", import.meta.url), "utf8"));
const wordIds = new Set(readGlossaryWords(glossary.blocks, glossarySlug).map((word) => word.id));
const constants = readFileSync(new URL("../lib/constants.ts", import.meta.url), "utf8");
const toolIds = new Set([...constants.matchAll(/^    id: (\d+),$/gm)].map((match) => Number(match[1])));

test("every glossary-tool entry names a real glossary term and real tools", () => {
  for (const [wordId, ids] of Object.entries(GLOSSARY_TOOLS)) {
    assert.ok(wordIds.has(wordId), `${wordId} is not a glossary term`);
    assert.ok(ids.length > 0, `${wordId} lists no tools`);
    assert.equal(new Set(ids).size, ids.length, `${wordId} repeats a tool`);
    for (const id of ids) assert.ok(toolIds.has(id), `${wordId} names tool ${id}, which does not exist`);
  }
});

test("term → tools and tool → terms agree", () => {
  assert.deepEqual([...toolIdsForWord("ocr")], [68, 49, 13]);
  assert.deepEqual(toolIdsForWord("no-such-term"), []);
  assert.ok(wordIdsForTool(68).includes("ocr"));
  for (const [wordId, ids] of Object.entries(GLOSSARY_TOOLS)) {
    for (const id of ids) assert.ok(wordIdsForTool(id).includes(wordId));
  }
});

test("a tool is listed under its name in every script, then its search phrases", () => {
  const names = toolSearchNames({ uy: "پۈتۈك", en: "Pütük" }, ["Putuk", "pütük", "ئۇيغۇرچە خاتىرە"]);
  assert.deepEqual(names, ["پۈتۈك", "Pütük", "Пүтүк", "Putuk", "ئۇيغۇرچە خاتىرە"]);
});
