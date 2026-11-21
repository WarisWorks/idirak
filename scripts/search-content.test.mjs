import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { searchContent } = await loadTypeScript(new URL("../lib/search-content.ts", import.meta.url));
const articles = JSON.parse(readFileSync(new URL("../public/articles/index.json", import.meta.url), "utf8"));
const fields = (article) => ({
  titles: [article.title.uy, article.title.en],
  details: [article.description.uy, article.description.en, article.category.uy, article.category.en],
});

test("article search finds a real English title and its Uyghur translation", () => {
  const article = articles.find((item) => item.id === "vpn-virtual-private-network");
  for (const query of ["VPN", article.title.uy, article.title.en]) {
    assert.equal(searchContent(articles, query, fields)[0].id, article.id);
  }
});

test("search matches words across title and description, regardless of order", () => {
  assert.ok(searchContent(articles, "computing AMAZON", fields).some((item) => item.id === "aws"));
  assert.deepEqual(searchContent(articles, "amazon nonexistentxyz", fields), []);
});

test("exact titles rank before prefixes and description matches without mutating input", () => {
  const items = [
    { title: "Cloud", detail: "VPN" }, { title: "VPN guide" }, { title: "VPN" }, { title: "Private VPN" },
  ];
  const original = structuredClone(items);
  const getFields = (item) => ({ titles: [item.title], details: [item.detail ?? ""] });
  assert.deepEqual(searchContent(items, "vpn", getFields).map((item) => item.title), ["VPN", "VPN guide", "Private VPN", "Cloud"]);
  assert.deepEqual(items, original);
  assert.equal(searchContent(items, "vpn", getFields, 2).length, 2);
});

test("search normalizes whitespace, case and Unicode compatibility characters", () => {
  const result = searchContent([{ title: "AI World" }], "  ＡＩ   WORLD  ", (item) => ({ titles: [item.title] }));
  assert.equal(result.length, 1);
});

test("empty queries, empty catalogues and zero limits produce no matches", () => {
  assert.deepEqual(searchContent(articles, "  ", fields), []);
  assert.deepEqual(searchContent([], "vpn", fields), []);
  assert.deepEqual(searchContent(articles, "vpn", fields, 0), []);
});

test("search forgives look-alike letters, a missing hamza seat and Latin script", () => {
  const items = [
    { uy: "كىتابخانا", en: "Reading Room" },
    { uy: "تەرجىمە", en: "Translate" },
    { uy: "ئۆگىنىش", en: "Learning" },
  ];
  const fields = (item) => ({ titles: [item.uy, item.en] });
  const names = (query) => searchContent(items, query, fields).map((item) => item.en);
  assert.deepEqual(names("کىتاب"), ["Reading Room"], "Persian keheh for Uyghur kaf");
  assert.deepEqual(names("ترجيمه"), [], "a Persian spelling that drops vowels stays a different word");
  assert.deepEqual(names("terjime"), ["Translate"], "Latin-script Uyghur");
  assert.deepEqual(names("وگىنىش"), ["Learning"], "plain waw and no hamza seat");
  assert.deepEqual(names("reading"), ["Reading Room"], "English still matches");
});
