import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { Grid2x2 } from "lucide-react";
import {
  categoryRegistry,
  categoryToolCount,
  getCategory,
} from "@/lib/categories";
import { orderForSatori, uyghurNameFontSize } from "@/lib/og-text";
import {
  ACCENT,
  GROUND,
  INK,
  MUTED,
  OG_BACKGROUND_IMAGE,
  OG_CONTENT_TYPE,
  OG_SIZE,
  RULE,
  SURFACE,
  ogFonts,
} from "@/lib/og-theme";

/**
 * Per-category social preview image.
 *
 * The same file convention as the project cards, so `/tools/category/<slug>`
 * gets its own picture, named by that page's metadata for `og:image` and
 * `twitter:image` alike — and a category that appears because a project was
 * added to it is covered automatically, since the registry derives categories
 * from the projects themselves.
 *
 * Deliberately the same layout as the project card: these are seen side by
 * side when someone shares a few Idirak links.
 */

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
// No `alt` export: a single string here would describe all 22 cards the same
// way. page.tsx names this image in its metadata and supplies alt text built
// from the category, so each card is described by its own name and size.

/** One image per category, pre-rendered alongside the category pages. */
export function generateStaticParams() {
  return categoryRegistry.map((category) => ({ slug: category.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryOpengraphImage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);

  // An unknown slug has no image, the same way it has no page.
  if (!category) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: GROUND,
          backgroundImage: OG_BACKGROUND_IMAGE,
          padding: "60px 72px",
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 24,
              backgroundColor: SURFACE,
              border: `1px solid ${RULE}`,
            }}
          >
            <Grid2x2 width={44} height={44} color={ACCENT} strokeWidth={1.7} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 27, letterSpacing: 9, fontWeight: 600 }}>
              IDIRAK
            </div>
            <div style={{ fontSize: 19, letterSpacing: 3, color: MUTED }}>
              UYGHUR AI ECOSYSTEM
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            maxWidth: 1056,
          }}
        >
          {/*
            Uyghur label leads, matching the project card. `orderForSatori`
            compensates for Satori laying every run out left to right, and the
            size steps down so the label never wraps — see lib/og-text.ts.
          */}
          <div
            style={{
              display: "flex",
              fontFamily: "Alkatip",
              fontSize: uyghurNameFontSize(category.label.uy),
              lineHeight: 1.3,
              color: INK,
              whiteSpace: "nowrap",
            }}
          >
            {orderForSatori(category.label.uy)}
          </div>
          <div
            style={{ display: "flex", fontSize: 46, color: MUTED, marginTop: 10 }}
          >
            {category.label.en}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            borderTop: `1px solid ${RULE}`,
            paddingTop: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: ACCENT,
              backgroundColor: SURFACE,
              border: `1px solid ${RULE}`,
              borderRadius: 999,
              padding: "10px 24px",
            }}
          >
            {categoryToolCount(category)}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: MUTED }}>
            idirak.com
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
