import fs from "node:fs";
import path from "node:path";

/**
 * Shared ingredients for the generated social cards.
 *
 * The project cards and the category cards are meant to read as one set, so
 * the palette and the font live here rather than being copied into each route
 * where they could drift apart.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// The site's own dark palette, from app/globals.css.
export const INK = "#F7F8FB";
export const MUTED = "#9BA5B7";
export const GROUND = "#07080D";
export const SURFACE = "#111621";
export const ACCENT = "#7C5CFF";
export const RULE = "#202633";

/**
 * A gradient rather than a shape: Satori has no blur, so a circle would render
 * as a hard edge.
 */
export const OG_BACKGROUND_IMAGE =
  "radial-gradient(1000px 620px at 88% -12%, rgba(124,92,255,0.30), rgba(7,8,13,0) 62%)";

/**
 * Read once per process: a build renders more than a hundred cards and should
 * not re-read the same file for each one. Read from disk rather than fetched,
 * so a build needs no network.
 */
export const uyghurFont = fs.readFileSync(
  path.join(process.cwd(), "public/fonts/noto-naskh-arabic-card-400.ttf"),
);

/** The font list every card hands to ImageResponse. */
export const ogFonts = [
  {
    name: "Uyghur",
    data: uyghurFont as unknown as ArrayBuffer,
    weight: 400 as const,
    style: "normal" as const,
  },
];
