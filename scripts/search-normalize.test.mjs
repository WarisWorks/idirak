import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { foldForSearch, foldWithMap, latinToUyghur, searchVariants, matchesSearch } =
  await loadTypeScript(new URL("../lib/search-normalize.ts", import.meta.url));

test("look-alike letters from Persian and Arabic keyboards fold together", () => {
  // Persian keheh for Uyghur kaf — the mistake that started this.
  assert.equal(foldForSearch("کىتاب"), foldForSearch("كىتاب"));
  // Arabic/Farsi yeh and Uyghur é and i
  assert.equal(foldForSearch("يېڭى"), foldForSearch("یىڭی"));
  // Arabic heh for Uyghur ae and heh
  assert.equal(foldForSearch("تەرجىمە"), foldForSearch("ترجيمه".replace("ر", "ەر")));
  assert.equal(foldForSearch("ھۆججەت"), foldForSearch("هوججەت"));
  // plain waw for the rounded vowels
  assert.equal(foldForSearch("ئۆگىنىش"), foldForSearch("ئوگىنىش"));
  // Persian keyboards have no ڭ
  assert.equal(foldForSearch("يېڭى"), foldForSearch("يېنگى"));
});

test("the hamza seat, diacritics, tatweel and invisible marks do not block a match", () => {
  assert.equal(foldForSearch("ئۇيغۇرچە"), foldForSearch("ۇيغۇرچە"));
  assert.equal(foldForSearch("سۈنئىي"), foldForSearch("سۈنـىي"));
  assert.equal(foldForSearch("ئىدراك‌"), foldForSearch("ئىدراك"));
  assert.equal(foldForSearch("  AI   ئىدراك "), "ai ىدراك");
});

test("Latin-script Uyghur is read as Arabic script", () => {
  assert.equal(latinToUyghur("terjime"), "تەرجىمە");
  assert.equal(latinToUyghur("shéir"), "شېئىر".replace("ئ", ""));
  assert.equal(latinToUyghur("yéngi"), "يېڭى");
  assert.ok(matchesSearch("ئۇيغۇرچە تەرجىمە قورالى", "terjime"));
  assert.ok(matchesSearch("ئۇيغۇرچە تەرجىمە قورالى", "uyghurche terjime"));
  assert.ok(matchesSearch("يېڭى خەۋەرلەر", "yengi"));
});

test("short Latin queries are not transliterated, and English still matches", () => {
  assert.deepEqual(searchVariants("ai"), ["ai"]);
  assert.equal(searchVariants("terjime").length, 2);
  assert.ok(matchesSearch("Voice to Text", "voice"));
  assert.ok(!matchesSearch("Voice to Text", "ocr"));
  assert.deepEqual(searchVariants("   "), []);
});

test("the map leads each folded character back to its original position", () => {
  const original = "ئۇيغۇرچە  کىتاب";
  const { text, map } = foldWithMap(original);
  const at = text.indexOf(foldForSearch("كىتاب"));
  assert.ok(at > 0);
  assert.equal(original.slice(map[at]), "کىتاب");
});
