"use client";

/**
 * Browser side of the /news reactions. The counts live in the Cloudflare
 * Worker `idirak-news-reactions` (D1); see workers/news-reactions/README.md.
 * Nothing here is secret: the endpoint is public and rate limited.
 */

import { useCallback, useEffect, useState } from "react";

export const NEWS_REACTIONS_URL =
  process.env.NEXT_PUBLIC_NEWS_REACTIONS_URL ??
  "https://idirak-news-reactions.warisruzi.workers.dev";

export const REACTIONS = [
  { key: "like", emoji: "👍", label: "ياقتۇردۇم" },
  { key: "love", emoji: "❤️", label: "ياخشى كۆردۈم" },
  { key: "fire", emoji: "🔥", label: "قىزىق" },
  { key: "idea", emoji: "💡", label: "پايدىلىق" },
] as const;

export type ReactionKey = (typeof REACTIONS)[number]["key"];
export type ReactionCounts = Record<ReactionKey, number>;

const VISITOR_KEY = "idirak-news-visitor";
const REACTED_KEY = "idirak-news-reacted";

export function emptyCounts(): ReactionCounts {
  return { like: 0, love: 0, fire: 0, idea: 0 };
}

export function totalReactions(counts: ReactionCounts | undefined) {
  return counts ? REACTIONS.reduce((sum, { key }) => sum + (counts[key] ?? 0), 0) : 0;
}

function visitorId() {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

function readReacted(): Record<string, ReactionKey[]> {
  try {
    return JSON.parse(localStorage.getItem(REACTED_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function writeReacted(slug: string, keys: ReactionKey[]) {
  try {
    const all = readReacted();
    all[slug] = keys;
    localStorage.setItem(REACTED_KEY, JSON.stringify(all));
  } catch {
    // Private mode: the server still refuses a second reaction from this id.
  }
}

/** Counts for many posts in one request (the index page). */
export function useReactionCounts(slugs: string[]) {
  const [counts, setCounts] = useState<Record<string, ReactionCounts>>({});
  const key = slugs.join(",");
  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`${NEWS_REACTIONS_URL}/reactions?slugs=${encodeURIComponent(key)}`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => body?.counts && setCounts(body.counts))
      .catch(() => {});
    return () => controller.abort();
  }, [key]);
  return counts;
}

/** Counts and this visitor's own reactions for one post, with a toggle. */
export function usePostReactions(slug: string) {
  const counts = useReactionCounts([slug])[slug];
  const [local, setLocal] = useState<ReactionCounts | null>(null);
  const [mine, setMine] = useState<ReactionKey[]>([]);
  const [pending, setPending] = useState<ReactionKey | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setMine(readReacted()[slug] ?? []);
  }, [slug]);

  const toggle = useCallback(
    async (reaction: ReactionKey) => {
      if (pending) return;
      const reacted = mine.includes(reaction);
      const base = local ?? counts ?? emptyCounts();
      // Optimistic: show the change at once, settle on the server's numbers.
      setLocal({ ...base, [reaction]: Math.max(0, base[reaction] + (reacted ? -1 : 1)) });
      const nextMine = reacted ? mine.filter((key) => key !== reaction) : [...mine, reaction];
      setMine(nextMine);
      setPending(reaction);
      setError(false);
      try {
        const response = await fetch(`${NEWS_REACTIONS_URL}/reactions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug,
            emoji: reaction,
            visitor: visitorId(),
            action: reacted ? "remove" : "add",
          }),
        });
        if (!response.ok) throw new Error(String(response.status));
        const body = await response.json();
        setLocal(body.counts);
        writeReacted(slug, nextMine);
      } catch {
        setLocal(base);
        setMine(mine);
        setError(true);
      } finally {
        setPending(null);
      }
    },
    [counts, local, mine, pending, slug],
  );

  return { counts: local ?? counts ?? emptyCounts(), loaded: Boolean(local ?? counts), mine, pending, error, toggle };
}
