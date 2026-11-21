import { findWord, foldForSearch, searchVariants } from "@/lib/search-normalize";

type SearchFields = { titles: readonly string[]; details?: readonly string[] };

/**
 * Match every query word across bilingual metadata; prefer titles to descriptions.
 *
 * Query and text are folded first (lib/search-normalize.ts), so look-alike
 * letters, a missing hamza seat or Latin-script Uyghur still find the item.
 * A query is tried as typed and, if it is Latin, as Arabic script; an item is
 * ranked by whichever of those matches it best.
 */
export function searchContent<T>(
  items: readonly T[],
  query: string,
  fields: (item: T) => SearchFields,
  limit = 10,
): T[] {
  const variants = searchVariants(query);
  if (!variants.length || limit < 1) return [];

  return items.map((item, order) => {
    const metadata = fields(item);
    const titles = metadata.titles.map(foldForSearch);
    const text = [...titles, ...(metadata.details ?? []).map(foldForSearch)].join(" ");
    let score = -1;
    for (const variant of variants) {
      const words = variant.split(" ");
      if (!words.every((word) => findWord(text, word) >= 0)) continue;
      const variantScore = titles.some((title) => title === variant) ? 100
        : titles.some((title) => findWord(title, variant) === 0) ? 80
        : titles.some((title) => words.every((word) => findWord(title, word) >= 0)) ? 60
        : words.filter((word) => titles.some((title) => findWord(title, word) >= 0)).length;
      score = Math.max(score, variantScore);
    }
    return { item, order, score };
  }).filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ item }) => item);
}
