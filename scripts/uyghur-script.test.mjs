import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { toLatin, toCyrillic, inScript, scriptAttributes } = await loadTypeScript(
  new URL("../lib/uyghur-script.ts", import.meta.url),
);

// Spellings checked against ULY and Uyghur Cyrillic conventions.
const WORDS = [
  ["ئۇيغۇرچە", "Uyghurche", "Уйғурчә"],
  ["تەرجىمە", "Terjime", "Тәрҗимә"],
  ["يېڭى", "Yéngi", "Йеңи"],
  ["بىلىم", "Bilim", "Билим"],
  ["ياخشى", "Yaxshi", "Яхши"],
  ["يۇلتۇز", "Yultuz", "Юлтуз"],
  ["كىتاب", "Kitab", "Китаб"],
  ["ئۆگىنىش", "Öginish", "Өгиниш"],
  ["مەكتەپ", "Mektep", "Мәктәп"],
  ["شېئىر", "Shé'ir", "Шеир"],
  ["سۈنئىي ئىدراك", "Sün'iy idrak", "Сүний идрак"],
  ["قەشقەر", "Qeshqer", "Қәшқәр"],
  ["ژۇرنال", "Zhurnal", "Журнал"],
  ["ھۆججەت", "Höjjet", "Һөҗҗәт"],
  ["ۋەتەن", "Weten", "Вәтән"],
];

test("words convert to ULY and Uyghur Cyrillic", () => {
  for (const [arabic, latin, cyrillic] of WORDS) {
    assert.equal(toLatin(arabic), latin, arabic);
    assert.equal(toCyrillic(arabic), cyrillic, arabic);
  }
});

test("ULY separates letter pairs that would read as one sound", () => {
  assert.equal(toLatin("مەنگۈ"), "Men'gü");   // ن + گ, not ڭ
  assert.equal(toLatin("مەڭگۈ"), "Menggü"); // ڭ + گ
  assert.equal(toLatin("ئىسھاق"), "Is'haq");   // س + ھ, not ش
  assert.equal(toCyrillic("ئىسھاق"), "Исһақ");
});

test("only sentences start with a capital, and punctuation and digits convert", () => {
  assert.equal(
    toLatin("ئۇيغۇر تىلى، بىلىم ۋە مەدەنىيەت. يېڭى ماقالە؟ ٢٠٢٦-يىلى."),
    "Uyghur tili, bilim we medeniyet. Yéngi maqale? 2026-yili.",
  );
  assert.equal(toCyrillic("كىتاب ۋە مەكتەپ. بىلىم"), "Китаб вә мәктәп. Билим");
});

test("Latin text, numbers and look-alike letters pass through sensibly", () => {
  assert.equal(toLatin("ChatGPT ۋە Claude"), "ChatGPT we Claude");
  assert.equal(toLatin("GPT-5 مودېلى"), "GPT-5 modéli");
  assert.equal(toLatin("کىتاب"), "Kitab", "Persian keheh is read as Uyghur kaf");
  assert.equal(toLatin("سۈنـئىي"), "Sün'iy", "tatweel is dropped");
});

test("Arabic script is returned as written, with matching attributes", () => {
  assert.equal(inScript("ئۇيغۇرچە", "arabic"), "ئۇيغۇرچە");
  assert.equal(inScript("ئۇيغۇرچە", "latin"), "Uyghurche");
  assert.deepEqual(scriptAttributes("arabic"), { lang: "ug", dir: "rtl" });
  assert.deepEqual(scriptAttributes("latin"), { lang: "ug-Latn", dir: "ltr" });
  assert.deepEqual(scriptAttributes("cyrillic"), { lang: "ug-Cyrl", dir: "ltr" });
});
