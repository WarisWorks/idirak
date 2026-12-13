"use client";

import Link from "@/components/ui/SiteLink";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Eye, X } from "lucide-react";
import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/news-meta";
import type { NewsCard } from "@/lib/news";
import { REACTIONS, totalReactions, useReactionCounts, type ReactionCounts } from "@/lib/news-reactions";
import { bindFocusTrap } from "@/lib/focus-trap";
import { CategoryTag, MetaDot, NewsDate, ReadingTime, newsPostPath } from "./NewsParts";

type Filter = "all" | NewsCategory;

function ReactionSummary({ counts }: { counts?: ReactionCounts }) {
  const total = totalReactions(counts);
  if (!counts || total === 0) return null;
  const shown = REACTIONS.filter(({ key }) => counts[key] > 0).slice(0, 3);
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-n-3" aria-label={`${total} ئىنكاس`}>
      <span aria-hidden className="tracking-tighter">
        {shown.map(({ emoji }) => emoji).join("")}
      </span>
      <span dir="ltr" className="font-code text-xs tabular-nums">
        {total}
      </span>
    </span>
  );
}

function CardMeta({ post, counts }: { post: NewsCard; counts?: ReactionCounts }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <CategoryTag category={post.category} />
      <NewsDate date={post.date} />
      <MetaDot />
      <ReadingTime minutes={post.minutes} />
      <ReactionSummary counts={counts} />
    </div>
  );
}

function PreviewModal({ post, onClose }: { post: NewsCard; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const release = bindFocusTrap({
      containers: [dialogRef.current],
      initialFocus: closeRef.current,
      onEscape: onClose,
    });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      release();
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-n-8/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-preview-title"
        dir="rtl"
        lang="ug"
        onClick={(event) => event.stopPropagation()}
        className="news-preview-in max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-n-1/10 bg-n-8 p-6 shadow-2xl sm:rounded-3xl md:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <CategoryTag category={post.category} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="تاقاش"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-n-1/10 text-n-3 transition-colors hover:text-n-1"
          >
            <X size={18} aria-hidden />
          </button>
        </div>
        <h2 id="news-preview-title" className="font-uyghur text-2xl font-semibold leading-[1.7] text-n-1">
          {post.title}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <NewsDate date={post.date} />
          <MetaDot />
          <ReadingTime minutes={post.minutes} />
        </div>
        <p className="mt-5 border-s-2 border-color-1/60 ps-4 font-uyghur text-lg leading-[2] text-n-2">
          {post.summary}
        </p>
        <p className="mt-5 font-uyghur leading-[2.1] text-n-3">{post.preview}</p>
        <Link
          href={newsPostPath(post.slug)}
          className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-color-1 px-6 py-2.5 font-uyghur text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          تولۇق ئوقۇش
          <ArrowLeft size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function PreviewButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-n-1/10 bg-n-8/40 px-3.5 py-1.5 font-uyghur text-xs text-n-3 transition-colors hover:border-color-1/40 hover:text-n-1"
    >
      <Eye size={14} aria-hidden />
      ئالدىن كۆرۈش
    </button>
  );
}

/** Desktop only: a short hover shows the preview beside the card. */
function useHoverPreview() {
  const [hovered, setHovered] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const canHover = useRef(false);
  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    return () => window.clearTimeout(timer.current);
  }, []);
  return {
    hovered,
    bind: (slug: string) => ({
      onMouseEnter: () => {
        if (!canHover.current) return;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setHovered(slug), 550);
      },
      onMouseLeave: () => {
        window.clearTimeout(timer.current);
        setHovered((current) => (current === slug ? null : current));
      },
    }),
  };
}

function HoverPreview({ post }: { post: NewsCard }) {
  return (
    <div
      aria-hidden
      className="news-preview-in pointer-events-none absolute inset-x-4 top-full z-20 mt-2 hidden rounded-2xl border border-color-1/30 bg-n-8/95 p-5 shadow-2xl backdrop-blur-xl lg:block"
    >
      <p className="font-uyghur text-sm leading-[2] text-n-2">{post.preview}</p>
    </div>
  );
}

export default function NewsIndex({ posts }: { posts: NewsCard[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [preview, setPreview] = useState<NewsCard | null>(null);
  const counts = useReactionCounts(posts.map((post) => post.slug));
  const { hovered, bind } = useHoverPreview();
  const closePreview = useCallback(() => setPreview(null), []);

  const categories = useMemo(
    () =>
      (Object.keys(NEWS_CATEGORIES) as NewsCategory[]).map((key) => ({
        key,
        count: posts.filter((post) => post.category === key).length,
      })),
    [posts],
  );
  const visible = filter === "all" ? posts : posts.filter((post) => post.category === filter);
  const [featured, ...rest] = visible;

  const chip = (key: Filter, label: string, count: number) => (
    <button
      key={key}
      type="button"
      onClick={() => setFilter(key)}
      aria-pressed={filter === key}
      disabled={count === 0}
      className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 font-uyghur text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        filter === key
          ? "border-color-1/60 bg-color-1/15 text-n-1"
          : "border-n-1/10 bg-n-7/40 text-n-3 hover:border-color-1/40 hover:text-n-1"
      }`}
    >
      {label}
      <span dir="ltr" className="font-code text-[0.7rem] tabular-nums opacity-70">
        {count}
      </span>
    </button>
  );

  return (
    <>
      <div
        role="group"
        aria-label="تۈر بويىچە سۈزۈش"
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
      >
        {chip("all", "ھەممىسى", posts.length)}
        {categories.map(({ key, count }) => chip(key, NEWS_CATEGORIES[key].uy, count))}
      </div>

      {!featured ? (
        <p className="rounded-2xl border border-dashed border-n-1/15 p-10 text-center font-uyghur text-n-3">
          بۇ تۈردە تېخى خەۋەر يوق.
        </p>
      ) : (
        <>
          <article
            {...bind(featured.slug)}
            className="group relative overflow-visible rounded-3xl border border-n-1/10 bg-gradient-to-bl from-color-1/15 via-n-7/50 to-n-7/30 p-6 transition-colors hover:border-color-1/40 md:p-10"
          >
            <span className="mb-5 inline-flex items-center gap-2 font-uyghur text-xs font-semibold text-color-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-color-1" aria-hidden />
              ئەڭ يېڭى خەۋەر
            </span>
            <h2 className="font-uyghur text-2xl font-semibold leading-[1.65] text-n-1 md:text-[2.15rem]">
              <Link
                href={newsPostPath(featured.slug)}
                className="after:absolute after:inset-0 after:rounded-3xl group-hover:text-color-1"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-3xl font-uyghur text-lg leading-[2] text-n-3">{featured.summary}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <CardMeta post={featured} counts={counts[featured.slug]} />
              <PreviewButton onClick={() => setPreview(featured)} />
            </div>
            {hovered === featured.slug ? <HoverPreview post={featured} /> : null}
          </article>

          {rest.length ? (
            <ol className="mt-6 grid gap-5 md:grid-cols-2">
              {rest.map((post) => (
                <li key={post.slug}>
                  <article
                    {...bind(post.slug)}
                    className="group relative flex h-full flex-col rounded-2xl border border-n-1/10 bg-n-7/40 p-6 transition-colors hover:border-color-1/40"
                  >
                    <CardMeta post={post} counts={counts[post.slug]} />
                    <h3 className="mt-4 font-uyghur text-xl font-semibold leading-[1.75] text-n-1">
                      <Link
                        href={newsPostPath(post.slug)}
                        className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-color-1"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 font-uyghur leading-[2] text-n-3">{post.summary}</p>
                    <div className="mt-auto pt-5">
                      <PreviewButton onClick={() => setPreview(post)} />
                    </div>
                    {hovered === post.slug ? <HoverPreview post={post} /> : null}
                  </article>
                </li>
              ))}
            </ol>
          ) : null}
        </>
      )}

      {preview ? <PreviewModal post={preview} onClose={closePreview} /> : null}
    </>
  );
}
