"use client";

import { useCallback, useEffect, useState } from "react";
import { parseNewsBody, NEWS_CATEGORIES, type NewsInline } from "@/lib/news-meta";
import { textToBlocks } from "@/lib/admin/article-text";
import type { ArticleBlock } from "@/lib/articles/content";

/**
 * The admin dashboard: write, edit and publish news posts and articles. Every
 * save is a commit to the site's GitHub repository made with the signed-in
 * owner's GitHub token (see app/api/admin). Vercel rebuilds the site from that
 * commit, exactly as it does for commits the publishing routines make.
 */

type Bilingual = { uy: string; en: string };

interface Me {
  configured: boolean;
  login: string | null;
  repo?: string;
  branch?: string;
}

interface NewsPost {
  slug: string;
  title: string;
  titleEn?: string;
  date: string;
  category: string;
  summary: string;
  summaryEn?: string;
  sources: string[];
  body: string;
}

interface ArticleMeta {
  id: string;
  title: Bilingual;
  description: Bilingual;
  category: Bilingual;
  icon: string;
  date: string;
  image: string;
  keywords?: string[];
  logo?: string;
  showEnglishTitle: boolean;
  updatedAt: string;
  [key: string]: unknown;
}

interface Faq {
  question: string;
  answer: string;
}

interface SaveResult {
  commitUrl: string;
  liveUrl?: string;
  indexNowUrls?: string[];
  draftFile?: string;
  baseRaw?: string;
  baseMeta?: ArticleMeta;
  imageBase64?: string;
}

const ICONS = ["brain", "cpu", "cloud", "code", "zap", "shield", "book", "globe", "database", "smartphone"];
const CATEGORIES: Bilingual[] = [
  { uy: "سۈنئىي ئىدراك", en: "AI" },
  { uy: "تېخنىكا", en: "Technology" },
  { uy: "قوللىنىشچان قوراللار", en: "Productivity" },
];

function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

class ApiError extends Error {
  problems: string[];
  status: number;
  constructor(message: string, status: number, problems: string[] = []) {
    super(message);
    this.status = status;
    this.problems = problems;
  }
}

async function api<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "same-origin",
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(data.error ?? `Request failed (${response.status})`, response.status, data.problems ?? []);
  return data as T;
}

// ───────────────────────────── shell ─────────────────────────────

export default function AdminApp() {
  const [me, setMe] = useState<Me | null>(null);
  const [tab, setTab] = useState<"news" | "articles">("news");
  const [editing, setEditing] = useState<
    | null
    | { kind: "news"; file?: string; draft?: boolean }
    | { kind: "article"; id?: string; draft?: boolean }
  >(null);
  // GitHub sign-in sends errors back as /admin?error=…
  const [signInError] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const error = new URLSearchParams(window.location.search).get("error");
    if (!error) return null;
    return error === "forbidden"
      ? "That GitHub account is not allowed to use this admin."
      : error === "state"
        ? "Sign-in expired or was interrupted. Please try again."
        : "GitHub sign-in failed. Please try again.";
  });

  useEffect(() => {
    if (window.location.search) window.history.replaceState(null, "", "/admin");
    api<Me>("/api/admin/me").then(setMe).catch(() => setMe({ configured: false, login: null }));
  }, []);

  if (!me) return <Centered>Loading…</Centered>;
  if (!me.configured) {
    return (
      <Centered>
        <h1 className="a-mb-2 a-text-xl a-font-bold">Idirak Admin</h1>
        <p className="a-opacity-80">The admin is not configured on this deployment yet (see docs/admin-dashboard.md).</p>
      </Centered>
    );
  }
  if (!me.login) {
    return (
      <Centered>
        <h1 className="a-mb-1 a-text-2xl a-font-bold">Idirak Admin</h1>
        <p className="admin-uy a-mb-6 a-opacity-80">ئىدراك باشقۇرۇش بېتى</p>
        {signInError && <p className="a-mb-4 a-rounded-lg a-bg-red-500-15 a-px-3 a-py-2 a-text-red-200">{signInError}</p>}
        {/* A full navigation: the sign-in route redirects to GitHub. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="admin-btn admin-btn-primary a-inline-block" href="/api/admin/auth/login">
          Sign in with GitHub
        </a>
      </Centered>
    );
  }

  const signOut = async () => {
    await api("/api/admin/auth/logout", {});
    window.location.href = "/admin";
  };

  return (
    <div className="a-mx-auto a-max-w-6xl a-px-4 a-py-6">
      <header className="a-mb-6 a-flex a-flex-wrap a-items-center a-justify-between a-gap-3 a-border-b a-border-white-10 a-pb-4">
        <div className="a-flex a-items-center a-gap-4">
          <button className="a-text-xl a-font-bold" onClick={() => setEditing(null)}>
            Idirak Admin
          </button>
          {!editing && (
            <nav className="a-flex a-gap-1">
              {(["news", "articles"] as const).map((name) => (
                <button
                  key={name}
                  className={`admin-btn ${tab === name ? "admin-btn-primary" : ""}`}
                  onClick={() => setTab(name)}
                >
                  {name === "news" ? "News" : "Articles"}
                </button>
              ))}
            </nav>
          )}
        </div>
        <div className="a-flex a-items-center a-gap-3 a-text-sm a-opacity-90">
          <span>
            {me.login} · {me.repo}@{me.branch}
          </span>
          <button className="admin-btn" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      {editing?.kind === "news" && (
        <NewsEditor key={`${editing.file ?? "new"}-${editing.draft}`} file={editing.file} draft={editing.draft} onClose={() => setEditing(null)} />
      )}
      {editing?.kind === "article" && (
        <ArticleEditor key={`${editing.id ?? "new"}-${editing.draft}`} id={editing.id} draft={editing.draft} onClose={() => setEditing(null)} />
      )}
      {!editing && tab === "news" && <NewsList onOpen={(file, draft) => setEditing({ kind: "news", file, draft })} />}
      {!editing && tab === "articles" && <ArticleList onOpen={(id, draft) => setEditing({ kind: "article", id, draft })} />}
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="a-flex a-min-h-screen a-flex-col a-items-center a-justify-center a-p-6 a-text-center">{children}</div>;
}

function ErrorBox({ error }: { error: ApiError | Error | null }) {
  if (!error) return null;
  const problems = error instanceof ApiError ? error.problems : [];
  return (
    <div className="a-mb-4 a-rounded-lg a-border a-border-red-400-40 a-bg-red-500-10 a-px-4 a-py-3 a-text-red-100">
      <p className="a-font-semibold">{error.message}</p>
      {problems.length > 0 && (
        <ul className="a-mt-1 a-list-disc a-pl-5 a-text-sm">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}
      {error instanceof ApiError && error.status === 401 && (
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a className="a-mt-2 a-inline-block a-underline" href="/api/admin/auth/login">
          Sign in again (your edits stay in this browser)
        </a>
      )}
    </div>
  );
}

// ───────────────────────────── lists ─────────────────────────────

function NewsList({ onOpen }: { onOpen: (file?: string, draft?: boolean) => void }) {
  const [data, setData] = useState<{ published: { file: string; date: string; slug: string }[]; drafts: { file: string; date: string; slug: string }[] } | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const load = useCallback(() => {
    api<typeof data>("/api/admin/news").then(setData).catch(setError);
  }, []);
  useEffect(load, [load]);

  const remove = async (file: string) => {
    if (!confirm(`Delete the draft ${file}?`)) return;
    try {
      await api("/api/admin/drafts/delete", { kind: "news", name: file });
      load();
    } catch (e) {
      setError(e as Error);
    }
  };

  return (
    <section>
      <div className="a-mb-4 a-flex a-items-center a-justify-between">
        <h2 className="a-text-lg a-font-bold">News</h2>
        <button className="admin-btn admin-btn-primary" onClick={() => onOpen()}>
          + New news post
        </button>
      </div>
      <ErrorBox error={error} />
      {!data && !error && <p className="a-opacity-70">Loading…</p>}
      {data && (
        <>
          <h3 className="a-mb-2 a-mt-4 a-font-semibold a-opacity-80">Drafts ({data.drafts.length})</h3>
          {data.drafts.length === 0 && <p className="a-text-sm a-opacity-60">No drafts.</p>}
          <ul className="a-divide-y a-divide-white-10">
            {data.drafts.map((item) => (
              <li key={item.file} className="a-flex a-items-center a-justify-between a-gap-2 a-py-2">
                <button className="a-text-left a-hover-underline" onClick={() => onOpen(item.file, true)}>
                  <span className="a-opacity-60">{item.date}</span> {item.slug}
                </button>
                <button className="admin-btn admin-btn-danger a-text-xs" onClick={() => remove(item.file)}>
                  Delete draft
                </button>
              </li>
            ))}
          </ul>
          <h3 className="a-mb-2 a-mt-6 a-font-semibold a-opacity-80">Published ({data.published.length})</h3>
          <ul className="a-divide-y a-divide-white-10">
            {data.published.map((item) => (
              <li key={item.file} className="a-flex a-items-center a-justify-between a-gap-2 a-py-2">
                <button className="a-text-left a-hover-underline" onClick={() => onOpen(item.file, false)}>
                  <span className="a-opacity-60">{item.date}</span> {item.slug}
                </button>
                <a className="a-text-xs a-opacity-60 a-hover-underline" href={`/news/${item.file.replace(/\.md$/, "")}`} target="_blank" rel="noreferrer">
                  view ↗
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function ArticleList({ onOpen }: { onOpen: (id?: string, draft?: boolean) => void }) {
  const [data, setData] = useState<{ published: { id: string; title: Bilingual; date: string; updatedAt?: string }[]; drafts: { id: string }[] } | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const load = useCallback(() => {
    api<typeof data>("/api/admin/articles").then(setData).catch(setError);
  }, []);
  useEffect(load, [load]);

  const remove = async (id: string) => {
    if (!confirm(`Delete the draft ${id}?`)) return;
    try {
      await api("/api/admin/drafts/delete", { kind: "article", name: `${id}.json` });
      load();
    } catch (e) {
      setError(e as Error);
    }
  };

  return (
    <section>
      <div className="a-mb-4 a-flex a-items-center a-justify-between">
        <h2 className="a-text-lg a-font-bold">Articles</h2>
        <button className="admin-btn admin-btn-primary" onClick={() => onOpen()}>
          + New article
        </button>
      </div>
      <ErrorBox error={error} />
      {!data && !error && <p className="a-opacity-70">Loading…</p>}
      {data && (
        <>
          <h3 className="a-mb-2 a-mt-4 a-font-semibold a-opacity-80">Drafts ({data.drafts.length})</h3>
          {data.drafts.length === 0 && <p className="a-text-sm a-opacity-60">No drafts.</p>}
          <ul className="a-divide-y a-divide-white-10">
            {data.drafts.map((item) => (
              <li key={item.id} className="a-flex a-items-center a-justify-between a-gap-2 a-py-2">
                <button className="a-text-left a-hover-underline" onClick={() => onOpen(item.id, true)}>
                  {item.id}
                </button>
                <button className="admin-btn admin-btn-danger a-text-xs" onClick={() => remove(item.id)}>
                  Delete draft
                </button>
              </li>
            ))}
          </ul>
          <h3 className="a-mb-2 a-mt-6 a-font-semibold a-opacity-80">Published ({data.published.length})</h3>
          <ul className="a-divide-y a-divide-white-10">
            {data.published.map((item) => (
              <li key={item.id} className="a-flex a-items-center a-justify-between a-gap-3 a-py-2">
                <button className="a-min-w-0 a-flex-1 a-text-right" onClick={() => onOpen(item.id, false)}>
                  <span className="admin-uy a-block a-truncate a-hover-underline">{item.title.uy}</span>
                  <span className="a-block a-truncate a-text-left a-text-xs a-opacity-60">
                    {item.date} · {item.id}
                  </span>
                </button>
                <a className="a-text-xs a-opacity-60 a-hover-underline" href={`/articles/${item.id}`} target="_blank" rel="noreferrer">
                  view ↗
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

// ─────────────────────────── shared bits ───────────────────────────

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="a-block">
      <span className="admin-label">{label}</span>
      {children}
      {hint && <span className="a-mt-1 a-block a-text-xs a-opacity-60">{hint}</span>}
    </label>
  );
}

/** Keeps an unsaved copy of the editor in this browser, so a lost session or tab does not lose work. */
function useLocalBackup<T>(key: string, value: T, ready: boolean) {
  const [backup, setBackup] = useState<T | null>(() => {
    try {
      const raw = typeof window === "undefined" ? null : localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or disabled
    }
  }, [key, value, ready]);
  const clear = useCallback(() => {
    localStorage.removeItem(key);
    setBackup(null);
  }, [key]);
  return { backup, clear, dismiss: () => setBackup(null) };
}

function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
}

function PublishStatus({ result, onDone }: { result: SaveResult; onDone: () => void }) {
  const [state, setState] = useState<"waiting" | "pinged" | "failed" | "gave-up">(result.indexNowUrls ? "waiting" : "pinged");
  const [detail, setDetail] = useState("");
  useEffect(() => {
    if (!result.indexNowUrls) return;
    let cancelled = false;
    let tries = 0;
    const tick = async () => {
      if (cancelled) return;
      tries += 1;
      try {
        const data = await api<{ live: boolean; submitted: boolean; error?: string; indexNowStatus?: number }>("/api/admin/indexnow", {
          urls: result.indexNowUrls,
        });
        if (data.live) {
          setState(data.submitted ? "pinged" : "failed");
          setDetail(data.error ?? (data.indexNowStatus ? `IndexNow answered ${data.indexNowStatus}` : ""));
          return;
        }
      } catch (error) {
        setDetail((error as Error).message);
      }
      if (tries >= 36) {
        setState("gave-up");
        return;
      }
      setTimeout(tick, 20_000);
    };
    const timer = setTimeout(tick, 15_000);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [result]);

  return (
    <div className="a-mb-4 a-rounded-lg a-border a-border-emerald-400-40 a-bg-emerald-500-10 a-px-4 a-py-3 a-text-emerald-50">
      <p className="a-font-semibold">{result.liveUrl ? "Published. Vercel is deploying it now (about 2–4 minutes)." : "Draft saved."}</p>
      <p className="a-mt-1 a-text-sm">
        <a className="a-underline" href={result.commitUrl} target="_blank" rel="noreferrer">
          View the commit on GitHub ↗
        </a>
        {result.liveUrl && (
          <>
            {" · "}
            <a className="a-underline" href={result.liveUrl} target="_blank" rel="noreferrer">
              {result.liveUrl}
            </a>
          </>
        )}
      </p>
      {result.indexNowUrls && (
        <p className="a-mt-1 a-text-sm a-opacity-90">
          {state === "waiting" && "Search engines (IndexNow) will be notified as soon as the page is live…"}
          {state === "pinged" && "Page is live and IndexNow (Bing and partners) was notified."}
          {state === "failed" && `Page is live, but IndexNow could not be notified. ${detail}`}
          {state === "gave-up" && "The page was not live after 12 minutes; check the Vercel deployment. IndexNow was not notified."}
        </p>
      )}
      {result.liveUrl && (
        <button className="admin-btn a-mt-2 a-text-sm" onClick={onDone}>
          Back to the list
        </button>
      )}
    </div>
  );
}

function Inline({ parts }: { parts: NewsInline[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.type === "strong" ? (
          <strong key={index}>{part.text}</strong>
        ) : part.type === "code" ? (
          <code key={index}>{part.text}</code>
        ) : part.type === "link" ? (
          <a key={index} href={part.href} target="_blank" rel="noreferrer">
            {part.text}
          </a>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

// ─────────────────────────── news editor ───────────────────────────

const EMPTY_NEWS: NewsPost = { slug: "", title: "", titleEn: "", date: today(), category: "ai", summary: "", summaryEn: "", sources: [], body: "" };

function NewsEditor({ file, draft, onClose }: { file?: string; draft?: boolean; onClose: () => void }) {
  const [post, setPost] = useState<NewsPost>(EMPTY_NEWS);
  const [sourcesText, setSourcesText] = useState("");
  const [loaded, setLoaded] = useState(!file);
  const [publishedFile, setPublishedFile] = useState<string | undefined>(draft ? undefined : file);
  const [draftFile, setDraftFile] = useState<string | undefined>(draft ? file : undefined);
  const [baseRaw, setBaseRaw] = useState<string | undefined>();
  const [error, setError] = useState<Error | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SaveResult | null>(null);
  const [dirty, setDirty] = useState(false);
  const [preview, setPreview] = useState(false);
  useUnsavedWarning(dirty);

  useEffect(() => {
    if (!file) return;
    api<{ post: NewsPost; raw: string; isPublished: boolean }>(`/api/admin/news/item?file=${encodeURIComponent(file)}${draft ? "&draft=1" : ""}`)
      .then(({ post: loadedPost, raw, isPublished }) => {
        // A draft of a post that is already live: publishing it updates that post.
        if (draft && isPublished) setPublishedFile(file);
        setPost({ ...EMPTY_NEWS, ...loadedPost, titleEn: loadedPost.titleEn ?? "", summaryEn: loadedPost.summaryEn ?? "" });
        setSourcesText(loadedPost.sources.join("\n"));
        if (!draft) setBaseRaw(raw);
        setLoaded(true);
      })
      .catch(setError);
  }, [file, draft]);

  // A published post's draft keeps the published slug, so publishing it updates that post.
  const backupKey = `idirak-admin:news:${file ?? "new"}:${draft ? "draft" : "live"}`;
  const snapshot = { post, sourcesText };
  const { backup, clear, dismiss } = useLocalBackup(backupKey, snapshot, loaded && dirty);

  const update = <K extends keyof NewsPost>(key: K, value: NewsPost[K]) => {
    setPost((current) => ({ ...current, [key]: value }));
    setDirty(true);
  };

  const save = async (mode: "draft" | "publish") => {
    if (mode === "publish" && !confirm(publishedFile ? "Publish these changes to the live post?" : "Publish this post on idirak.com now?")) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const sources = sourcesText.split(/\s*\n\s*/).map((line) => line.trim()).filter(Boolean);
      const saved = await api<SaveResult>("/api/admin/news", {
        post: { ...post, sources },
        mode,
        publishedFile,
        draftFile,
        baseRaw,
      });
      setResult(saved);
      setDirty(false);
      clear();
      if (mode === "draft") setDraftFile(saved.draftFile);
      else {
        setDraftFile(undefined);
        setPublishedFile(`${post.date}-${post.slug}.md`);
        setBaseRaw(undefined);
      }
    } catch (e) {
      setError(e as Error);
    } finally {
      setBusy(false);
    }
  };

  if (!loaded) return error ? <ErrorBox error={error} /> : <p className="a-opacity-70">Loading…</p>;
  const locked = Boolean(publishedFile);

  return (
    <section>
      <div className="a-mb-4 a-flex a-flex-wrap a-items-center a-justify-between a-gap-2">
        <h2 className="a-text-lg a-font-bold">
          {publishedFile ? "Edit published news" : draftFile ? "Edit news draft" : "New news post"}
        </h2>
        <button className="admin-btn" onClick={() => (!dirty || confirm("Leave without saving?")) && onClose()}>
          ← Back
        </button>
      </div>
      {backup && (
        <div className="a-mb-4 a-flex a-flex-wrap a-items-center a-gap-2 a-rounded-lg a-border a-border-amber-300-40 a-bg-amber-400-10 a-px-4 a-py-2 a-text-sm">
          This browser has unsaved edits for this post.
          <button
            className="admin-btn a-text-xs"
            onClick={() => {
              setPost(backup.post);
              setSourcesText(backup.sourcesText);
              setDirty(true);
              dismiss();
            }}
          >
            Restore them
          </button>
          <button className="admin-btn a-text-xs" onClick={clear}>
            Discard
          </button>
        </div>
      )}
      <ErrorBox error={error} />
      {result && <PublishStatus result={result} onDone={onClose} />}

      <div className="a-grid a-gap-4 a-md-grid-cols-3">
        <Field label="Date" hint={locked ? "Part of the URL; fixed once published." : "Publication day (Tokyo)."}>
          <input type="date" className="admin-input admin-ltr" value={post.date} disabled={locked} onChange={(e) => update("date", e.target.value)} />
        </Field>
        <Field label="Slug (English, for the URL)" hint={`/news/${post.date}-${post.slug || "short-english-slug"}`}>
          <input
            className="admin-input admin-ltr"
            value={post.slug}
            disabled={locked}
            placeholder="openai-new-model"
            onChange={(e) => update("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
          />
        </Field>
        <Field label="Category">
          <select className="admin-input" value={post.category} onChange={(e) => update("category", e.target.value)}>
            {Object.entries(NEWS_CATEGORIES).map(([key, label]) => (
              <option key={key} value={key}>
                {label.en} ({label.uy})
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="a-mt-4 a-grid a-gap-4 a-md-grid-cols-2">
        <Field label="Title — Uyghur (ماۋزۇ)" hint="One line, without straight double quotes. This also applies to drafts.">
          <input dir="rtl" className="admin-input admin-uy" value={post.title} onChange={(e) => update("title", e.target.value)} />
        </Field>
        <Field label="Title — English (optional, share cards)" hint="One line, without straight double quotes.">
          <input dir="ltr" className="admin-input admin-ltr" value={post.titleEn} onChange={(e) => update("titleEn", e.target.value)} />
        </Field>
        <Field label="Summary — Uyghur (قىسقىچە مەزمۇن)" hint="1–2 sentences on one line, without straight double quotes, including drafts. Text wraps automatically. Shown on /news and used as the meta description.">
          <textarea dir="rtl" rows={3} className="admin-input admin-uy" value={post.summary} onChange={(e) => update("summary", e.target.value)} />
        </Field>
        <Field label="Summary — English (optional)" hint="One line, without straight double quotes, including drafts. Text wraps automatically.">
          <textarea dir="ltr" rows={3} className="admin-input admin-ltr" value={post.summaryEn} onChange={(e) => update("summaryEn", e.target.value)} />
        </Field>
      </div>

      <div className="a-mt-4">
        <Field label="Sources (one https:// URL per line)" hint="Each URL must be one line, without spaces or straight double quotes, including drafts.">
          <textarea
            dir="ltr"
            rows={3}
            className="admin-input admin-ltr a-font-mono a-text-sm"
            value={sourcesText}
            onChange={(e) => {
              setSourcesText(e.target.value);
              setDirty(true);
            }}
          />
        </Field>
      </div>

      <div className="a-mt-4">
        <div className="a-mb-1 a-flex a-items-center a-justify-between">
          <span className="admin-label">Body — Uyghur (Markdown: ## heading, - list, 1. list, **bold**, `code`, [text](https://…))</span>
          <button className="admin-btn a-text-xs" onClick={() => setPreview((value) => !value)}>
            {preview ? "Edit" : "Preview"}
          </button>
        </div>
        {preview ? (
          <div dir="rtl" className="admin-uy admin-preview a-min-h-24rem a-rounded-lg a-border a-border-white-15 a-p-4">
            {parseNewsBody(post.body).map((block, index) =>
              block.type === "heading" ? (
                block.level === 2 ? (
                  <h2 key={index}><Inline parts={block.inline} /></h2>
                ) : (
                  <h3 key={index}><Inline parts={block.inline} /></h3>
                )
              ) : block.type === "list" ? (
                block.ordered ? (
                  <ol key={index}>{block.items.map((item, i) => <li key={i}><Inline parts={item} /></li>)}</ol>
                ) : (
                  <ul key={index}>{block.items.map((item, i) => <li key={i}><Inline parts={item} /></li>)}</ul>
                )
              ) : (
                <p key={index}><Inline parts={block.inline} /></p>
              ),
            )}
          </div>
        ) : (
          <textarea dir="rtl" rows={22} className="admin-input admin-uy" value={post.body} onChange={(e) => update("body", e.target.value)} />
        )}
      </div>

      <div className="a-sticky a-bottom-0 a-mt-6 a-flex a-flex-wrap a-items-center a-gap-3 a-border-t a-border-white-10 a-bg-0b0b14-95 a-py-3">
        <button className="admin-btn" disabled={busy} onClick={() => save("draft")}>
          {busy ? "Saving…" : "Save draft"}
        </button>
        <button className="admin-btn admin-btn-primary" disabled={busy} onClick={() => save("publish")}>
          {publishedFile ? "Publish changes" : "Publish"}
        </button>
        {dirty && <span className="a-text-sm a-opacity-70">Unsaved changes</span>}
      </div>
    </section>
  );
}

// ───────────────────────── article editor ─────────────────────────

function emptyArticle(): ArticleMeta {
  return {
    id: "",
    title: { uy: "", en: "" },
    description: { uy: "", en: "" },
    category: { ...CATEGORIES[0] },
    icon: "brain",
    date: today(),
    image: "",
    keywords: [],
    showEnglishTitle: true,
    updatedAt: today(),
  };
}

/** Resizes to at most 1600px wide and encodes WebP in the browser, like the existing covers. */
async function toWebp(file: File): Promise<{ base64: string; url: string; bytes: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
  if (!blob || blob.type !== "image/webp") throw new Error("This browser cannot encode WebP. Use Chrome, Edge or Firefox.");
  const buffer = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < buffer.length; i += 0x8000) binary += String.fromCharCode(...buffer.subarray(i, i + 0x8000));
  return { base64: btoa(binary), url: URL.createObjectURL(blob), bytes: blob.size };
}

function draftCover(base64: string) {
  return { base64, url: `data:image/webp;base64,${base64}`, bytes: atob(base64).length };
}

function BlockPreview({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const level = Math.min(6, Math.max(2, (block.level ?? 2) + (block.level === 1 ? 1 : 0)));
            const Tag = `h${level}` as "h2";
            return <Tag key={index}>{block.text}</Tag>;
          }
          case "list-item":
            return <ul key={index}><li>{block.text}</li></ul>;
          case "code":
            return <pre key={index}>{block.text}</pre>;
          case "image":
            // eslint-disable-next-line @next/next/no-img-element
            return <img key={index} src={block.src} alt={block.alt} className="a-my-2 a-max-h-64 a-rounded" />;
          case "link":
            return (
              <p key={index}>
                🔗 <a href={block.href} target="_blank" rel="noreferrer">{block.text}</a>
              </p>
            );
          case "table":
            return (
              <table key={index}>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            );
          default:
            return <p key={index}>{block.text}</p>;
        }
      })}
    </>
  );
}

const BODY_HELP = `One line = one block. Blank lines are optional.
# / ## / ### Heading   ·   - list item   ·   ![alt](/articles/images/<file>.webp) image
[link text](https://…) a line holding only a link (shown as a source button)
| cell | cell |  table rows (a blank line ends the table)
\`\`\` … \`\`\`  code block   ·   \\  at the start: a paragraph that begins with one of these marks`;

function ArticleEditor({ id, draft, onClose }: { id?: string; draft?: boolean; onClose: () => void }) {
  const [meta, setMeta] = useState<ArticleMeta>(emptyArticle);
  const [body, setBody] = useState("");
  const [faq, setFaq] = useState<Faq[]>([]);
  const [keywordsText, setKeywordsText] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [baseRaw, setBaseRaw] = useState<string | undefined>();
  const [baseMeta, setBaseMeta] = useState<ArticleMeta | undefined>();
  const [loaded, setLoaded] = useState(!id);
  const [image, setImage] = useState<{ base64: string; url: string; bytes: number } | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SaveResult | null>(null);
  const [dirty, setDirty] = useState(false);
  const [preview, setPreview] = useState(false);
  const [bumpUpdated, setBumpUpdated] = useState(true);
  useUnsavedWarning(dirty);

  useEffect(() => {
    if (!id) return;
    api<{ meta: ArticleMeta; body: string; faq: Faq[]; isPublished: boolean; baseRaw?: string; baseMeta?: ArticleMeta; imageBase64?: string }>(
      `/api/admin/articles/item?id=${encodeURIComponent(id)}${draft ? "&draft=1" : ""}`,
    )
      .then((data) => {
        setMeta({ ...emptyArticle(), ...data.meta });
        setBody(data.body);
        setFaq(data.faq);
        setKeywordsText((data.meta.keywords ?? []).join("\n"));
        setIsPublished(data.isPublished);
        setBaseRaw(data.baseRaw);
        setBaseMeta(data.baseMeta);
        setImage(data.imageBase64 ? draftCover(data.imageBase64) : null);
        setLoaded(true);
      })
      .catch(setError);
  }, [id, draft]);

  const backupKey = `idirak-admin:article:${id ?? "new"}:${draft ? "draft" : "live"}`;
  const snapshot = { meta, body, faq, keywordsText, baseRaw, baseMeta, isPublished, imageBase64: image?.base64 };
  const { backup, clear, dismiss } = useLocalBackup(backupKey, snapshot, loaded && dirty);

  const touch = () => setDirty(true);
  const setText = (field: "title" | "description" | "category", lang: "uy" | "en", value: string) => {
    setMeta((current) => ({ ...current, [field]: { ...current[field], [lang]: value } }));
    touch();
  };

  let parsed: ArticleBlock[] = [];
  let parseError = "";
  try {
    parsed = textToBlocks(body);
  } catch (e) {
    parseError = (e as Error).message;
  }

  const save = async (mode: "draft" | "publish") => {
    if (mode === "publish" && !confirm(isPublished ? "Publish these changes to the live article?" : "Publish this article on idirak.com now?")) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const keywords = keywordsText.split("\n").map((k) => k.trim()).filter(Boolean);
      const sendMeta: ArticleMeta = {
        ...meta,
        keywords,
        updatedAt: mode === "publish" && (bumpUpdated || !isPublished) ? today() : meta.updatedAt,
      };
      const saved = await api<SaveResult>("/api/admin/articles", {
        meta: sendMeta,
        body,
        faq,
        mode,
        isPublished,
        imageBase64: image?.base64,
        baseRaw,
        baseMeta,
      });
      setResult(saved);
      setDirty(false);
      clear();
      if (mode === "publish") {
        setIsPublished(true);
        setBaseRaw(saved.baseRaw);
        setBaseMeta(saved.baseMeta);
        setImage(null);
        if (saved.baseMeta) setMeta(saved.baseMeta);
      } else {
        setImage(saved.imageBase64 ? draftCover(saved.imageBase64) : null);
        if (saved.imageBase64) setMeta((current) => ({ ...current, image: `/articles/images/${current.id}-art.webp` }));
      }
    } catch (e) {
      setError(e as Error);
    } finally {
      setBusy(false);
    }
  };

  if (!loaded) return error ? <ErrorBox error={error} /> : <p className="a-opacity-70">Loading…</p>;
  const presetIndex = CATEGORIES.findIndex((c) => c.uy === meta.category.uy && c.en === meta.category.en);

  return (
    <section>
      <div className="a-mb-4 a-flex a-flex-wrap a-items-center a-justify-between a-gap-2">
        <h2 className="a-text-lg a-font-bold">{isPublished ? (draft ? "Edit draft of a published article" : "Edit published article") : draft ? "Edit article draft" : "New article"}</h2>
        <button className="admin-btn" onClick={() => (!dirty || confirm("Leave without saving?")) && onClose()}>
          ← Back
        </button>
      </div>
      {backup && (
        <div className="a-mb-4 a-flex a-flex-wrap a-items-center a-gap-2 a-rounded-lg a-border a-border-amber-300-40 a-bg-amber-400-10 a-px-4 a-py-2 a-text-sm">
          This browser has unsaved edits for this article.
          <button
            className="admin-btn a-text-xs"
            onClick={() => {
              setMeta(backup.meta);
              setBody(backup.body);
              setFaq(backup.faq);
              setKeywordsText(backup.keywordsText);
              setBaseRaw(backup.baseRaw);
              setBaseMeta(backup.baseMeta);
              setIsPublished(backup.isPublished ?? isPublished);
              setImage(backup.imageBase64 ? draftCover(backup.imageBase64) : null);
              setDirty(true);
              dismiss();
            }}
          >
            Restore them
          </button>
          <button className="admin-btn a-text-xs" onClick={clear}>
            Discard
          </button>
        </div>
      )}
      <ErrorBox error={error} />
      {result && <PublishStatus result={result} onDone={onClose} />}

      <div className="a-grid a-gap-4 a-md-grid-cols-3">
        <Field label="Id (English URL slug)" hint={`/articles/${meta.id || "my-article"}${isPublished ? " — fixed once published" : ""}`}>
          <input
            className="admin-input admin-ltr"
            value={meta.id}
            disabled={isPublished || Boolean(draft)}
            placeholder="my-new-article"
            onChange={(e) => {
              setMeta((current) => ({ ...current, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") }));
              touch();
            }}
          />
        </Field>
        <Field label="Publication date">
          <input
            type="date"
            className="admin-input admin-ltr"
            value={meta.date.length === 7 ? `${meta.date}-01` : meta.date}
            disabled={isPublished}
            onChange={(e) => {
              setMeta((current) => ({ ...current, date: e.target.value }));
              touch();
            }}
          />
        </Field>
        <Field label="Icon">
          <select
            className="admin-input"
            value={meta.icon}
            onChange={(e) => {
              setMeta((current) => ({ ...current, icon: e.target.value }));
              touch();
            }}
          >
            {ICONS.map((icon) => (
              <option key={icon}>{icon}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="a-mt-4 a-grid a-gap-4 a-md-grid-cols-2">
        <Field label="Title — Uyghur (ماۋزۇ)">
          <input dir="rtl" className="admin-input admin-uy" value={meta.title.uy} onChange={(e) => setText("title", "uy", e.target.value)} />
        </Field>
        <Field label="Title — English">
          <input dir="ltr" className="admin-input admin-ltr" value={meta.title.en} onChange={(e) => setText("title", "en", e.target.value)} />
        </Field>
        <Field label="Description — Uyghur (چۈشەندۈرۈش)" hint="Meta description and card text.">
          <textarea dir="rtl" rows={3} className="admin-input admin-uy" value={meta.description.uy} onChange={(e) => setText("description", "uy", e.target.value)} />
        </Field>
        <Field label="Description — English">
          <textarea dir="ltr" rows={3} className="admin-input admin-ltr" value={meta.description.en} onChange={(e) => setText("description", "en", e.target.value)} />
        </Field>
        <Field label="Category">
          <select
            className="admin-input"
            value={presetIndex}
            onChange={(e) => {
              const index = Number(e.target.value);
              if (index >= 0) {
                setMeta((current) => ({ ...current, category: { ...CATEGORIES[index] } }));
                touch();
              }
            }}
          >
            {CATEGORIES.map((category, index) => (
              <option key={category.en} value={index}>
                {category.en} — {category.uy}
              </option>
            ))}
            <option value={-1}>Custom…</option>
          </select>
          {presetIndex < 0 && (
            <div className="a-mt-2 a-grid a-grid-cols-2 a-gap-2">
              <input dir="rtl" className="admin-input admin-uy" placeholder="ئۇيغۇرچە" value={meta.category.uy} onChange={(e) => setText("category", "uy", e.target.value)} />
              <input dir="ltr" className="admin-input admin-ltr" placeholder="English" value={meta.category.en} onChange={(e) => setText("category", "en", e.target.value)} />
            </div>
          )}
        </Field>
        <Field label="Keywords (one per line, Uyghur or English)">
          <textarea
            dir="auto"
            rows={4}
            className="admin-input admin-uy"
            style={{ textAlign: "start" }}
            value={keywordsText}
            onChange={(e) => {
              setKeywordsText(e.target.value);
              touch();
            }}
          />
        </Field>
      </div>

      <div className="a-mt-4 a-grid a-gap-4 a-md-grid-cols-2">
        <Field label="Cover image" hint="JPG/PNG/WebP. Converted to WebP (max 1600px wide). Stored with the draft; the public cover changes only when you publish.">
          <input
            type="file"
            accept="image/*"
            className="admin-input"
            onChange={async (e) => {
              const picked = e.target.files?.[0];
              if (!picked) return;
              try {
                setImage(await toWebp(picked));
                touch();
              } catch (err) {
                setError(err as Error);
              }
            }}
          />
          {(image || meta.image) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image?.url ?? meta.image} alt="" className="a-mt-2 a-max-h-48 a-rounded a-border a-border-white-10" />
          )}
          {image && <span className="a-mt-1 a-block a-text-xs a-opacity-70">Draft cover, {(image.bytes / 1024).toFixed(0)} KB — published with this article.</span>}
        </Field>
        <div className="a-space-y-3">
          <Field label="Logo (optional path, e.g. /icons/openai.svg)">
            <input
              dir="ltr"
              className="admin-input admin-ltr"
              value={meta.logo ?? ""}
              onChange={(e) => {
                setMeta((current) => ({ ...current, logo: e.target.value }));
                touch();
              }}
            />
          </Field>
          <label className="a-flex a-items-center a-gap-2 a-text-sm">
            <input
              type="checkbox"
              checked={meta.showEnglishTitle}
              onChange={(e) => {
                setMeta((current) => ({ ...current, showEnglishTitle: e.target.checked }));
                touch();
              }}
            />
            Show the English title under the Uyghur title
          </label>
          {isPublished && (
            <label className="a-flex a-items-center a-gap-2 a-text-sm">
              <input type="checkbox" checked={bumpUpdated} onChange={(e) => setBumpUpdated(e.target.checked)} />
              Set “updated” date to today when publishing (now {meta.updatedAt})
            </label>
          )}
        </div>
      </div>

      <div className="a-mt-6">
        <div className="a-mb-1 a-flex a-items-center a-justify-between a-gap-2">
          <span className="admin-label">Body — Uyghur</span>
          <button className="admin-btn a-text-xs" onClick={() => setPreview((value) => !value)}>
            {preview ? "Edit" : "Preview"}
          </button>
        </div>
        <pre className="a-mb-2 a-whitespace-pre-wrap a-rounded-lg a-bg-white-5 a-p-2 a-text-xs a-opacity-75">{BODY_HELP}</pre>
        {parseError && <p className="a-mb-2 a-text-sm a-text-red-300">{parseError}</p>}
        {preview ? (
          <div dir="rtl" className="admin-uy admin-preview a-min-h-24rem a-rounded-lg a-border a-border-white-15 a-p-4">
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image.url} alt="Draft cover" className="a-mb-4 a-max-h-48 a-rounded" />
            )}
            <BlockPreview blocks={parsed} />
          </div>
        ) : (
          <textarea
            dir="rtl"
            rows={28}
            className="admin-input admin-uy"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              touch();
            }}
          />
        )}
        <p className="a-mt-1 a-text-xs a-opacity-60">{parsed.length} blocks</p>
      </div>

      <div className="a-mt-6">
        <div className="a-mb-2 a-flex a-items-center a-justify-between">
          <span className="admin-label">FAQ (shown at the end and as FAQPage structured data)</span>
          <button
            className="admin-btn a-text-xs"
            onClick={() => {
              setFaq((current) => [...current, { question: "", answer: "" }]);
              touch();
            }}
          >
            + Add question
          </button>
        </div>
        {faq.length === 0 && <p className="a-text-sm a-opacity-60">No FAQ.</p>}
        <ol className="a-space-y-3">
          {faq.map((entry, index) => (
            <li key={index} className="a-rounded-lg a-border a-border-white-10 a-p-3">
              <input
                dir="rtl"
                className="admin-input admin-uy a-mb-2"
                placeholder="سوئال"
                value={entry.question}
                onChange={(e) => {
                  setFaq((current) => current.map((item, i) => (i === index ? { ...item, question: e.target.value } : item)));
                  touch();
                }}
              />
              <textarea
                dir="rtl"
                rows={3}
                className="admin-input admin-uy"
                placeholder="جاۋاب"
                value={entry.answer}
                onChange={(e) => {
                  setFaq((current) => current.map((item, i) => (i === index ? { ...item, answer: e.target.value } : item)));
                  touch();
                }}
              />
              <div className="a-mt-2 a-flex a-gap-2 a-text-xs">
                <button
                  className="admin-btn a-text-xs"
                  disabled={index === 0}
                  onClick={() => {
                    setFaq((current) => {
                      const next = [...current];
                      [next[index - 1], next[index]] = [next[index], next[index - 1]];
                      return next;
                    });
                    touch();
                  }}
                >
                  ↑
                </button>
                <button
                  className="admin-btn a-text-xs"
                  disabled={index === faq.length - 1}
                  onClick={() => {
                    setFaq((current) => {
                      const next = [...current];
                      [next[index + 1], next[index]] = [next[index], next[index + 1]];
                      return next;
                    });
                    touch();
                  }}
                >
                  ↓
                </button>
                <button
                  className="admin-btn admin-btn-danger a-text-xs"
                  onClick={() => {
                    setFaq((current) => current.filter((_, i) => i !== index));
                    touch();
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="a-sticky a-bottom-0 a-mt-6 a-flex a-flex-wrap a-items-center a-gap-3 a-border-t a-border-white-10 a-bg-0b0b14-95 a-py-3">
        <button className="admin-btn" disabled={busy || !meta.id} onClick={() => save("draft")}>
          {busy ? "Saving…" : "Save draft"}
        </button>
        <button className="admin-btn admin-btn-primary" disabled={busy || Boolean(parseError)} onClick={() => save("publish")}>
          {isPublished ? "Publish changes" : "Publish"}
        </button>
        {dirty && <span className="a-text-sm a-opacity-70">Unsaved changes</span>}
      </div>
    </section>
  );
}
