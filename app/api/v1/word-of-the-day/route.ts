import { publicJson } from "@/lib/api/public-json";
import { glossaryAnchorPath, glossaryWords, tokyoDay, wordForDay, wordPath } from "@/lib/glossary-words";
import { absoluteUrl } from "@/lib/seo";

// The answer depends on the date, so it is computed per request (and cached below).
export const dynamic = "force-dynamic";

/** Seconds until the next midnight in Tokyo, when the word changes. */
function secondsUntilTokyoMidnight(now = new Date()) {
  const tokyo = new Date(now.getTime() + 9 * 3_600_000);
  const nextMidnight = Date.UTC(tokyo.getUTCFullYear(), tokyo.getUTCMonth(), tokyo.getUTCDate() + 1) - 9 * 3_600_000;
  return Math.max(60, Math.floor((nextMidnight - now.getTime()) / 1000));
}

/** Today's word, or the word for ?date=YYYY-MM-DD. */
export function GET(request: Request) {
  const asked = new URL(request.url).searchParams.get("date");
  if (asked !== null && !/^\d{4}-\d{2}-\d{2}$/.test(asked)) {
    return Response.json(
      { error: "date must be YYYY-MM-DD" },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*" } },
    );
  }
  const date = asked ?? tokyoDay();
  const word = wordForDay(date, glossaryWords);
  const ttl = asked ? 86_400 : secondsUntilTokyoMidnight();
  return publicJson(
    {
      date,
      word: {
        ...word,
        url: absoluteUrl(glossaryAnchorPath(word)),
        shareUrl: absoluteUrl(wordPath(word)),
      },
    },
    { maxAge: Math.min(ttl, 3600), sMaxAge: ttl },
  );
}
