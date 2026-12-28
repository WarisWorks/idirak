import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { NEWS_CATEGORIES, formatUyghurDate, getNewsPost, getNewsPosts } from "@/lib/news";
import { visualUyghurLine } from "@/lib/og-shape";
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
 * Share card for one news post: the Uyghur headline in Noto Naskh Arabic, the
 * category and date, and the Idirak mark. Next serves it as the post's
 * og:image and twitter:image.
 *
 * Satori neither orders nor (for words with ە) shapes Uyghur correctly, so the
 * headline is wrapped here and each line is shaped and put into visual order
 * by lib/og-shape.ts, then drawn as its own row.
 */

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Idirak IT news";

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

/** Greedy line breaking by character count; the last line gets an ellipsis if cut. */
function headlineLines(title: string, perLine: number, maxLines: number) {
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > perLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1]}…`;
    return kept;
  }
  return lines;
}

function headlineStyle(title: string) {
  const length = title.length;
  if (length <= 28) return { fontSize: 84, perLine: 24 };
  if (length <= 56) return { fontSize: 70, perLine: 28 };
  return { fontSize: 60, perLine: 33 };
}

export default async function NewsOpengraphImage({ params }: Props) {
  const { slug } = await params;
  const post = getNewsPost(decodeURIComponent(slug));
  if (!post) notFound();

  const { fontSize, perLine } = headlineStyle(post.title);
  // Balance the rows instead of leaving one word alone on the last line.
  const rows = Math.min(3, Math.ceil(post.title.length / perLine));
  const balanced = Math.min(perLine + 4, Math.ceil(post.title.length / rows) + 4);
  const lines = headlineLines(post.title, balanced, 3);
  const category = NEWS_CATEGORIES[post.category];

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
          padding: "56px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 18,
                background: SURFACE,
                border: `1px solid ${RULE}`,
                color: ACCENT,
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              i
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 25, letterSpacing: 8, color: INK, fontWeight: 600 }}>
                IDIRAK
              </div>
              <div style={{ fontSize: 19, letterSpacing: 4, color: MUTED }}>IT NEWS</div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 30,
              color: ACCENT,
              background: SURFACE,
              border: `1px solid ${RULE}`,
              borderRadius: 999,
              padding: "8px 26px",
            }}
          >
            <span style={{ fontFamily: "Uyghur" }}>{visualUyghurLine(category.uy)}</span>
            <span style={{ color: MUTED, fontSize: 22 }}>{category.en}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          {lines.map((line, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                fontFamily: "Uyghur",
                fontSize,
                lineHeight: 1.45,
                color: INK,
                whiteSpace: "nowrap",
              }}
            >
              {visualUyghurLine(line)}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${RULE}`,
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: MUTED }}>idirak.com/news</div>
          <div style={{ display: "flex", fontFamily: "Uyghur", fontSize: 28, color: MUTED }}>
            {visualUyghurLine(formatUyghurDate(post.date))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
