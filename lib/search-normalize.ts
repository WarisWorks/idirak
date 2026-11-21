/**
 * Search matching that forgives how people actually type Uyghur.
 *
 * Readers type the same word on Uyghur, Persian and Arabic keyboards, in
 * Latin script, with or without the hamza seat, and with look-alike letters
 * that differ only in their code point (Persian keheh ک for Uyghur kaf ك,
 * Arabic heh ه for Uyghur ە or ھ, plain و for ۇ ۆ ۈ). Every search on the
 * site folds both the query and the text it searches with `foldForSearch`,
 * so all of those spellings meet.
 *
 * Folding loses distinctions Uyghur cares about (y/i, the four rounded
 * vowels, h/ae), which is the point: it is only ever used to decide what
 * matches, never to show or store text.
 *
 * No imports, so tests and the client bundle can load it directly.
 */

/** Removed outright: marks and joiners that change nothing a reader sees. */
const DROPPED = /[ً-ٰٟـ​-‏⁦-⁩﻿ئء]/;

/** Each look-alike or keyboard substitute → the one letter it is matched as. */
const LETTERS: Readonly<Record<string, string>> = {
  // k: Persian keheh, Arabic kaf
  "ک": "ك",
  // i / y / é: Arabic yeh, Farsi yeh, alef maksura, Uyghur e
  "ي": "ى",
  "ی": "ى",
  "ې": "ى",
  // h / ae: Arabic heh, Uyghur ae, Uyghur heh, teh marbuta
  "ه": "ە",
  "ھ": "ە",
  "ة": "ە",
  // rounded vowels and v/w: all typed as plain waw on other keyboards
  "ۇ": "و",
  "ۆ": "و",
  "ۈ": "و",
  "ۋ": "و",
  // alef variants
  "آ": "ا",
  "أ": "ا",
  "إ": "ا",
  // Arabic-Indic and Persian digits → ASCII
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
  "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
};

const NG = "ڭ"; // ڭ — Persian keyboards have no key for it and type نگ

export interface FoldedText {
  text: string;
  /** For each character of `text`, the index of the character it came from. */
  map: number[];
}

/**
 * The folded text plus a map back to the original, so a match found in the
 * folded text can be shown as a snippet of the original.
 */
export function foldWithMap(input: string): FoldedText {
  const source = input.normalize("NFKC");
  let text = "";
  const map: number[] = [];
  let lastWasSpace = true;

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (DROPPED.test(char)) continue;
    if (/\s/.test(char)) {
      if (!lastWasSpace) {
        text += " ";
        map.push(i);
        lastWasSpace = true;
      }
      continue;
    }
    lastWasSpace = false;
    if (char === "ن" && source[i + 1] === "گ") {
      text += NG;
      map.push(i);
      i += 1;
      continue;
    }
    const folded = (LETTERS[char] ?? char).toLowerCase();
    for (const piece of folded) {
      text += piece;
      map.push(i);
    }
  }

  if (text.endsWith(" ")) {
    text = text.slice(0, -1);
    map.pop();
  }
  return { text, map };
}

export function foldForSearch(input: string): string {
  return foldWithMap(input).text;
}

/**
 * Latin "e" is written for both ە and ې, so in a Latin query it stands for
 * either. A private-use character carries that through folding (which leaves
 * it alone) to `findWord`, which reads it as "ە or ى" (ې folds to ى).
 */
const E_EITHER = "\uE000";

/** Uyghur Latin (ULY) and common informal spellings → Arabic script. Two-letter sounds first. */
const LATIN_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["ch", "چ"],
  ["gh", "غ"],
  ["ng", "ڭ"],
  ["sh", "ش"],
  ["zh", "ژ"],
];

const LATIN_LETTERS: Readonly<Record<string, string>> = {
  a: "ا", b: "ب", c: "چ", d: "د", e: E_EITHER, "é": "ې", "ë": "ې", f: "ف", g: "گ",
  h: "ھ", i: "ى", j: "ج", k: "ك", l: "ل", m: "م", n: "ن", o: "و", "ö": "ۆ",
  p: "پ", q: "ق", r: "ر", s: "س", t: "ت", u: "ۇ", "ü": "ۈ", v: "ۋ", w: "ۋ",
  x: "خ", y: "ي", z: "ز",
};

/**
 * "terjime" → "تەرجىمە". Anything that is not a Latin letter is kept as it is.
 * A plain "e" becomes ە here; for matching, `searchVariants` keeps it open.
 */
export function latinToUyghur(input: string): string {
  return transliterate(input).replaceAll(E_EITHER, "ە");
}

function transliterate(input: string): string {
  const source = input.normalize("NFC").toLowerCase();
  let out = "";
  for (let i = 0; i < source.length; ) {
    const pair = LATIN_PAIRS.find(([latin]) => source.startsWith(latin, i));
    if (pair) {
      out += pair[1];
      i += 2;
      continue;
    }
    out += LATIN_LETTERS[source[i]] ?? source[i];
    i += 1;
  }
  return out;
}

/**
 * The folded forms a query is searched as: itself, and — when it is a
 * Latin-script word of three or more letters, long enough not to match
 * everything — its Arabic-script spelling too.
 */
export function searchVariants(query: string): string[] {
  const folded = foldForSearch(query);
  if (!folded) return [];
  const variants = [folded];
  const latinLetters = (query.match(/[a-zçéëöü]/gi) ?? []).length;
  if (latinLetters >= 3 && !/[؀-ۿ]/.test(query)) {
    const arabic = foldForSearch(transliterate(query));
    if (arabic && arabic !== folded) variants.push(arabic);
  }
  return variants;
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Where a folded query word occurs in folded text, or -1. Plain words are a
 * substring search; a word from a Latin query may carry the either-e mark.
 */
export function findWord(haystack: string, word: string): number {
  if (!word.includes(E_EITHER)) return haystack.indexOf(word);
  const pattern = word.split(E_EITHER).map(escapeRegExp).join("[\u06D5\u0649]");
  return haystack.search(new RegExp(pattern));
}

/** Whether every word of one folded variant occurs in folded text. */
export function variantMatches(haystack: string, variant: string): boolean {
  return variant.split(" ").every((word) => findWord(haystack, word) >= 0);
}

/** Whether every word of the query (in any of its variants) occurs in the text. */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = foldForSearch(text);
  return searchVariants(query).some((variant) => variantMatches(haystack, variant));
}
