/**
 * Uyghur Arabic script → Uyghur Latin (ULY, Uyghur Latin Yéziqi) and Uyghur
 * Cyrillic, for readers who learned the language in another script: young
 * diaspora readers who read Latin, and Uyghurs in Kazakhstan and Central Asia
 * who read Cyrillic.
 *
 * Letter by letter, with the few rules the scripts need:
 * - the hamza seat ئ is not written at the start of a word; inside a word ULY
 *   writes it as an apostrophe (سۈنئىي → sün'iy), Cyrillic drops it
 * - ULY separates n'g, s'h, z'h and g'h with an apostrophe, so they are not
 *   read as ڭ ng, ش sh, ژ zh or غ gh
 * - Cyrillic writes ي + ا as я and ي + ۇ as ю
 * - sentences start with a capital letter
 * Text that is already Latin (English names, code, numbers) passes through.
 *
 * No imports, so tests and the browser can load it directly.
 */

export type UyghurScript = "arabic" | "latin" | "cyrillic";

export const UYGHUR_SCRIPTS: readonly UyghurScript[] = ["arabic", "latin", "cyrillic"];

const LATIN: Readonly<Record<string, string>> = {
  "ا": "a", "ە": "e", "ب": "b", "پ": "p", "ت": "t", "ج": "j", "چ": "ch", "خ": "x",
  "د": "d", "ر": "r", "ز": "z", "ژ": "zh", "س": "s", "ش": "sh", "غ": "gh", "ف": "f",
  "ق": "q", "ك": "k", "گ": "g", "ڭ": "ng", "ل": "l", "م": "m", "ن": "n", "ھ": "h",
  "و": "o", "ۇ": "u", "ۆ": "ö", "ۈ": "ü", "ۋ": "w", "ې": "é", "ى": "i", "ي": "y",
};

const CYRILLIC: Readonly<Record<string, string>> = {
  "ا": "а", "ە": "ә", "ب": "б", "پ": "п", "ت": "т", "ج": "җ", "چ": "ч", "خ": "х",
  "د": "д", "ر": "р", "ز": "з", "ژ": "ж", "س": "с", "ش": "ш", "غ": "ғ", "ف": "ф",
  "ق": "қ", "ك": "к", "گ": "г", "ڭ": "ң", "ل": "л", "م": "м", "ن": "н", "ھ": "һ",
  "و": "о", "ۇ": "у", "ۆ": "ө", "ۈ": "ү", "ۋ": "в", "ې": "е", "ى": "и", "ي": "й",
};

/** Look-alike letters a Persian or Arabic keyboard leaves in Uyghur text. */
const LOOKALIKE: Readonly<Record<string, string>> = {
  "ک": "ك", "ی": "ى", "ه": "ە", "ة": "ە",
};

const PUNCTUATION: Readonly<Record<string, string>> = {
  "،": ",", "؛": ";", "؟": "?", "٪": "%",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
};

/** Dropped: tatweel, harakat and direction/joining marks that mean nothing outside Arabic script. */
const DROPPED = /[ـً-ٰٟ​-‏‪-‮⁦-⁩]/;

const HAMZA = "ئ";

/** Pairs ULY separates with an apostrophe, keyed by the two Arabic letters. */
const LATIN_SEPARATED = new Set(["نگ", "سھ", "زھ", "گھ"]);

function isUyghurLetter(char: string | undefined) {
  return char !== undefined && (char in LATIN || char === HAMZA);
}

function capitalize(text: string) {
  return text ? text[0].toLocaleUpperCase() + text.slice(1) : text;
}

function convert(input: string, script: Exclude<UyghurScript, "arabic">): string {
  const table = script === "latin" ? LATIN : CYRILLIC;
  // Fold look-alikes first, so the tables only need Uyghur letters.
  const source = [...input.normalize("NFC")].map((char) => LOOKALIKE[char] ?? char).filter((char) => !DROPPED.test(char));
  let out = "";
  let sentenceStart = true;

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    const previous = source[i - 1];
    const next = source[i + 1];

    if (char === HAMZA) {
      // Not written at the start of a word; ULY marks it inside one.
      if (script === "latin" && isUyghurLetter(previous)) out += "'";
      continue;
    }

    if (char in table) {
      let piece: string;
      if (script === "cyrillic" && char === "ي" && next === "ا") {
        piece = "я";
        i += 1;
      } else if (script === "cyrillic" && char === "ي" && next === "ۇ") {
        piece = "ю";
        i += 1;
      } else {
        piece = table[char];
        if (script === "latin" && next !== undefined && LATIN_SEPARATED.has(char + next)) piece += "'";
      }
      out += sentenceStart ? capitalize(piece) : piece;
      sentenceStart = false;
      continue;
    }

    const mapped = PUNCTUATION[char] ?? char;
    out += mapped;
    if (/[.!?]/.test(mapped)) sentenceStart = true;
    else if (/\p{L}|\p{N}/u.test(mapped)) sentenceStart = false;
  }
  return out;
}

export function toLatin(text: string): string {
  return convert(text, "latin");
}

export function toCyrillic(text: string): string {
  return convert(text, "cyrillic");
}

/** Text in the reader's chosen script; Arabic script is returned as written. */
export function inScript(text: string, script: UyghurScript): string {
  if (script === "latin") return toLatin(text);
  if (script === "cyrillic") return toCyrillic(text);
  return text;
}

/** The `lang` and `dir` a block of converted Uyghur text should carry. */
export function scriptAttributes(script: UyghurScript): { lang: string; dir: "rtl" | "ltr" } {
  if (script === "latin") return { lang: "ug-Latn", dir: "ltr" };
  if (script === "cyrillic") return { lang: "ug-Cyrl", dir: "ltr" };
  return { lang: "ug", dir: "rtl" };
}
