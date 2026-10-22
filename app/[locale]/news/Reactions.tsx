"use client";

import { REACTIONS, usePostReactions } from "@/lib/news-reactions";

export default function Reactions({ slug }: { slug: string }) {
  const { counts, loaded, mine, pending, error, toggle } = usePostReactions(slug);

  return (
    <section
      aria-labelledby="news-reactions"
      className="rounded-2xl border border-n-1/10 bg-n-7/40 p-5 md:p-6"
    >
      <h2 id="news-reactions" className="font-uyghur text-base font-semibold text-n-1">
        بۇ خەۋەر سىزگە قانداق تەسىر بەردى؟
      </h2>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {REACTIONS.map(({ key, emoji, label }) => {
          const active = mine.includes(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggle(key)}
              aria-pressed={active}
              aria-label={`${label}: ${counts[key]}`}
              disabled={pending === key}
              className={`group inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 font-uyghur text-sm transition-all active:scale-95 ${
                active
                  ? "border-color-1/60 bg-color-1/15 text-n-1 shadow-[0_0_0_3px_rgb(var(--accent-violet)/0.12)]"
                  : "border-n-1/10 bg-n-8/40 text-n-3 hover:border-color-1/40 hover:text-n-1"
              }`}
            >
              <span aria-hidden className="text-lg leading-none transition-transform group-hover:scale-110">
                {emoji}
              </span>
              <span>{label}</span>
              <span
                dir="ltr"
                className={`min-w-[1.25rem] rounded-full px-1.5 text-center font-code text-xs tabular-nums ${
                  active ? "bg-color-1/25 text-n-1" : "bg-n-1/5 text-n-3"
                } ${loaded ? "" : "opacity-40"}`}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] font-uyghur text-xs text-n-4">
        {error ? "ئىنكاسىڭىز ساقلانمىدى، سەل تۇرۇپ قايتا سىناڭ." : ""}
      </p>
    </section>
  );
}
