/**
 * Uyghur text for Satori (next/og), shaped and ordered by hand.
 *
 * Satori's shaper (opentype.js) only treats U+0600–U+06D2 and U+06FA–U+06FF
 * as Arabic, so a word containing ە (U+06D5) — common in Uyghur — is cut
 * apart, its letters lose their joins and the pieces land in the wrong order.
 * lib/og-text.ts's word reversal cannot fix that.
 *
 * Here each letter is replaced by its contextual presentation form
 * (isolated / final / initial / medial, which Noto Naskh Arabic maps), and every
 * run is put into visual left-to-right order: the words of a line reversed,
 * the letters of each Arabic run reversed, Latin and digit runs left as they
 * are. Satori then only has to draw the glyphs left to right.
 *
 * Image text only — the site itself is rendered by browsers, which shape and
 * order Uyghur correctly.
 */

type Forms = readonly [isol: number, fina: number, init?: number, medi?: number];

// Right-joining letters have only isolated and final forms.
const FORMS: Readonly<Record<number, Forms>> = {
  0x0621: [0xfe80, 0xfe80],
  0x0626: [0xfe89, 0xfe8a, 0xfe8b, 0xfe8c], // ئ
  0x0627: [0xfe8d, 0xfe8e], // ا
  0x0628: [0xfe8f, 0xfe90, 0xfe91, 0xfe92], // ب
  0x062a: [0xfe95, 0xfe96, 0xfe97, 0xfe98], // ت
  0x062c: [0xfe9d, 0xfe9e, 0xfe9f, 0xfea0], // ج
  0x062d: [0xfea1, 0xfea2, 0xfea3, 0xfea4], // ح
  0x062e: [0xfea5, 0xfea6, 0xfea7, 0xfea8], // خ
  0x062f: [0xfea9, 0xfeaa], // د
  0x0631: [0xfead, 0xfeae], // ر
  0x0632: [0xfeaf, 0xfeb0], // ز
  0x0633: [0xfeb1, 0xfeb2, 0xfeb3, 0xfeb4], // س
  0x0634: [0xfeb5, 0xfeb6, 0xfeb7, 0xfeb8], // ش
  0x0639: [0xfec9, 0xfeca, 0xfecb, 0xfecc], // ع
  0x063a: [0xfecd, 0xfece, 0xfecf, 0xfed0], // غ
  0x0641: [0xfed1, 0xfed2, 0xfed3, 0xfed4], // ف
  0x0642: [0xfed5, 0xfed6, 0xfed7, 0xfed8], // ق
  0x0643: [0xfed9, 0xfeda, 0xfedb, 0xfedc], // ك
  0x0644: [0xfedd, 0xfede, 0xfedf, 0xfee0], // ل
  0x0645: [0xfee1, 0xfee2, 0xfee3, 0xfee4], // م
  0x0646: [0xfee5, 0xfee6, 0xfee7, 0xfee8], // ن
  0x0648: [0xfeed, 0xfeee], // و
  0x0649: [0xfeef, 0xfef0, 0xfbe8, 0xfbe9], // ى (Uyghur initial/medial forms)
  0x064a: [0xfef1, 0xfef2, 0xfef3, 0xfef4], // ي
  0x067e: [0xfb56, 0xfb57, 0xfb58, 0xfb59], // پ
  0x0686: [0xfb7a, 0xfb7b, 0xfb7c, 0xfb7d], // چ
  0x0698: [0xfb8a, 0xfb8b], // ژ
  0x06ad: [0xfbd3, 0xfbd4, 0xfbd5, 0xfbd6], // ڭ
  0x06af: [0xfb92, 0xfb93, 0xfb94, 0xfb95], // گ
  0x06be: [0xfbaa, 0xfbab, 0xfbac, 0xfbad], // ھ
  0x06c6: [0xfbd9, 0xfbda], // ۆ
  0x06c7: [0xfbd7, 0xfbd8], // ۇ
  0x06c8: [0xfbdb, 0xfbdc], // ۈ
  0x06cb: [0xfbde, 0xfbdf], // ۋ
  0x06d0: [0xfbe4, 0xfbe5, 0xfbe6, 0xfbe7], // ې
  0x06d5: [0xfee9, 0xfeea], // ە
};

const LAM = 0x0644;
const ALEF = 0x0627;
const LAM_ALEF = { isol: 0xfefb, fina: 0xfefc };

const ARABIC = /[\u0600-\u06FF]/;
const LTR = /[A-Za-z0-9\u00C0-\u024F]/;

function joinsForward(code: number | undefined) {
  return code !== undefined && FORMS[code]?.[2] !== undefined;
}

function joinsBackward(code: number | undefined) {
  return code !== undefined && FORMS[code] !== undefined && code !== 0x0621;
}

/** Contextual forms for one run of Arabic letters, still in logical order. */
export function shapeArabicRun(run: string): string {
  const codes = [...run].map((char) => char.codePointAt(0)!);
  const out: number[] = [];
  for (let i = 0; i < codes.length; i += 1) {
    const code = codes[i];
    const forms = FORMS[code];
    if (!forms) {
      out.push(code);
      continue;
    }
    const joinedBefore = joinsForward(codes[i - 1]) && joinsBackward(code);

    if (code === LAM && codes[i + 1] === ALEF) {
      out.push(joinedBefore ? LAM_ALEF.fina : LAM_ALEF.isol);
      i += 1;
      continue;
    }

    const joinedAfter = joinsForward(code) && joinsBackward(codes[i + 1]);
    const [isol, fina, init, medi] = forms;
    out.push(
      joinedBefore && joinedAfter
        ? medi!
        : joinedBefore
          ? fina
          : joinedAfter
            ? init!
            : isol,
    );
  }
  return String.fromCodePoint(...out);
}

type Run = { kind: "arabic" | "ltr" | "neutral"; text: string };

function runsOf(word: string): Run[] {
  const runs: Run[] = [];
  for (const char of word) {
    const kind: Run["kind"] = ARABIC.test(char)
      ? "arabic"
      : LTR.test(char)
        ? "ltr"
        : // A dot or comma between digits stays inside the number (8.5.12).
          "neutral";
    const last = runs[runs.length - 1];
    if (last && last.kind === kind && kind !== "neutral") last.text += char;
    else runs.push({ kind, text: char });
  }
  // Glue "8" "." "5" back into one LTR run.
  const merged: Run[] = [];
  for (let i = 0; i < runs.length; i += 1) {
    const run = runs[i];
    const prev = merged[merged.length - 1];
    if (
      run.kind === "neutral" &&
      /^[.,:/]$/.test(run.text) &&
      prev?.kind === "ltr" &&
      runs[i + 1]?.kind === "ltr"
    ) {
      prev.text += run.text + runs[i + 1].text;
      i += 1;
      continue;
    }
    if (run.kind === "ltr" && prev?.kind === "ltr") {
      prev.text += run.text;
      continue;
    }
    merged.push(run);
  }
  return merged;
}

/**
 * One right-to-left line in the order Satori must draw it, left to right.
 * The line must not wrap: wrap it first, then pass each line here.
 */
export function visualUyghurLine(line: string): string {
  // Neighbouring words with no Arabic ("PHP 8.5.12") stay one left-to-right run.
  const tokens: string[] = [];
  for (const word of line.trim().split(/\s+/)) {
    const previous = tokens[tokens.length - 1];
    if (previous !== undefined && !ARABIC.test(word) && !ARABIC.test(previous) && LTR.test(word)) {
      tokens[tokens.length - 1] = `${previous} ${word}`;
    } else {
      tokens.push(word);
    }
  }
  return tokens
    .reverse()
    .map((word) =>
      !ARABIC.test(word)
        ? word
        : runsOf(word)
        .reverse()
        .map((run) =>
          run.kind === "arabic" ? [...shapeArabicRun(run.text)].reverse().join("") : run.text,
        )
        .join(""),
    )
    .join(" ");
}
