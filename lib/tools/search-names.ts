import { toCyrillic, toLatin } from "@/lib/uyghur-script";

/**
 * Every name a reader might type to find one tool: its Uyghur name, the same
 * name in Latin and Cyrillic script, its English name, and the search phrases
 * in its guide (lib/tools/content.ts).
 *
 * The tool page shows them as text. A `<meta name="keywords">` tag alone does
 * nothing for Google, which matches a search only against words a reader can
 * see on the page, so "Putuk", "Pütük" and "ئۇيغۇرچە خاتىرە" all have to be
 * there for each of them to find پۈتۈك.
 */
export function toolSearchNames(
  name: { uy: string; en: string },
  keywords: readonly string[] = [],
): string[] {
  const candidates = [name.uy, toLatin(name.uy), toCyrillic(name.uy), name.en, ...keywords];
  const seen = new Set<string>();
  const names: string[] = [];
  for (const candidate of candidates) {
    const text = candidate.trim();
    const key = text.toLocaleLowerCase();
    if (!text || seen.has(key)) continue;
    seen.add(key);
    names.push(text);
  }
  return names;
}
