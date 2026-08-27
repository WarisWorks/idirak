/**
 * Text ordering workaround for Satori, the renderer behind `next/og`.
 *
 * Satori does not implement the bidirectional algorithm: it lays every run out
 * left-to-right, so a multi-word Uyghur name comes out with its words in
 * reverse order. Verified against Chromium rendering the same string in the
 * same font — Chromium puts `ئۇيغۇر` rightmost, Satori puts it leftmost — and
 * neither `dir="rtl"` nor `direction: rtl` changes Satori's output.
 *
 * Reversing the words before handing them over restores the visual order.
 * A string with no Arabic script is left alone, so a Latin name such as
 * "Power QR" is not turned into "QR Power".
 *
 * This is only for images. The site itself renders in a browser, which handles
 * bidi properly, so nothing here touches page text.
 */

const ARABIC_SCRIPT = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;

export function containsArabicScript(text: string): boolean {
  return ARABIC_SCRIPT.test(text);
}

/**
 * Word order as Satori must receive it to display `text` the way a browser
 * would. Single-word and Latin-only strings are returned unchanged.
 */
export function orderForSatori(text: string): string {
  if (!containsArabicScript(text)) return text;

  const words = text.trim().split(/\s+/);
  if (words.length < 2) return text.trim();

  return words.reverse().join(" ");
}

/**
 * Font size for a project's Uyghur name on a 1200x630 card.
 *
 * The name must never wrap. `orderForSatori` reverses the words to compensate
 * for Satori's left-to-right layout, and that only produces the right result
 * on a single line: once the text wraps, the words land on the wrong rows.
 * Sizes were checked against the longest names in the registry inside the
 * card's 1056px text column.
 */
export function uyghurNameFontSize(name: string): number {
  const length = name.trim().length;
  if (length <= 10) return 92;
  if (length <= 16) return 84;
  if (length <= 20) return 78;
  return 72;
}
