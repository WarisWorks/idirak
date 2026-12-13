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

// A returned project can contain earlier versions, unrelated scripts and
// editor clips. Only play takes whose recorded text matches the current page.
export function matchingTakes(file: unknown, text: string): Blob[] {
  if (!file || typeof file !== "object" || !("format" in file) || file.format !== "awaz-project" ||
      !("items" in file) || !Array.isArray(file.items)) return [];
  const takes = new Map<string, { data: string; type: string; created: number }>();
  for (const item of file.items) {
    if (item?.kind !== "script" || !Array.isArray(item.takes)) continue;
    for (const take of item.takes) {
      if (typeof take?.text !== "string" || typeof take.data !== "string" || !take.data.length ||
        !["audio/wav", "audio/mpeg", "audio/ogg"].includes(take.type)) continue;
      const key = take.text.trim();
      if (!takes.has(key) || take.created > takes.get(key)!.created) takes.set(key, take);
    }
  }
  const parts = awazScripts(text).map(part => takes.get(part.trim()));
  if (parts.some(part => !part)) return [];
  const decoded = new Map<string, Blob>();
  return parts.map(part => {
    const { data, type } = part!;
    if (!decoded.has(data)) {
      const bytes = Uint8Array.from(atob(data), char => char.charCodeAt(0));
      decoded.set(data, new Blob([bytes], { type }));
    }
    return decoded.get(data)!;
  });
}
