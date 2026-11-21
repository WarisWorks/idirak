import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getWord, glossaryWords } from "@/lib/glossary-words";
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
 * Share card for one glossary word: the Uyghur term large, the English term
 * under it, and the definition. Like the news cards, each Uyghur line is
 * shaped and put into visual order by lib/og-shape.ts, which Satori cannot do.
 */

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Uyghur tech word of the day — Idirak";

export function generateStaticParams() {
  return glossaryWords.map((word) => ({ id: word.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

/** Greedy line breaking by character count, with an ellipsis if cut. */
function wrap(text: string, perLine: number, maxLines: number) {
  const lines: string[] = [];
  let current = "";
  for (const word of text.trim().split(/\s+/)) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > perLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1]}…`;
  return kept;
}

export default async function WordOpengraphImage({ params }: Props) {
  const { id } = await params;
  const word = getWord(decodeURIComponent(id));
  if (!word) notFound();

  const termLines = wrap(word.uy, 24, 2);
  // A two-line term gets a smaller size so it keeps clear of the header row.
  const termSize = termLines.length > 1 ? 68 : word.uy.length <= 14 ? 104 : 84;
  const definition = wrap(word.definition, 52, 2);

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
          padding: "52px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 25, letterSpacing: 8, color: INK, fontWeight: 600 }}>IDIRAK</div>
            <div style={{ fontSize: 19, letterSpacing: 4, color: MUTED }}>WORD OF THE DAY</div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Alkatip",
              fontSize: 30,
              color: ACCENT,
              background: SURFACE,
              border: `1px solid ${RULE}`,
              borderRadius: 999,
              padding: "8px 28px",
            }}
          >
            {visualUyghurLine("بۈگۈنكى ئاتالغۇ")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          {termLines.map((line, index) => (
            <div
              key={index}
              style={{ display: "flex", fontFamily: "Alkatip", fontSize: termSize, lineHeight: 1.35, color: INK, whiteSpace: "nowrap" }}
            >
              {visualUyghurLine(line)}
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 10, fontSize: 40, color: ACCENT, fontWeight: 600 }}>{word.en}</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginTop: 26 }}>
            {definition.map((line, index) => (
              <div
                key={index}
                style={{ display: "flex", fontFamily: "Alkatip", fontSize: 32, lineHeight: 1.6, color: MUTED, whiteSpace: "nowrap" }}
              >
                {visualUyghurLine(line)}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${RULE}`,
            paddingTop: 20,
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: MUTED }}>idirak.com/word</div>
          <div style={{ display: "flex", fontFamily: "Alkatip", fontSize: 26, color: MUTED }}>
            {visualUyghurLine(word.topic)}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
