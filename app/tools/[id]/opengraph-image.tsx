import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { tools } from "@/lib/constants";
import { getCategoryLabel } from "@/lib/categories";
import { orderForSatori, uyghurNameFontSize } from "@/lib/og-text";

/**
 * Per-project social preview image.
 *
 * Next's file convention turns this into `/tools/<id>/opengraph-image`, and
 * wires it into both `og:image` and `twitter:image` for that page — so a new
 * project gets its own preview with no extra work, as long as page.tsx does
 * not override `openGraph.images`.
 *
 * The font is read from disk rather than fetched, so a build needs no network.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Idirak project";

/** One image per project, pre-rendered alongside the tool pages. */
export function generateStaticParams() {
  return tools.map((tool) => ({ id: String(tool.id) }));
}

// Read once per process: 88 images should not re-read the same file 88 times.
const uyghurFont = fs.readFileSync(
  path.join(process.cwd(), "public/fonts/alkatip-basma.ttf"),
);

// The site's own dark palette, from app/globals.css.
const INK = "#F7F8FB";
const MUTED = "#9BA5B7";
const GROUND = "#07080D";
const SURFACE = "#111621";
const ACCENT = "#7C5CFF";
const RULE = "#202633";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OpengraphImage({ params }: Props) {
  const { id } = await params;
  const tool = tools.find((entry) => String(entry.id) === id);

  // An unknown id has no image, the same way it has no page.
  if (!tool) notFound();

  const Icon = tool.icon;
  const category = getCategoryLabel(tool.category.key, tool.category.label);
  const host = new URL(tool.url).hostname;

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
          // A gradient rather than a shape: Satori has no blur, so a circle
          // would render as a hard edge.
          backgroundImage:
            "radial-gradient(1000px 620px at 88% -12%, rgba(124,92,255,0.30), rgba(7,8,13,0) 62%)",
          padding: "60px 72px",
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
              background: SURFACE,
              border: `1px solid ${RULE}`,
            }}
          >
            <Icon width={44} height={44} color={ACCENT} strokeWidth={1.7} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                fontSize: 27,
                letterSpacing: 9,
                color: INK,
                fontWeight: 600,
              }}
            >
              IDIRAK
            </div>
            <div style={{ fontSize: 22, letterSpacing: 3, color: MUTED }}>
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
            Uyghur name leads: it is the name most of the audience reads.
            `orderForSatori` compensates for Satori laying every run out
            left-to-right — see lib/og-text.ts.
          */}
          <div
            style={{
              display: "flex",
              fontFamily: "Alkatip",
              fontSize: uyghurNameFontSize(tool.name.uy),
              lineHeight: 1.3,
              color: INK,
              // Never wrap: the reversal above only reads correctly on one line.
              whiteSpace: "nowrap",
            }}
          >
            {orderForSatori(tool.name.uy)}
          </div>
          <div style={{ display: "flex", fontSize: 46, color: MUTED, marginTop: 10 }}>
            {tool.name.en}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            borderTop: `1px solid ${RULE}`,
            paddingTop: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: ACCENT,
              background: SURFACE,
              border: `1px solid ${RULE}`,
              borderRadius: 999,
              padding: "10px 24px",
            }}
          >
            {category.en}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: MUTED }}>
            {host}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Alkatip",
          data: uyghurFont as unknown as ArrayBuffer,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
