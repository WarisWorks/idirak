import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const projectRoot = path.resolve(import.meta.dirname, "../..");

/**
 * Drives the real capture script against local pages that reproduce the
 * failure modes seen in production. Kept out of `npm test` because it needs a
 * browser: run it with `npm run test:capture`.
 */

const PAGES = {
  // Main thread busy for 30s — the batur case. Nothing in the page can answer
  // while this runs, so it is the test of whether the budget is truly bounded.
  blocked: `<!doctype html><meta charset="utf-8"><title>Blocked</title>
    <div class="spinner" style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font-size:32px">99%</div>
    <script>addEventListener('load',()=>setTimeout(()=>{const e=Date.now()+30000;while(Date.now()<e){Math.sqrt(Math.random());}},200))</script>`,

  // Splash that clears at 3.5s, revealing real content.
  resolving: `<!doctype html><meta charset="utf-8"><title>Resolving</title>
    <div id="s" class="loader" style="position:fixed;inset:0;background:#111;color:#fff;display:flex;align-items:center;justify-content:center">Loading...</div>
    <div id="a"></div>
    <script>setTimeout(()=>{document.getElementById('s').remove();
      document.getElementById('a').innerHTML='<h1>Riwayet</h1><p>Uyghur folk narratives, retold.</p>'+
      Array.from({length:30},(_,i)=>'<article><h2>Story '+(i+1)+'</h2><p>A traveller reaches the oasis at dusk.</p></article>').join('');},3500)</script>`,

  // Renders immediately: must not get slower.
  fast: `<!doctype html><meta charset="utf-8"><title>Fast</title>
    <h1>Uyghur Calendar</h1><p>Month, week and day views for planning ahead.</p>
    <script>document.write(Array.from({length:40},(_,i)=>'<div style="padding:8px;border-bottom:1px solid #ddd">Row '+(i+1)+' of the calendar grid</div>').join(''))</script>`,
};

let server;
let baseUrl;
let workDir;

test.before(async () => {
  server = http.createServer((req, res) => {
    const name = req.url.slice(1).split("?")[0];
    const body = PAGES[name];
    if (!body) {
      res.writeHead(404).end("no such fixture");
      return;
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(body);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  workDir = await fs.mkdtemp(path.join(os.tmpdir(), "idirak-capture-"));
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await fs.rm(workDir, { recursive: true, force: true });
});

/** Runs the capture script and returns its manifest, output and duration. */
async function capture(slugs, extraArgs = []) {
  const id = Math.random().toString(36).slice(2, 8);
  const targetsPath = path.join(workDir, `targets-${id}.json`);
  const manifestPath = path.join(workDir, `manifest-${id}.json`);
  const outDir = path.join(workDir, `shots-${id}`);

  await fs.writeFile(
    targetsPath,
    JSON.stringify(
      slugs.map((slug) => ({ slug, name: slug, url: `${baseUrl}/${slug}` })),
    ),
  );

  const args = [
    "scripts/capture-shots.mjs",
    "--targets", targetsPath,
    "--manifest", manifestPath,
    "--out", outDir,
    "--concurrency", "1",
    ...extraArgs,
  ];
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    args.push("--executable", process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE);
  }

  const startedAt = Date.now();
  let stdout = "";
  try {
    ({ stdout } = await run(process.execPath, args, {
      cwd: projectRoot,
      maxBuffer: 8 * 1024 * 1024,
    }));
  } catch (error) {
    // A non-zero exit is expected whenever a fixture is meant to fail.
    stdout = error.stdout ?? "";
  }

  return {
    ms: Date.now() - startedAt,
    stdout,
    manifest: JSON.parse(await fs.readFile(manifestPath, "utf8")),
    outDir,
  };
}

test("readiness cannot be overrun by a page that blocks its main thread", async () => {
  const settle = 1000;
  const readyTimeout = 5000;
  const captureTimeout = 4000;

  const result = await capture(["blocked"], [
    "--settle", String(settle),
    "--ready-timeout", String(readyTimeout),
    "--capture-timeout", String(captureTimeout),
  ]);

  // Navigation + settle + readiness + at most two bounded capture attempts.
  // The bug under test produced ~36s for a 5s budget; anything near that is a
  // regression even allowing generous margin for browser startup.
  const ceiling = settle + readyTimeout + captureTimeout * 3 + 15000;
  assert.ok(
    result.ms < ceiling,
    `whole run took ${result.ms}ms, expected under ${ceiling}ms`,
  );
}, { timeout: 120_000 });

test("a page that never settles is flagged, not failed", async () => {
  const result = await capture(["blocked"], [
    "--settle", "1000",
    "--ready-timeout", "3000",
    "--capture-timeout", "4000",
  ]);

  const entry = result.manifest.projects.blocked;
  assert.equal(entry.capturedWhileLoading, true);
  assert.equal(
    entry.ok,
    true,
    `a capture timeout must not fail health: ${JSON.stringify(entry)}`,
  );
  assert.equal(entry.status, 200);
}, { timeout: 120_000 });

test("a resolving splash is waited out and captures real content", async () => {
  const result = await capture(["resolving"], [
    "--settle", "1000",
    "--ready-timeout", "8000",
  ]);

  const entry = result.manifest.projects.resolving;
  assert.equal(entry.ok, true);
  assert.ok(
    !entry.capturedWhileLoading,
    "the splash clears well inside the budget, so this should not be flagged",
  );

  // `shot` is only recorded for captures written inside public/, and these run
  // in a temp directory, so assert on the file the run actually produced.
  const bytes = (await fs.stat(path.join(result.outDir, "resolving.jpg"))).size;
  assert.ok(bytes > 8000, `expected real content, got ${bytes} bytes`);
}, { timeout: 120_000 });

test("an already-rendered page stays healthy and quick", async () => {
  const result = await capture(["fast"], ["--settle", "1000"]);

  const entry = result.manifest.projects.fast;
  assert.equal(entry.ok, true);
  assert.ok(!entry.capturedWhileLoading);

  const bytes = (await fs.stat(path.join(result.outDir, "fast.jpg"))).size;
  assert.ok(bytes > 8000, `expected a real thumbnail, got ${bytes} bytes`);
}, { timeout: 120_000 });

test("--ready-timeout 0 keeps the original no-readiness-wait behaviour", async () => {
  const withWait = await capture(["resolving"], [
    "--settle", "1000",
    "--ready-timeout", "8000",
  ]);
  const withoutWait = await capture(["resolving"], [
    "--settle", "1000",
    "--ready-timeout", "0",
  ]);

  assert.ok(
    withoutWait.ms < withWait.ms,
    `disabling readiness should be faster: ${withoutWait.ms}ms vs ${withWait.ms}ms`,
  );

  // With no wait the splash is still up at 1s — exactly the pre-change
  // behaviour, and exactly the problem. Here the splash is thin enough to be
  // classified blank, so no thumbnail survives at all; on a richer splash it
  // would simply be a much smaller picture. Either way it is materially worse
  // than the settled capture, which is the contract this test pins.
  const bytesOf = async (dir) => {
    try {
      return (await fs.stat(path.join(dir, "resolving.jpg"))).size;
    } catch {
      return 0;
    }
  };

  const splashBytes = await bytesOf(withoutWait.outDir);
  const readyBytes = await bytesOf(withWait.outDir);

  assert.ok(readyBytes > 8000, `waiting should yield real content, got ${readyBytes}b`);
  assert.ok(
    splashBytes < readyBytes,
    `no-wait capture (${splashBytes}b) should be worse than the settled one (${readyBytes}b)`,
  );
}, { timeout: 180_000 });
