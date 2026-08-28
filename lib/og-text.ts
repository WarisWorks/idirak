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
const LATIN_STRONG = /[A-Za-zÀ-ɏ]/;

export function containsArabicScript(text: string): boolean {
  return ARABIC_SCRIPT.test(text);
}

/**
 * The paragraph's base direction, taken from its first strong character — the
 * same rule the bidi algorithm uses, and what decides which end of the line a
 * mixed-script name anchors to.
 *
 * `OCR - تېكىست ئاجرىتىش` opens with Latin, so a browser anchors `OCR` on the
 * left. `كىرىپتو بازار Crypto` opens with Arabic, so the Uyghur words sit on
 * the right. Text with no strong character either way is treated as LTR.
 */
export function baseDirection(text: string): "ltr" | "rtl" {
  for (const character of text) {
    if (ARABIC_SCRIPT.test(character)) return "rtl";
    if (LATIN_STRONG.test(character)) return "ltr";
  }
  return "ltr";
}

/**
 * Word order as Satori must receive it to display `text` the way a browser
 * would.
 *
 * Only an RTL-based string needs compensating: Satori lays runs out left to
 * right, so reversing its words restores the visual order a browser produces.
 * An LTR-based string — a Latin name, or a mixed name that opens with Latin —
 * already matches, and reversing it would be the bug rather than the fix.
 */
export function orderForSatori(text: string): string {
  const trimmed = text.trim();
  if (baseDirection(trimmed) !== "rtl") return trimmed;

  const words = trimmed.split(/\s+/);
  if (words.length < 2) return trimmed;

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
