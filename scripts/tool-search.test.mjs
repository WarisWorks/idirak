import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";
const { searchTools } = await loadTypeScript(new URL("../lib/tool-search.ts", import.meta.url));
const label = en => ({ en, uy: "" });
const tools = [52, 50, 68, 51, 27, 85, 31].map(id => ({
  id, name: label(id === 52 ? "Text to Speech" : String(id)), description: label(""), category: { label: label("") },
}));
const ids = (query, scope = tools, limit) => searchTools(scope, query, limit).map(t => t.id);
test("recognizes bilingual requests and orders document steps", () => {
  assert.deepEqual(ids("I want to turn a document into speech"), [68, 52]);
  assert.deepEqual(ids("ھۆججەتنى ئاۋازغا ئايلاندۇرۇش"), [68, 52]);
  assert.deepEqual(ids("ئاۋازنى تېكىستكە ئايلاندۇرۇش"), [50, 51]);
  assert.deepEqual(ids("تېكىستنى ئاۋازغا ئايلاندۇرۇش"), [52]);
  assert.deepEqual(ids("Translate this photo"), [68, 27]);
  assert.deepEqual(ids("Can you check my spelling?"), [85]);
  assert.deepEqual(ids("ئۇيغۇرچە ئۆگىنىش"), [31]);
});
test("keeps exact names, scope, limit and unknown queries intact", () => {
  assert.deepEqual(ids("Text to Speech"), [52]);
  assert.deepEqual(ids("transcribe a recording", tools.slice(0,1)), []);
  assert.deepEqual(ids("transcribe a recording", tools, 1), [50]);
  assert.deepEqual(ids("unknownxyz"), []);
});
