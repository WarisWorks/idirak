import type { Tool } from "./constants";
import { matchesSearch } from "./search-normalize";

/** Search the complete catalogue, with category and saved filters combined. */
export function filterWorkspaceTools(
  catalog: readonly Tool[],
  query: string,
  category = "all",
  savedIds?: readonly number[],
): Tool[] {
  const searching = query.trim().length > 0;
  const saved = savedIds === undefined ? undefined : new Set(savedIds);

  return catalog.filter((tool) => {
    if (category !== "all" && tool.category.key !== category) return false;
    if (saved && !saved.has(tool.id)) return false;
    if (!searching) return true;

    const searchable = [
      tool.name.uy,
      tool.name.en,
      tool.description.uy,
      tool.description.en,
      tool.category.label.uy,
      tool.category.label.en,
    ].join(" ");

    // Folded matching: look-alike letters and Latin-script Uyghur still find it.
    return matchesSearch(searchable, query);
  });
}

export function getWorkspaceCategories(
  catalog: readonly Tool[],
): Array<[string, Tool["category"]["label"]]> {
  const categories = new Map<string, Tool["category"]["label"]>();
  for (const tool of catalog) {
    if (!categories.has(tool.category.key)) {
      categories.set(tool.category.key, tool.category.label);
    }
  }
  return Array.from(categories.entries());
}

function normalizeIds(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is number =>
    typeof id === "number" && Number.isSafeInteger(id) && id > 0,
  ))];
}

export function readWorkspaceIds(key: string): number[] {
  if (typeof window === "undefined") return [];
  try {
    return normalizeIds(JSON.parse(window.localStorage.getItem(key) ?? "[]"));
  } catch {
    return [];
  }
}

/** Keep the current session usable when browser storage is unavailable. */
export function writeWorkspaceIds(key: string, ids: readonly number[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(normalizeIds(ids)));
    return true;
  } catch {
    return false;
  }
}
