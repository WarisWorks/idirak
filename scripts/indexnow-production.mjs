#!/usr/bin/env node
// Runs only after a successful Vercel production deployment reported to GitHub.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readKey, submitIndexNow, urlsFromChangedFiles } from "./indexnow.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "www.idirak.com";
const OWNER = "WarisWorks/idirak";

export function isProductionSuccess(event) {
  return event?.sender?.login === "vercel[bot]" &&
    event?.repository?.full_name?.toLowerCase() === OWNER.toLowerCase() &&
    event?.deployment?.creator?.login === "vercel[bot]" &&
    event?.deployment?.environment === "Production" &&
    event?.deployment_status?.state === "success" &&
    /^[a-f0-9]{40}$/i.test(event?.deployment?.sha ?? "") &&
    Number.isInteger(event?.deployment?.id) &&
    Number.isInteger(event?.deployment_status?.id);
}

// Only notify article IDs whose public metadata was added, removed or changed.
export function changedArticleMetadata(before, after) {
  if (!Array.isArray(before) || !Array.isArray(after)) throw new Error("Invalid article index");
  const asMap = (entries) => {
    const result = new Map();
    for (const entry of entries) {
      if (!entry || typeof entry !== "object" || !/^[a-z0-9-]+$/.test(entry.id) || result.has(entry.id)) {
        throw new Error("Invalid article ID in index");
      }
      result.set(entry.id, JSON.stringify(entry));
    }
    return result;
  };
  const old = asMap(before), next = asMap(after);
  return [...new Set([...old.keys(), ...next.keys()])]
    .filter((id) => old.get(id) !== next.get(id))
    .map((id) => `https://${HOST}/articles/${id}`);
}

export async function previousProductionSha(event, api) {
  const time = Date.parse(event.deployment_status.created_at);
  if (!Number.isFinite(time)) throw new Error("Missing deployment status timestamp");
  // Inspect recent production deployments; fail closed if no baseline is available.
  const deployments = await api(`/repos/${OWNER}/deployments?environment=Production&per_page=20`);
  if (!Array.isArray(deployments)) throw new Error("Invalid deployment list");
  let best = null;
  for (const deployment of deployments) {
    if (deployment.id === event.deployment.id || deployment.creator?.login !== "vercel[bot]" ||
        deployment.environment !== "Production" || !/^[a-f0-9]{40}$/i.test(deployment.sha ?? "")) continue;
    const statuses = await api(`/repos/${OWNER}/deployments/${deployment.id}/statuses?per_page=100`);
    if (!Array.isArray(statuses)) throw new Error("Invalid deployment statuses");
    for (const status of statuses) {
      const at = Date.parse(status.created_at);
      if (status.state === "success" && Number.isFinite(at) && at < time && (!best || at > best.at)) {
        best = { at, sha: deployment.sha };
      }
    }
  }
  if (!best) throw new Error("No earlier successful production deployment found; no URLs submitted");
  return best.sha;
}

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 }).trim();
}

export function changedUrls(previous, current, { runGit = git } = {}) {
  if (previous === current) return [];
  const files = runGit(["diff", "--name-only", "--no-renames", "--diff-filter=ACDMRT", previous, current])
    .split(/\r?\n/).filter(Boolean);
  const urls = new Set(urlsFromChangedFiles(files));
  if (files.includes("public/articles/index.json")) {
    const before = JSON.parse(runGit(["show", `${previous}:public/articles/index.json`]));
    const after = JSON.parse(runGit(["show", `${current}:public/articles/index.json`]));
    for (const url of changedArticleMetadata(before, after)) urls.add(url);
  }
  return [...urls].sort();
}

export async function verifyKey(key, fetchImpl = fetch) {
  const response = await fetchImpl(`https://${HOST}/${key}.txt`, { redirect: "error", cache: "no-store" });
  const type = response.headers.get("content-type") ?? "";
  if (!response.ok || !type.toLowerCase().startsWith("text/plain") || (await response.text()).trim() !== key) {
    throw new Error("The production IndexNow ownership file is missing or does not match");
  }
}

// Respect a short numeric Retry-After once; longer delays fail visibly so the
// operator can rerun the job instead of sending too soon.
export async function submitBatch(urls, key, { submit = submitIndexNow, wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) } = {}) {
  let result = await submit(urls, { key });
  if (result.status === 429 && /^\d+$/.test(result.retryAfter ?? "")) {
    const seconds = Number(result.retryAfter);
    if (seconds > 0 && seconds <= 60) {
      await wait(seconds * 1000);
      result = await submit(urls, { key });
    }
  }
  return result;
}

async function main() {
  const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  if (!isProductionSuccess(event)) throw new Error("Refusing non-production or untrusted deployment event");
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GitHub Actions token is unavailable");
  const api = async (route) => {
    const response = await fetch(`https://api.github.com${route}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
    });
    if (!response.ok) throw new Error(`GitHub deployment lookup failed (HTTP ${response.status})`);
    return response.json();
  };
  const previous = await previousProductionSha(event, api);
  const urls = changedUrls(previous, event.deployment.sha);
  if (!urls.length) { console.log("No tracked public article or news URLs changed."); return; }
  const key = readKey({ allowEnv: false });
  await verifyKey(key);
  // Bound and deduplicate requests; IndexNow accepts at most 10,000 URLs per POST.
  for (let i = 0; i < urls.length; i += 10000) {
    const result = await submitBatch(urls.slice(i, i + 10000), key);
    console.log(`IndexNow HTTP ${result.status}; ${Math.min(10000, urls.length - i)} URLs.`);
    if (!result.ok) throw new Error(`IndexNow rejected the submission (HTTP ${result.status})`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; });
}
