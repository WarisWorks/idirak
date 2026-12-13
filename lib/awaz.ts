import type { ArticleBlock } from "./articles/content";

export function spokenArticle(title: string, blocks: ArticleBlock[]) {
  return [title, ...blocks.flatMap(block => {
    if (block.type === "table") return block.rows.map(row => row.join("، "));
    if (block.type === "image" || block.type === "code") return [];
    return [block.text];
  })].join("\n\n");
}

// Awaz's long-form editor accepts 5,000 UTF-16 units. Keep prose boundaries
// where possible and retain every character, including paragraph separators.
export function awazScripts(text: string) {
  const parts: string[] = [];
  while (text.length > 5000) {
    const window = text.slice(0, 5000);
    const paragraph = window.lastIndexOf("\n");
    const space = window.lastIndexOf(" ");
    let end = paragraph > 2500 ? paragraph + 1 : space > 2500 ? space + 1 : 5000;
    if (/[\uD800-\uDBFF]/.test(text[end - 1])) end--;
    parts.push(text.slice(0, end));
    text = text.slice(end);
  }
  if (text) parts.push(text);
  return parts;
}

export function awazFile(title: string, text: string) {
  const exported = new Date().toISOString();
  const parts = awazScripts(text);
  return {
    format: "awaz-project", version: 1, exported,
    items: parts.map((part, index) => ({
      kind: "script",
      project: {
        title: parts.length === 1 ? title : `${title} (${index + 1}/${parts.length})`,
        text: part, language: "ug", rate: 1, pitch: 1, created: exported, updated: exported,
      },
      versions: [], takes: [],
    })),
  };
}

export function downloadScript(title: string, text: string) {
  const data = JSON.stringify(awazFile(title, text));
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = (title.replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 60) || "Idirak") + ".awaz-project.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
