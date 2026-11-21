import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { findNetworkTool, relatedNetworkTools, networkScriptSource } = await loadTypeScript(
  new URL("../lib/network-embed.ts", import.meta.url),
);

const entry = (i, u, c) => ({ i, n: `ئەپ ${i}`, e: `App ${i}`, u, c, p: `/tools/${i}`, q: `/en/tools/${i}` });
const entries = [
  entry(1, "https://putuk.idirak.com/", "utility"),
  entry(2, "https://qolay.idirak.com/", "utility"),
  entry(3, "https://calendar.idirak.com/", "utility"),
  entry(4, "https://oyun.idirak.com/", "games"),
  entry(5, "https://tebrik.netlify.app/", "graphics"),
  entry(6, "https://write.idirak.com/", "utility"),
];

test("an app is found by its hostname, with or without www, or by id", () => {
  assert.equal(findNetworkTool(entries, "putuk.idirak.com").i, 1);
  assert.equal(findNetworkTool(entries, "www.PUTUK.idirak.com").i, 1);
  assert.equal(findNetworkTool(entries, "tebrik.netlify.app").i, 5);
  assert.equal(findNetworkTool(entries, "localhost", 4).i, 4);
  assert.equal(findNetworkTool(entries, "example.com"), null);
});

test("related apps come from the same category first, starting after the app", () => {
  const ids = (tool) => relatedNetworkTools(entries, tool, 3).map((other) => other.i);
  assert.deepEqual(ids(entries[0]), [2, 3, 6]);
  assert.deepEqual(ids(entries[2]), [6, 1, 2]);
  // A category with no other member fills from the rest of the catalogue.
  assert.deepEqual(ids(entries[3]), [5, 6, 1]);
  // An unknown page still gets three apps, never a duplicate.
  assert.deepEqual(ids(null), [1, 2, 3]);
});

test("the served script is self-contained and runs without errors", () => {
  const source = networkScriptSource(entries, "https://www.idirak.com");
  assert.ok(!/\bimport\b|\brequire\(/.test(source));
  // Parses as a plain script.
  assert.doesNotThrow(() => new Function(source));
});

test("the bar's own stylesheet is never mistaken for the page's slot", () => {
  const source = networkScriptSource(entries, "https://www.idirak.com");
  assert.ok(source.includes("data-idirak-network-style"));
  assert.ok(!/querySelector\("\[data-idirak-network\]"\)/.test(source));
});
