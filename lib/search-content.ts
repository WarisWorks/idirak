type SearchFields = { titles: readonly string[]; details?: readonly string[] };

/** Match every query word across bilingual metadata; prefer titles to descriptions. */
export function searchContent<T>(
  items: readonly T[],
  query: string,
  fields: (item: T) => SearchFields,
  limit = 10,
): T[] {
  const normalize = (text: string) => text.normalize("NFKC").toLocaleLowerCase().trim().replace(/\s+/g, " ");
  const normalized = normalize(query);
  if (!normalized || limit < 1) return [];
  const words = normalized.split(" ");

  return items.map((item, order) => {
    const metadata = fields(item);
    const titles = metadata.titles.map(normalize);
    const text = [...titles, ...(metadata.details ?? []).map(normalize)].join(" ");
    if (!words.every((word) => text.includes(word))) return { item, order, score: -1 };
    const score = titles.some((title) => title === normalized) ? 100
      : titles.some((title) => title.startsWith(normalized)) ? 80
      : titles.some((title) => words.every((word) => title.includes(word))) ? 60
      : words.filter((word) => titles.some((title) => title.includes(word))).length;
    return { item, order, score };
  }).filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ item }) => item);
}
