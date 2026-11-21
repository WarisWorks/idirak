import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

// lib/articles/search.ts reads every article file, which the TypeScript test
// loader cannot do (JSON imports), so this checks the folded snippet helper
// it relies on: a match found in folded text is cut from the original.
const { foldWithMap, findWord, searchVariants } = await loadTypeScript(
  new URL("../lib/search-normalize.ts", import.meta.url),
);

test("a folded match leads back to the original sentence", () => {
  const original = "ئۇيغۇرچە AI ئاتالغۇلىرى ۋە كىتابلار ھەققىدە بىر ماقالە.";
  const folded = foldWithMap(original);
  for (const query of ["کتاب".replace("ک", "کى"), "kitab"]) {
    const [variant] = searchVariants(query).slice(-1);
    const at = findWord(folded.text, variant.split(" ")[0]);
    assert.ok(at >= 0, `${query} is found`);
    assert.ok(original.slice(folded.map[at]).startsWith("كىتاب"), `${query} points at كىتاب`);
  }
});
