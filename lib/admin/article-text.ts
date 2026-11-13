import type { ArticleBlock } from "@/lib/articles/content";

/**
 * Article bodies are stored as typed blocks (content/articles/<id>.json). The
 * admin edits them as plain text, one block per line, so a long Uyghur article
 * can be written in a single RTL text box:
 *
 *   # Heading            → heading, level = number of "#" (1–6)
 *   - item               → list-item
 *   ![alt](/x/<file>.webp)   → image
 *   [text](https://…)    → link (a line holding only a link)
 *   | a | b |            → table; consecutive "|" lines are one table, a blank
 *                          line ends it. Inside a cell: \| is "|", \\ is "\",
 *                          \n is a line break. A |---|---| row is ignored.
 *   ```                  → code block until the matching fence (exact text)
 *   anything else        → paragraph (one line = one paragraph)
 *   \…                   → paragraph whose text starts with a marker above
 *
 * Blank lines between blocks are optional and ignored. blocksToText and
 * textToBlocks are exact inverses for every block the site has, which
 * scripts/admin-article-text.test.mjs checks against all published articles.
 */

const MARKER = /^(#|- |!\[|\[|\||`{3}|\\)/;

function escapeCell(cell: string) {
  return cell.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\n/g, "\\n");
}

function splitRow(line: string): string[] {
  // line starts with "|" (and normally ends with one).
  const cells: string[] = [];
  let current = "";
  let i = 1;
  let closed = false;
  for (; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === "\\" && i + 1 < line.length) {
      const next = line[i + 1];
      current += next === "n" ? "\n" : next;
      i += 1;
      continue;
    }
    if (ch === "|") {
      cells.push(current);
      current = "";
      closed = true;
      continue;
    }
    current += ch;
    closed = false;
  }
  if (!closed && current.trim()) cells.push(current);
  return cells.map((cell) => {
    let value = cell;
    if (value.startsWith(" ")) value = value.slice(1);
    if (value.endsWith(" ")) value = value.slice(0, -1);
    return value;
  });
}

function fenceFor(text: string) {
  let longest = 0;
  for (const match of text.matchAll(/^`{3,}/gm)) longest = Math.max(longest, match[0].length);
  return "`".repeat(Math.max(3, longest + 1));
}

export function blocksToText(blocks: ArticleBlock[]): string {
  const out: string[] = [];
  blocks.forEach((block, index) => {
    const prev = blocks[index - 1];
    // A blank line between blocks keeps the text readable; it is required
    // between two tables so they do not merge into one.
    if (index > 0 && !(block.type === "list-item" && prev?.type === "list-item")) out.push("");
    switch (block.type) {
      case "heading":
        out.push(`${"#".repeat(block.level ?? 2)} ${block.text}`);
        break;
      case "list-item":
        out.push(`- ${block.text}`);
        break;
      case "image":
        out.push(`![${block.alt}](${block.src})`);
        break;
      case "link":
        out.push(`[${block.text}](${block.href})`);
        break;
      case "table":
        for (const row of block.rows) {
          out.push(`|${row.map((cell) => ` ${escapeCell(cell)} |`).join("")}`);
        }
        break;
      case "code": {
        const fence = fenceFor(block.text);
        out.push(fence, block.text, fence);
        break;
      }
      case "paragraph": {
        const text = block.text;
        out.push(MARKER.test(text) || !text.trim() ? `\\${text}` : text);
        break;
      }
    }
  });
  return `${out.join("\n")}\n`;
}

export class ArticleTextError extends Error {
  line: number;
  constructor(message: string, line: number) {
    super(`Line ${line}: ${message}`);
    this.line = line;
  }
}

export function textToBlocks(source: string): ArticleBlock[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ArticleBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const fence = line.match(/^(`{3,})\s*$/);
    if (fence) {
      const start = i;
      const body: string[] = [];
      i += 1;
      while (i < lines.length && lines[i] !== fence[1]) {
        body.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new ArticleTextError("code block is not closed with " + fence[1], start + 1);
      blocks.push({ type: "code", text: body.join("\n") });
      i += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = splitRow(lines[i]);
        const separator = cells.length > 0 && cells.every((cell) => /^\s*:?-{3,}:?\s*$/.test(cell));
        if (!separator) rows.push(cells);
        i += 1;
      }
      if (rows.length) blocks.push({ type: "table", rows });
      continue;
    }
    i += 1;
    const heading = line.match(/^(#{1,6}) (.*)$/);
    if (heading) {
      blocks.push({ type: "heading", text: heading[2], level: heading[1].length });
      continue;
    }
    if (/^#{1,6}$/.test(line)) {
      throw new ArticleTextError("heading has no text", i);
    }
    if (line.startsWith("- ")) {
      blocks.push({ type: "list-item", text: line.slice(2) });
      continue;
    }
    const image = line.match(/^!\[(.*)\]\(([^()\s]+)\)$/);
    if (image) {
      blocks.push({ type: "image", src: image[2], alt: image[1] });
      continue;
    }
    const link = line.match(/^\[(.*)\]\((\S+)\)$/);
    if (link) {
      blocks.push({ type: "link", text: link[1], href: link[2] });
      continue;
    }
    if (line.startsWith("\\")) {
      blocks.push({ type: "paragraph", text: line.slice(1) });
      continue;
    }
    blocks.push({ type: "paragraph", text: line });
  }
  return blocks;
}

/** Problems that would make the published page look broken. */
export function validateBlocks(blocks: ArticleBlock[]): string[] {
  const problems: string[] = [];
  if (!blocks.length) problems.push("body is empty");
  blocks.forEach((block, index) => {
    const where = `block ${index + 1}`;
    if (block.type === "link") {
      if (!block.text.trim()) problems.push(`${where}: link text is empty`);
      if (!/^(https:\/\/\S+|\/articles\/[a-z0-9-]+)$/.test(block.href)) {
        problems.push(`${where}: link must be https://… or /articles/<id> (${block.href})`);
      }
    }
    if (block.type === "image" && !/^(\/|https:\/\/)\S+$/.test(block.src)) {
      problems.push(`${where}: image path must start with / or https://`);
    }
    if (block.type === "heading" && !block.text.trim()) problems.push(`${where}: heading is empty`);
  });
  return problems;
}
