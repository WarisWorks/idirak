#!/usr/bin/env node
/**
 * Notify IndexNow (Bing, Yandex, Seznam, Naver, …) of new or updated URLs.
 *
 * Usage:
 *   node scripts/indexnow.mjs https://www.idirak.com/news/slug …
 *   node scripts/indexnow.mjs --from-git HEAD~1 HEAD
 *   node scripts/indexnow.mjs --dry-run --from-git HEAD~1 HEAD
 *
 * The IndexNow key is public by design and lives at /{key}.txt on the site.
 * Google does not support IndexNow; use Search Console URL Inspection for Google.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "www.idirak.com";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

export function readKey({ allowEnv = true } = {}) {
  const fromEnv = allowEnv ? process.env.INDEXNOW_KEY?.trim() : undefined;
  if (fromEnv) return fromEnv;

  const publicDir = path.join(ROOT, "public");
  for (const name of fs.readdirSync(publicDir)) {
    if (!/^[a-f0-9]{32}\.txt$/i.test(name)) continue;
    const key = name.slice(0, -4);
    const body = fs.readFileSync(path.join(publicDir, name), "utf8").trim();
    if (body === key) return key;
  }
  throw new Error(
    "No IndexNow key found. Set INDEXNOW_KEY or add public/<32-hex>.txt containing the key.",
  );
}

function normalizeUrl(raw) {
  const value = raw.trim();
  if (!value) return null;
  if (value.startsWith("http://") || value.startsWith("https://")) {
    const url = new URL(value);
    if (url.hostname !== HOST && url.hostname !== "idirak.com") {
      throw new Error(`URL host must be ${HOST}: ${value}`);
    }
    url.protocol = "https:";
    url.hostname = HOST;
    url.hash = "";
    return url.toString().replace(/\/$/, "") === ORIGIN
      ? ORIGIN
      : url.toString().replace(/\/$/, "");
  }
  const pathPart = value.startsWith("/") ? value : `/${value}`;
  return `${ORIGIN}${pathPart}`.replace(/\/$/, "") || ORIGIN;
}

/** Map changed repo paths to live site URLs. */
export function urlsFromChangedFiles(files) {
  const urls = new Set();
  for (const file of files) {
    const news = file.match(/^content\/news\/(\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*)\.md$/);
    if (news) {
      urls.add(`${ORIGIN}/news/${news[1]}`);
      urls.add(`${ORIGIN}/news`);
      continue;
    }
    const articleJson = file.match(/^public\/articles\/([^/]+)\/index\.json$/);
    if (articleJson) {
      urls.add(`${ORIGIN}/articles/${articleJson[1]}`);
      urls.add(`${ORIGIN}/articles`);
      continue;
    }
    const articleBody = file.match(/^content\/articles\/([a-z0-9-]+)\.json$/);
    const articleImage = file.match(/^public\/articles\/images\/([a-z0-9-]+)-art\.(?:webp|png|jpe?g)$/i);
    if (articleBody || articleImage) {
      urls.add(`${ORIGIN}/articles/${(articleBody || articleImage)[1]}`);
      urls.add(`${ORIGIN}/articles`);
      continue;
    }
    if (file === "public/articles/index.json") {
      urls.add(`${ORIGIN}/articles`);
    }
  }
  return [...urls].sort();
}

function changedFilesBetween(fromRef, toRef) {
  const out = execFileSync(
    "git",
    ["diff", "--name-only", "--no-renames", "--diff-filter=ACDMRT", fromRef, toRef],
    { cwd: ROOT, encoding: "utf8" },
  );
  return out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function parseArgs(argv) {
  const urls = [];
  let dryRun = false;
  let fromGit = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    if (arg === "--from-git") {
      const fromRef = argv[++i];
      const toRef = argv[++i] ?? "HEAD";
      if (!fromRef) throw new Error("--from-git needs <from> [to]");
      fromGit = [fromRef, toRef];
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown flag: ${arg}`);
    }
    urls.push(arg);
  }
  return { urls, dryRun, fromGit };
}

export async function submitIndexNow(urlList, { key, dryRun = false, fetchImpl = fetch } = {}) {
  if (!urlList.length) {
    return { ok: true, status: 0, skipped: true, body: "no urls" };
  }
  const payload = {
    host: HOST,
    key,
    keyLocation: `${ORIGIN}/${key}.txt`,
    urlList,
  };
  if (dryRun) {
    return { ok: true, status: 0, dryRun: true, payload };
  }
  const response = await fetchImpl(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = await response.text();
  return {
    ok: response.ok || response.status === 202,
    status: response.status,
    retryAfter: response.headers?.get?.("retry-after") ?? null,
    body,
    payload,
  };
}

async function main() {
  const { urls: cliUrls, dryRun, fromGit } = parseArgs(process.argv.slice(2));
  let urlList = cliUrls.map(normalizeUrl).filter(Boolean);
  if (fromGit) {
    const files = changedFilesBetween(fromGit[0], fromGit[1]);
    urlList = [...new Set([...urlList, ...urlsFromChangedFiles(files)])];
  }
  urlList = [...new Set(urlList)].sort();

  if (!urlList.length) {
    console.log("IndexNow: nothing to submit.");
    return;
  }

  const key = readKey();
  const result = await submitIndexNow(urlList, { key, dryRun });
  if (result.dryRun) {
    console.log(JSON.stringify(result.payload, null, 2));
    return;
  }
  console.log(`IndexNow HTTP ${result.status}`);
  if (result.body) console.log(result.body);
  console.log(urlList.join("\n"));
  if (!result.ok) process.exitCode = 1;
}

const isDirectRun = process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
