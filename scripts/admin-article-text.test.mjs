import assert from "node:assert/strict";
import test from "node:test";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { loadAdmin } from "./lib/load-admin.mjs";

const { articleContent } = await loadTypeScript(new URL("../lib/articles/content.ts", import.meta.url));
const { blocksToText, textToBlocks, validateBlocks } = await loadAdmin("article-text");

test("every published article survives the admin's text format unchanged", () => {
  const ids = Object.keys(articleContent);
  assert.ok(ids.length >= 59);
  for (const id of ids) {
    const text = blocksToText(articleContent[id]);
    assert.deepStrictEqual(textToBlocks(text), articleContent[id], id);
    assert.equal(blocksToText(textToBlocks(text)), text, id);
  }
});

test("each line becomes one block of the right type", () => {
  const blocks = textToBlocks(
    [
      "# سۈنئىي ئىدراك نېمە؟",
      "بىرىنچى ئابزاس Claude ۋە GPT بىلەن.",
      "ئىككىنچى ئابزاس",
      "",
      "### Subheading",
      "- بىرىنچى",
      "- ئىككىنچى",
      "![رەسىم](/articles/images/x-art.webp)",
      "[OpenAI — رەسمىي بەت](https://openai.com/)",
      "| ئاتالغۇ | مەنىسى |",
      "|---|---|",
      "| LLM | چوڭ تىل مودېلى |",
      "",
      "```",
      "npm install",
      "",
      "  indented",
      "```",
      "\\- not a list",
    ].join("\n"),
  );
  assert.deepStrictEqual(blocks, [
    { type: "heading", text: "سۈنئىي ئىدراك نېمە؟", level: 1 },
    { type: "paragraph", text: "بىرىنچى ئابزاس Claude ۋە GPT بىلەن." },
    { type: "paragraph", text: "ئىككىنچى ئابزاس" },
    { type: "heading", text: "Subheading", level: 3 },
    { type: "list-item", text: "بىرىنچى" },
    { type: "list-item", text: "ئىككىنچى" },
    { type: "image", src: "/articles/images/x-art.webp", alt: "رەسىم" },
    { type: "link", text: "OpenAI — رەسمىي بەت", href: "https://openai.com/" },
    { type: "table", rows: [["ئاتالغۇ", "مەنىسى"], ["LLM", "چوڭ تىل مودېلى"]] },
    { type: "code", text: "npm install\n\n  indented" },
    { type: "paragraph", text: "- not a list" },
  ]);
});

test("awkward content round-trips: markers in paragraphs, pipes in cells, fences in code", () => {
  const blocks = [
    { type: "paragraph", text: "# not a heading" },
    { type: "paragraph", text: "[x](https://a.example) is inline here" },
    { type: "paragraph", text: "\\ starts with a backslash" },
    { type: "table", rows: [["a | b", "back\\slash", "two\nlines", ""]] },
    { type: "table", rows: [["second table"]] },
    { type: "code", text: "```\ninside\n```" },
    { type: "code", text: "\n  leading and trailing\n" },
    { type: "list-item", text: "# literal" },
    { type: "heading", text: "## nested marks", level: 2 },
  ];
  assert.deepStrictEqual(textToBlocks(blocksToText(blocks)), blocks);
});

test("an unclosed code block is reported with its line", () => {
  assert.throws(() => textToBlocks("intro\n```\ncode"), /Line 2/);
});

test("validation catches broken links and empty bodies", () => {
  assert.deepEqual(validateBlocks([]), ["body is empty"]);
  assert.equal(validateBlocks([{ type: "link", text: "x", href: "http://insecure.example" }]).length, 1);
  assert.deepEqual(validateBlocks([{ type: "link", text: "x", href: "/articles/ai-agents" }]), []);
});
