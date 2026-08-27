import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const CONCURRENCY = Number(process.env.LINK_CHECK_CONCURRENCY ?? 8);
const TIMEOUT_MS = Number(process.env.LINK_CHECK_TIMEOUT ?? 20000);
const USER_AGENT =
  "Mozilla/5.0 (compatible; IdirakLinkCheck/1.0; +https://www.idirak.com/)";

// Files scanned for outbound links. lib/articles is excluded on purpose: article
// bodies quote third-party URLs as sample text, not as links the site owns.
const SCAN_DIRS = ["app", "components"];
const SCAN_FILES = ["lib/constants.ts", "lib/seo.ts", "lib/project-registry.ts"];
const IGNORED_HOSTS = [
  "schema.org",
  "www.w3.org",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
];

function walk(dir) {
  const entries = fs.readdirSync(path.join(projectRoot, dir), {
    withFileTypes: true,
  });
  return entries.flatMap((entry) => {
    const relative = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(relative);
    if (/\.(ts|tsx|mjs)$/.test(entry.name)) return [relative];
    return [];
  });
}

function collectLinks() {
  const files = [...SCAN_FILES, ...SCAN_DIRS.flatMap(walk)];
  const found = new Map(); // url -> Set of "file:line"

  for (const file of files) {
    const absolute = path.join(projectRoot, file);
    if (!fs.existsSync(absolute)) continue;
    const lines = fs.readFileSync(absolute, "utf8").split("\n");

    lines.forEach((line, index) => {
      const matches = line.matchAll(/https:\/\/[^\s"'`)\\]+/g);
      for (const match of matches) {
        const url = match[0].replace(/[.,;]+$/, "");
        let parsed;
        try {
          parsed = new URL(url);
        } catch {
          continue;
        }
        if (IGNORED_HOSTS.includes(parsed.hostname)) continue;
        if (!found.has(url)) found.set(url, new Set());
        found.get(url).add(`${file}:${index + 1}`);
      }
    });
  }

  return [...found.entries()]
    .map(([url, sources]) => ({ url, sources: [...sources] }))
    .sort((a, b) => a.url.localeCompare(b.url));
}

async function request(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method,
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": USER_AGENT, accept: "*/*" },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function checkOne(link) {
  const started = Date.now();
  try {
    // Some static hosts answer HEAD with 405 even though the page is fine.
    let response = await request(link.url, "HEAD");
    if (response.status === 405 || response.status === 501) {
      response = await request(link.url, "GET");
    }
    return {
      ...link,
      status: response.status,
      finalUrl: response.url,
      ms: Date.now() - started,
      ok: response.status >= 200 && response.status < 400,
    };
  } catch (error) {
    return {
      ...link,
      status: 0,
      finalUrl: link.url,
      ms: Date.now() - started,
      ok: false,
      error: error.name === "AbortError" ? "timeout" : error.message,
    };
  }
}

async function runPool(links) {
  const results = [];
  let cursor = 0;

  async function worker() {
    while (cursor < links.length) {
      const link = links[cursor++];
      const result = await checkOne(link);
      results.push(result);
      const label = result.ok ? `${result.status}` : `FAIL ${result.error ?? result.status}`;
      process.stdout.write(
        `[${results.length}/${links.length}] ${label.padEnd(14)} ${result.url}\n`,
      );
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, links.length) }, worker),
  );
  return results.sort((a, b) => a.url.localeCompare(b.url));
}

function normalizeForCompare(url) {
  return url.replace(/\/$/, "");
}

function reportVariants(links) {
  const groups = new Map();
  for (const link of links) {
    const key = normalizeForCompare(link.url);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(link);
  }

  const variants = [...groups.values()].filter((group) => group.length > 1);
  if (!variants.length) return;

  console.log(
    `\nSame target written more than one way (${variants.length}) — pick one spelling:`,
  );
  for (const group of variants) {
    for (const link of group) {
      console.log(`  ${link.url}\n    ${link.sources.join(", ")}`);
    }
    console.log("");
  }
}

function report(results) {
  const broken = results.filter((result) => !result.ok);
  const redirected = results.filter(
    (result) =>
      result.ok &&
      normalizeForCompare(result.finalUrl) !== normalizeForCompare(result.url),
  );

  console.log(`\nChecked ${results.length} links.`);

  if (redirected.length) {
    console.log(`\nRedirected (${redirected.length}) — update the source to the final URL:`);
    for (const result of redirected) {
      console.log(`  ${result.url}\n    -> ${result.finalUrl}`);
      console.log(`    ${result.sources.join(", ")}`);
    }
  }

  if (broken.length) {
    console.log(`\nBroken (${broken.length}):`);
    for (const result of broken) {
      console.log(`  ${result.url} — ${result.error ?? `HTTP ${result.status}`}`);
      console.log(`    ${result.sources.join(", ")}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log("\nNo broken links.");
}

const links = collectLinks();
reportVariants(links);
console.log(`Checking ${links.length} unique links with concurrency ${CONCURRENCY}...\n`);
report(await runPool(links));
