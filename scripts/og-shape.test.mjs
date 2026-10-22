import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { shapeArabicRun, visualUyghurLine } = await loadTypeScript(
  new URL("../lib/og-shape.ts", import.meta.url),
);

const hex = (text) => [...text].map((char) => char.codePointAt(0).toString(16));

test("letters take their contextual forms, including ە", () => {
  // دەرھال: د and ە isolated (د never joins forward), ر isolated, ھ initial, ا final, ل isolated.
  assert.deepEqual(hex(shapeArabicRun("دەرھال")), ["fea9", "fee9", "fead", "fbac", "fe8e", "fedd"]);
  // تە: ت initial, ە final.
  assert.deepEqual(hex(shapeArabicRun("تە")), ["fe97", "feea"]);
  // لا becomes the lam-alef ligature.
  assert.deepEqual(hex(shapeArabicRun("لا")), ["fefb"]);
  assert.deepEqual(hex(shapeArabicRun("بىلا")), ["fe91", "fbe9", "fefc"]);
});

test("a line comes out in visual order with Latin runs intact", () => {
  const line = visualUyghurLine("PHP 8.5.12 دا");
  assert.ok(line.endsWith("PHP 8.5.12"), line);
  // No logical Arabic letters remain for Satori to reshape.
  assert.doesNotMatch(visualUyghurLine("بىخەتەرلىك يېڭىلاڭ"), /[\u0600-\u06FF]/);
  // The first word of the sentence is drawn rightmost.
  const words = visualUyghurLine("ئىككى دا").split(" ");
  assert.equal(words.length, 2);
  assert.deepEqual(words[1], [...shapeArabicRun("ئىككى")].reverse().join(""));
});
