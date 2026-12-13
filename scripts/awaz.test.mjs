import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";
const { awazFile, spokenArticle } = await loadTypeScript(new URL("../lib/awaz.ts", import.meta.url));

test("Awaz scripts preserve the full text without splitting UTF-16 pairs", () => {
  const input = "ت".repeat(4999) + "🌙" + " سىناق\n".repeat(1900);
  const project = awazFile("Test", input);
  assert.equal(project.format, "awaz-project");
  assert.equal(project.items.map(i => i.project.text).join(""), input);
  for (const { kind, project: part } of project.items) {
    assert.equal(kind, "script");
    assert.equal(part.language, "ug");
    assert.ok(part.text.length <= 5000 && part.text.isWellFormed());
  }
});
test("narration reads prose, link labels and tables, skipping code and images", () => {
  assert.equal(spokenArticle("A", [{type:"link", text:"B", href:"url"}, {type:"code", text:"skip"},
    {type:"image", alt:"skip"}, {type:"table", rows:[["C","D"]]}]), "A\n\nB\n\nC، D");
});
