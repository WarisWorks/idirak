import type { ArticleBlock } from "@/lib/articles/content";

export type GlossaryTerm = {
  id: string;
  en: string;
  uy: string;
  forms: string[];
  /** The term's own page (/word/<id>), when it has one; links prefer it to the glossary row. */
  page?: string;
};

export type GlossaryTextPart =
  | { kind: "text"; text: string }
  | { kind: "term"; text: string; id: string; hint: string; page?: string };

const WORD = /[\p{L}\p{N}\-_/]/u;

/** Everyday Uyghur words the glossary also uses for a narrower technical sense. Linking them marks the wrong sentence. The English form still links. */
const EVERYDAY_UYGHUR = new Set(["قاتلام", "دەۋر", "تەلەپ", "قاچا", "ئالاھىدىلىك", "خۇلاسىلەش"]);

/** Stable hash target for a glossary row. English head only, so "RAG" and "Embedding" stay short. */
export function glossarySlug(en: string): string {
  return en
    .split("(")[0]
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function candidateForms(en: string, uy: string): string[] {
  const forms = new Set<string>();
  const head = en.split("(")[0].trim();
  const acronym = en.match(/\(([A-Za-z][A-Za-z0-9.+-]*)\)/)?.[1];
  if (head.length >= 3 || (head.length >= 2 && head === head.toUpperCase())) forms.add(head);
  if (acronym && acronym.length >= 2) forms.add(acronym);
  if ([...uy].length >= 2 && !EVERYDAY_UYGHUR.has(uy)) forms.add(uy);
  const afterDash = uy.split("—")[1]?.trim();
  if (afterDash && [...afterDash].length >= 4) forms.add(afterDash);
  return [...forms];
}

/** Terms are read from the glossary tables, so the anchors and the links cannot drift apart. */
export function glossaryTermsFrom(blocks: ArticleBlock[]): GlossaryTerm[] {
  const raw: GlossaryTerm[] = [];
  const used = new Set<string>();

  for (const block of blocks) {
    if (block.type !== "table") continue;
    const [header, ...rows] = block.rows;
    if (header?.[0] !== "ئىنگلىزچە") continue;
    for (const row of rows) {
      const en = row[0]?.trim();
      const uy = row[1]?.trim();
      if (!en || !uy) continue;
      let id = glossarySlug(en);
      if (!id) continue;
      if (used.has(id)) id = `${id}-${used.size}`;
      used.add(id);
      raw.push({ id, en, uy, forms: candidateForms(en, uy) });
    }
  }

  const owners = new Map<string, string[]>();
  for (const term of raw) {
    for (const form of term.forms) {
      const key = form.toLowerCase();
      const list = owners.get(key) ?? [];
      list.push(term.id);
      owners.set(key, list);
    }
  }

  return raw
    .map((term) => ({
      ...term,
      forms: term.forms.filter((form) => (owners.get(form.toLowerCase()) ?? []).length === 1),
    }))
    .filter((term) => term.forms.length > 0);
}

function inUrl(text: string, index: number): boolean {
  const window = text.slice(Math.max(0, index - 80), index);
  return /https?:\/\/\S*$/.test(window);
}

function bounded(text: string, index: number, length: number): boolean {
  const before = index === 0 ? "" : text[index - 1];
  const after = index + length >= text.length ? "" : text[index + length];
  if (before && WORD.test(before)) return false;
  if (after && WORD.test(after)) return false;
  return !inUrl(text, index);
}

/**
 * Link the first mention of each glossary term. `seen` is filled as matches are taken,
 * so later paragraphs in the same article do not repeat the link.
 */
export function linkGlossaryText(
  text: string,
  terms: GlossaryTerm[],
  seen: Set<string>,
): GlossaryTextPart[] {
  const active = terms
    .filter((term) => !seen.has(term.id))
    .flatMap((term) =>
      term.forms.map((form) => ({
        id: term.id,
        page: term.page,
        lower: form.toLowerCase(),
        hint: form.toLowerCase() === term.uy.toLowerCase() ? term.en : term.uy,
      })),
    );
  if (!text || active.length === 0) return [{ kind: "text", text }];

  const lower = text.toLowerCase();
  const parts: GlossaryTextPart[] = [];
  let pos = 0;

  while (pos < text.length) {
    let best: { index: number; length: number; id: string; hint: string; page?: string } | null = null;
    for (const form of active) {
      if (seen.has(form.id)) continue;
      let from = pos;
      while (from < lower.length) {
        const index = lower.indexOf(form.lower, from);
        if (index < 0) break;
        if (bounded(text, index, form.lower.length)) {
          if (
            !best ||
            index < best.index ||
            (index === best.index && form.lower.length > best.length)
          ) {
            best = { index, length: form.lower.length, id: form.id, hint: form.hint, page: form.page };
          }
          break;
        }
        from = index + 1;
      }
    }
    if (!best) {
      parts.push({ kind: "text", text: text.slice(pos) });
      break;
    }
    if (best.index > pos) parts.push({ kind: "text", text: text.slice(pos, best.index) });
    parts.push({
      kind: "term",
      text: text.slice(best.index, best.index + best.length),
      id: best.id,
      hint: best.hint,
      page: best.page,
    });
    seen.add(best.id);
    pos = best.index + best.length;
  }

  return parts;
}
