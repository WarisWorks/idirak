import type { ArticleFaqEntry } from "@/lib/articles/faq";
import { blocksToText, textToBlocks, validateBlocks, ArticleTextError } from "./article-text";
import {
  coverImagePath,
  serializeArticleFile,
  serializeJson,
  spliceLlmsArticles,
  todayInTokyo,
  upsertIndex,
  validateArticleMeta,
  validateFaq,
  ARTICLE_ID_PATTERN,
  type ArticleFile,
  type ArticleMeta,
} from "./articles";
import type { FileChange, GitHubClient } from "./github";
import {
  NEWS_FILE_PATTERN,
  newsFileName,
  parseNewsFile,
  serializeNews,
  validateNews,
  type NewsDraft,
} from "./news-file";
import { AdminInputError } from "./server-errors";

/**
 * What the admin does to the repository, kept free of HTTP so it can be
 * tested with a fake GitHub client (scripts/admin-operations.test.mjs).
 *
 * Paths:
 * - content/news/<date>-<slug>.md            published news (lib/news.ts)
 * - content/articles/<id>.json               published article body + FAQ
 * - public/articles/index.json               article list and metadata
 * - public/articles/images/<id>-art.webp     cover images
 * - public/llms.txt                          its articles section
 * - content/drafts/news/<date>-<slug>.md     news drafts (never built)
 * - content/drafts/articles/<id>.json        article drafts (never built)
 */

export const NEWS_DIR = "content/news";
export const ARTICLES_DIR = "content/articles";
export const INDEX_PATH = "public/articles/index.json";
export const LLMS_PATH = "public/llms.txt";
export const NEWS_DRAFTS_DIR = "content/drafts/news";
export const ARTICLE_DRAFTS_DIR = "content/drafts/articles";
export const SITE = "https://www.idirak.com";

type Client = Pick<GitHubClient, "readFile" | "listDir" | "commit">;

export type SaveMode = "draft" | "publish";

export interface SaveResult {
  commitUrl: string;
  commitSha: string;
  /** The public page, for published saves. */
  liveUrl?: string;
  /** Pages to send to IndexNow once the deploy is live. */
  indexNowUrls?: string[];
  /** Where the draft now lives, for draft saves. */
  draftFile?: string;
}

// ───────────────────────────── news ─────────────────────────────

export async function listNews(github: Client) {
  const [published, drafts] = await Promise.all([github.listDir(NEWS_DIR), github.listDir(NEWS_DRAFTS_DIR)]);
  const describe = (name: string) => {
    const match = name.match(NEWS_FILE_PATTERN);
    return match ? { file: name, date: match[1], slug: match[2] } : null;
  };
  const byNewest = (a: { file: string }, b: { file: string }) => b.file.localeCompare(a.file);
  return {
    published: published.map((entry) => describe(entry.name)).filter((x) => x !== null).sort(byNewest),
    drafts: drafts.map((entry) => describe(entry.name)).filter((x) => x !== null).sort(byNewest),
  };
}

export async function readNews(github: Client, file: string, draft: boolean) {
  if (!NEWS_FILE_PATTERN.test(file)) throw new AdminInputError("Unknown news file.");
  const raw = await github.readFile(`${draft ? NEWS_DRAFTS_DIR : NEWS_DIR}/${file}`);
  if (raw === null) throw new AdminInputError("That news post does not exist (any more).");
  const isPublished = draft ? (await github.readFile(`${NEWS_DIR}/${file}`)) !== null : true;
  return { post: parseNewsFile(file, raw), raw, isPublished };
}

export interface SaveNewsInput {
  post: NewsDraft;
  mode: SaveMode;
  /** File name of the published post being edited, if any. */
  publishedFile?: string;
  /** File name of the draft being edited, if any. */
  draftFile?: string;
  /** The published file text the editor started from, to detect a clash. */
  baseRaw?: string;
}

export async function saveNews(github: Client, input: SaveNewsInput): Promise<SaveResult> {
  const post: NewsDraft = {
    ...input.post,
    sources: (input.post.sources ?? []).map((source) => source.trim()).filter(Boolean),
    body: (input.post.body ?? "").replace(/\r\n?/g, "\n"),
  };
  const file = newsFileName(post);
  for (const name of [input.publishedFile, input.draftFile]) {
    if (name !== undefined && !NEWS_FILE_PATTERN.test(name)) throw new AdminInputError("Unknown news file.");
  }

  const problems = validateNews(post);
  const blocking =
    input.mode === "publish" ? problems : problems.filter((p) => p.startsWith("slug") || p.startsWith("date"));
  if (blocking.length) throw new AdminInputError("Please fix these fields.", blocking);

  if (input.publishedFile && input.publishedFile !== file) {
    throw new AdminInputError(
      "The date and slug of a published post cannot change: they are its URL. Create a new post instead.",
    );
  }

  const title = post.titleEn?.trim() || post.title.trim() || post.slug;
  if (input.mode === "draft") {
    const draftPath = `${NEWS_DRAFTS_DIR}/${file}`;
    const result = await github.commit(`Draft news: ${title} (admin)`, async () => {
      const changes: FileChange[] = [{ path: draftPath, content: serializeNews(post) }];
      if (input.draftFile && input.draftFile !== file) {
        changes.push({ path: `${NEWS_DRAFTS_DIR}/${input.draftFile}`, content: null });
      }
      return changes;
    });
    return { commitUrl: result.url, commitSha: result.sha, draftFile: file };
  }

  const target = `${NEWS_DIR}/${file}`;
  const liveUrl = `${SITE}/news/${file.replace(/\.md$/, "")}`;
  const result = await github.commit(`News: ${title} (admin)`, async (read) => {
    const current = await read(target);
    if (!input.publishedFile && current !== null) {
      throw new AdminInputError(`A post named ${file} is already published. Change the slug.`);
    }
    if (input.publishedFile && current === null) {
      throw new AdminInputError("This post is no longer in the repository.");
    }
    if (input.publishedFile && input.baseRaw !== undefined && current !== input.baseRaw) {
      throw new AdminInputError("Someone changed this post after you opened it. Reload it and redo your edit.");
    }
    const changes: FileChange[] = [{ path: target, content: serializeNews(post) }];
    for (const draft of new Set([input.draftFile, file])) {
      if (!draft) continue;
      if ((await read(`${NEWS_DRAFTS_DIR}/${draft}`)) !== null) {
        changes.push({ path: `${NEWS_DRAFTS_DIR}/${draft}`, content: null });
      }
    }
    return changes;
  });
  return {
    commitUrl: result.url,
    commitSha: result.sha,
    liveUrl,
    indexNowUrls: [liveUrl, `${SITE}/news`],
  };
}

// ─────────────────────────── articles ───────────────────────────

export interface ArticleDraftFile {
  meta: ArticleMeta;
  blocks: ArticleFile["blocks"];
  faq: ArticleFaqEntry[];
}

export async function listArticles(github: Client) {
  const [indexText, drafts] = await Promise.all([github.readFile(INDEX_PATH), github.listDir(ARTICLE_DRAFTS_DIR)]);
  const index = JSON.parse(indexText ?? "[]") as ArticleMeta[];
  return {
    published: index.map(({ id, title, date, updatedAt }) => ({ id, title, date, updatedAt })),
    drafts: drafts
      .filter((entry) => entry.name.endsWith(".json"))
      .map((entry) => ({ id: entry.name.slice(0, -".json".length) })),
  };
}

export async function readArticle(github: Client, id: string, draft: boolean) {
  if (!ARTICLE_ID_PATTERN.test(id)) throw new AdminInputError("Unknown article.");
  if (draft) {
    const raw = await github.readFile(`${ARTICLE_DRAFTS_DIR}/${id}.json`);
    if (raw === null) throw new AdminInputError("That draft does not exist (any more).");
    const data = JSON.parse(raw) as ArticleDraftFile;
    const published = JSON.parse((await github.readFile(INDEX_PATH)) ?? "[]") as ArticleMeta[];
    return {
      meta: data.meta,
      body: blocksToText(data.blocks ?? []),
      faq: data.faq ?? [],
      isPublished: published.some((entry) => entry.id === id),
      baseRaw: undefined as string | undefined,
    };
  }
  const [indexText, raw] = await Promise.all([github.readFile(INDEX_PATH), github.readFile(`${ARTICLES_DIR}/${id}.json`)]);
  const meta = (JSON.parse(indexText ?? "[]") as ArticleMeta[]).find((entry) => entry.id === id);
  if (!meta || raw === null) throw new AdminInputError("That article does not exist (any more).");
  const file = JSON.parse(raw) as ArticleFile;
  return { meta, body: blocksToText(file.blocks), faq: file.faq ?? [], isPublished: true, baseRaw: raw };
}

export interface SaveArticleInput {
  meta: ArticleMeta;
  /** The body in the admin's text format (lib/admin/article-text.ts). */
  body: string;
  faq: ArticleFaqEntry[];
  mode: SaveMode;
  /** True when editing an article that is already published. */
  isPublished: boolean;
  /** A new cover image, already converted to WebP in the browser. */
  imageBase64?: string;
  /** The content file text the editor started from, to detect a clash. */
  baseRaw?: string;
}

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

export function parseArticleBody(body: string) {
  try {
    return textToBlocks(body ?? "");
  } catch (error) {
    if (error instanceof ArticleTextError) throw new AdminInputError("The body could not be read.", [error.message]);
    throw error;
  }
}

export async function saveArticle(github: Client, input: SaveArticleInput): Promise<SaveResult> {
  const today = todayInTokyo();
  const meta: ArticleMeta = {
    ...input.meta,
    keywords: (input.meta.keywords ?? []).map((k) => k.trim()).filter(Boolean),
    showEnglishTitle: input.meta.showEnglishTitle ?? true,
    date: input.meta.date || today,
    updatedAt: input.meta.updatedAt || today,
  };
  const blocks = parseArticleBody(input.body);
  const faq = (input.faq ?? [])
    .map((entry) => ({ question: entry.question.trim(), answer: entry.answer.trim() }))
    .filter((entry) => entry.question || entry.answer);

  let image: Buffer | undefined;
  if (input.imageBase64) {
    image = Buffer.from(input.imageBase64, "base64");
    const isWebp = image.subarray(0, 4).toString("latin1") === "RIFF" && image.subarray(8, 12).toString("latin1") === "WEBP";
    if (!isWebp) throw new AdminInputError("The cover image must be WebP (the admin converts it for you).");
    if (image.length > MAX_IMAGE_BYTES) throw new AdminInputError("The cover image is larger than 3 MB.");
    meta.image = coverImagePath(meta.id);
  }

  if (!ARTICLE_ID_PATTERN.test(meta.id ?? "")) {
    throw new AdminInputError("Please fix these fields.", [
      "id (URL slug): lowercase English letters, digits and single hyphens only",
    ]);
  }

  const imageChange: FileChange[] = image ? [{ path: `public${coverImagePath(meta.id)}`, content: image }] : [];
  const label = meta.title?.en?.trim() || meta.id;

  if (input.mode === "draft") {
    const draft: ArticleDraftFile = { meta, blocks, faq };
    const result = await github.commit(`Draft article: ${label} (admin)`, async () => [
      ...imageChange,
      { path: `${ARTICLE_DRAFTS_DIR}/${meta.id}.json`, content: serializeJson(draft) },
    ]);
    return { commitUrl: result.url, commitSha: result.sha, draftFile: `${meta.id}.json` };
  }

  const problems = [...validateArticleMeta(meta), ...validateBlocks(blocks), ...validateFaq(faq)];
  if (problems.length) throw new AdminInputError("Please fix these fields.", problems);

  const contentPath = `${ARTICLES_DIR}/${meta.id}.json`;
  const liveUrl = `${SITE}/articles/${meta.id}`;
  const result = await github.commit(
    `${input.isPublished ? "Update" : "Add"} article: ${meta.id} (admin)`,
    async (read) => {
      const [indexText, llms, currentContent, draft] = await Promise.all([
        read(INDEX_PATH),
        read(LLMS_PATH),
        read(contentPath),
        read(`${ARTICLE_DRAFTS_DIR}/${meta.id}.json`),
      ]);
      if (indexText === null || llms === null) throw new AdminInputError("The article index is missing.");
      const exists = (JSON.parse(indexText) as ArticleMeta[]).some((entry) => entry.id === meta.id);
      if (!input.isPublished && (exists || currentContent !== null)) {
        throw new AdminInputError(`An article with the id "${meta.id}" already exists. Choose another id.`);
      }
      if (input.isPublished && !exists) throw new AdminInputError("This article is no longer in the index.");
      if (input.isPublished && input.baseRaw !== undefined && currentContent !== input.baseRaw) {
        throw new AdminInputError("Someone changed this article after you opened it. Reload it and redo your edit.");
      }
      // An article that had a "faq" key keeps it (even empty); a new one only
      // gets it when it has questions.
      const hadFaq = currentContent !== null && JSON.parse(currentContent).faq !== undefined;
      const file: ArticleFile = { blocks, ...(faq.length || hadFaq ? { faq } : {}) };
      const { text, index } = upsertIndex(indexText, meta);
      const changes: FileChange[] = [
        ...imageChange,
        { path: INDEX_PATH, content: text },
        { path: contentPath, content: serializeArticleFile(file) },
      ];
      const newLlms = spliceLlmsArticles(llms, index);
      if (newLlms !== llms) changes.push({ path: LLMS_PATH, content: newLlms });
      if (draft !== null) changes.push({ path: `${ARTICLE_DRAFTS_DIR}/${meta.id}.json`, content: null });
      return changes.filter((change) => change.path !== INDEX_PATH || change.content !== indexText);
    },
  );
  return {
    commitUrl: result.url,
    commitSha: result.sha,
    liveUrl,
    indexNowUrls: [liveUrl, `${SITE}/articles`],
  };
}

// ──────────────────────────── drafts ────────────────────────────

export async function deleteDraft(github: Client, kind: "news" | "article", name: string) {
  const valid = kind === "news" ? NEWS_FILE_PATTERN.test(name) : /^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(name);
  if (!valid) throw new AdminInputError("Unknown draft.");
  const path = `${kind === "news" ? NEWS_DRAFTS_DIR : ARTICLE_DRAFTS_DIR}/${name}`;
  const result = await github.commit(`Delete draft: ${name} (admin)`, async (read) => {
    if ((await read(path)) === null) throw new AdminInputError("That draft does not exist (any more).");
    return [{ path, content: null }];
  });
  return { commitUrl: result.url, commitSha: result.sha };
}
