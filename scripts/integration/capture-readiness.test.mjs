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
 * Drives the real capture script against local pages reproducing the failure
 * modes seen in production. Needs a browser, so it is kept out of `npm test`:
 * run it with `npm run test:capture`.
 */

const PAGES = {
  english: `<!doctype html><meta charset="utf-8"><title>English</title><h1>English interface</h1><p>This app has not translated its homepage.</p>`,
  // Main thread busy for 60s. No page-side timeout can be honoured while this
  // runs, which is exactly why the parent must hold the real budget.
  blocked: `<!doctype html><meta charset="utf-8"><title>Blocked</title>
    <div class="spinner" style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font-size:32px">99%</div>
    <script>addEventListener('load',()=>setTimeout(()=>{const e=Date.now()+60000;while(Date.now()<e){Math.sqrt(Math.random());}},150))</script>`,

  // Content is in the DOM from the start, hidden behind a splash overlay that
  // clears at 3s. That is the shape the live run hit: healthy signals, but a
  // picture of a spinner. Signals stay rich, the JPEG stays small.
  resolving: `<!doctype html><meta charset="utf-8"><title>Resolving</title>
    <div id="a"><h1>ئۇيغۇر رىۋايەتلىرى</h1><p>Uyghur folk narratives, retold.</p>
    <script>document.write(Array.from({length:60},(_,i)=>'<article><h2>Story '+(i+1)+'</h2><p>A traveller reaches the oasis at dusk, and the whole town wakes around him.</p></article>').join(''))</script>
    </div>
    <div id="s" class="loader" style="position:fixed;inset:0;background:#111;color:#fff;display:flex;align-items:center;justify-content:center">Loading...</div>
    <script>setTimeout(()=>{document.getElementById('s').remove();},3000)</script>`,

  // Same shape, but the overlay never clears: no retry can improve on it.
  permanent: `<!doctype html><meta charset="utf-8"><title>Permanent</title>
    <div><h1>ئۇيغۇر قەھرىمانلىرى</h1><p>Uyghur heroes and historical figures, illustrated.</p>
    <script>document.write(Array.from({length:60},(_,i)=>'<article><h2>Figure '+(i+1)+'</h2><p>A short account of a life spent on the northern road.</p></article>').join(''))</script>
    </div>
    <div class="loader" style="position:fixed;inset:0;background:#101014;display:flex;align-items:center;justify-content:center;color:#888">Loading...</div>`,

  fast: `<!doctype html><meta charset="utf-8"><title>Fast</title>
    <h1>ئۇيغۇرچە كالېندار</h1><p>Month, week and day views for planning ahead.</p>
    <script>document.write(Array.from({length:60},(_,i)=>'<div style="padding:8px;border-bottom:1px solid #ddd">Row '+(i+1)+' of the calendar grid, with a description.</div>').join(''))</script>`,
};

let server;
let baseUrl;
let workDir;
/** Inside public/ so `shot` URLs are produced, but never public/shots. */
let publicTestDir;

test.before(async () => {
  server = http.createServer((req, res) => {
    const name = req.url.slice(1).split("?")[0];
    const body = PAGES[name];
    if (!body) return void res.writeHead(404).end("no such fixture");
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(body);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  workDir = await fs.mkdtemp(path.join(os.tmpdir(), "idirak-capture-"));
  publicTestDir = await fs.mkdtemp(path.join(projectRoot, "public", ".itest-"));
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await fs.rm(workDir, { recursive: true, force: true });
  await fs.rm(publicTestDir, { recursive: true, force: true });
});

async function makeRun(slugs, extraArgs = [], seed = {}) {
  const id = Math.random().toString(36).slice(2, 8);
  const targetsPath = path.join(workDir, `targets-${id}.json`);
  const manifestPath = path.join(workDir, `manifest-${id}.json`);
  const outDir = path.join(publicTestDir, `shots-${id}`);
  await fs.mkdir(outDir, { recursive: true });

  // Optionally seed an existing thumbnail and manifest, as a real repo has.
  for (const [slug, bytes] of Object.entries(seed.shots ?? {})) {
    const buffer = Buffer.alloc(bytes, 0x20);
    buffer[0] = 0xff; buffer[1] = 0xd8; buffer[2] = 0xff;
    buffer[bytes - 2] = 0xff; buffer[bytes - 1] = 0xd9;
    await fs.writeFile(path.join(outDir, `${slug}.jpg`), buffer);
  }
  if (seed.manifest) {
    await fs.writeFile(manifestPath, JSON.stringify(seed.manifest, null, 2));
  }

  await fs.writeFile(
    targetsPath,
    JSON.stringify(slugs.map((s) => ({ slug: s.slug ?? s, name: s.slug ?? s, url: `${baseUrl}/${s.page ?? s}` }))),
  );

  const args = [
    "scripts/capture-shots.mjs",
    "--targets", targetsPath,
    "--manifest", manifestPath,
    "--out", outDir,
    ...extraArgs,
  ];
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    args.push("--executable", process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE);
  }

  const startedAt = Date.now();
  let stdout = "";
  try {
    ({ stdout } = await run(process.execPath, args, { cwd: projectRoot, maxBuffer: 8 << 20 }));
  } catch (error) {
    stdout = error.stdout ?? "";
  }
  return {
    ms: Date.now() - startedAt,
    stdout,
    manifest: JSON.parse(await fs.readFile(manifestPath, "utf8")),
    outDir,
  };
}

const sizeOf = async (dir, slug) => {
  try { return (await fs.stat(path.join(dir, `${slug}.jpg`))).size; } catch { return 0; }
};

test("the hard budget terminates a wedged capture", async () => {
  const hard = 8000;
  const result = await makeRun([{ slug: "blocked", page: "blocked" }], [
    "--settle", "1000", "--ready-timeout", "3000",
    "--capture-timeout", "20000", "--hard-timeout", String(hard),
    "--concurrency", "1", "--no-retry",
  ]);
  // The page blocks for 60s and capture-timeout alone is 20s, so only a
  // parent-side kill can bring this in near the hard budget.
  assert.ok(result.ms < hard + 20000, `run took ${result.ms}ms with a ${hard}ms hard budget`);
  assert.equal(result.manifest.projects.blocked.captureStatus, "timeout");
}, { timeout: 180_000 });

test("a capture timeout does not turn a healthy project unhealthy", async () => {
  const result = await makeRun([{ slug: "blocked", page: "blocked" }], [
    "--settle", "500", "--ready-timeout", "2000",
    "--hard-timeout", "7000", "--concurrency", "1", "--no-retry",
  ], {
    manifest: { checkedAt: null, total: 1, healthy: 1, projects: { blocked: { ok: true, status: 200 } } },
  });
  const entry = result.manifest.projects.blocked;
  assert.equal(entry.ok, true, `expected health preserved, got ${JSON.stringify(entry)}`);
  assert.equal(entry.captureStatus, "timeout");
  assert.equal(entry.shotUpdated, false);
}, { timeout: 180_000 });

test("an existing thumbnail survives a capture timeout", async () => {
  const result = await makeRun([{ slug: "blocked", page: "blocked" }], [
    "--settle", "500", "--ready-timeout", "2000",
    "--hard-timeout", "7000", "--concurrency", "1", "--no-retry",
  ], { shots: { blocked: 24_000 } });

  assert.equal(await sizeOf(result.outDir, "blocked"), 24_000, "the good thumbnail must be untouched");
  assert.ok(
    result.manifest.projects.blocked.shot?.endsWith("/blocked.jpg"),
    "the surviving thumbnail must still be referenced",
  );
}, { timeout: 180_000 });

test("the manifest never names a thumbnail that is not on disk", async () => {
  const result = await makeRun([{ slug: "blocked", page: "blocked" }], [
    "--settle", "500", "--ready-timeout", "2000",
    "--hard-timeout", "7000", "--concurrency", "1", "--no-retry",
  ]);
  const entry = result.manifest.projects.blocked;
  if (entry.shot) {
    assert.ok(await sizeOf(result.outDir, "blocked") > 0, "shot names a missing file");
  } else {
    assert.equal(await sizeOf(result.outDir, "blocked"), 0);
  }
}, { timeout: 180_000 });

test("a successful capture atomically replaces the previous thumbnail", async () => {
  const result = await makeRun([{ slug: "fast", page: "fast" }], [
    "--settle", "500", "--concurrency", "1", "--no-retry",
  ], { shots: { fast: 3_000 } });

  const bytes = await sizeOf(result.outDir, "fast");
  assert.ok(bytes > 3_000, `expected replacement, still ${bytes} bytes`);
  assert.equal(result.manifest.projects.fast.shotUpdated, true);
  assert.equal(result.manifest.projects.fast.captureStatus, "ok");

  const leftovers = (await fs.readdir(result.outDir)).filter((f) => !f.endsWith(".jpg"));
  assert.deepEqual(leftovers, [], "temp files must not be left behind");
}, { timeout: 180_000 });

test("one wedged project does not hold up the rest of the queue", async () => {
  const result = await makeRun(
    [{ slug: "blocked", page: "blocked" }, { slug: "fast", page: "fast" }, { slug: "resolving", page: "resolving" }],
    ["--settle", "500", "--ready-timeout", "2000", "--hard-timeout", "9000",
     "--concurrency", "2", "--no-retry"],
  );
  assert.equal(result.manifest.projects.fast.captureStatus, "ok");
  assert.equal(result.manifest.projects.resolving.captureStatus, "ok");
  assert.ok(await sizeOf(result.outDir, "fast") > 8_000);
}, { timeout: 240_000 });

test("a filtered run preserves unrelated thumbnails and entries", async () => {
  const seedManifest = {
    checkedAt: null, total: 2, healthy: 2,
    projects: {
      fast: { ok: true, status: 200, shot: "/seed/fast.jpg", captureStatus: "ok", shotUpdated: true },
      keeper: { ok: true, status: 200, shot: "/seed/keeper.jpg", captureStatus: "ok", shotUpdated: true },
    },
  };
  const result = await makeRun(
    [{ slug: "fast", page: "fast" }, { slug: "keeper", page: "fast" }],
    ["--only", "fast", "--settle", "500", "--concurrency", "1", "--no-retry"],
    { shots: { fast: 3_000, keeper: 21_000 }, manifest: seedManifest },
  );

  assert.ok(result.manifest.projects.keeper, "the untouched entry must survive");
  assert.ok(result.manifest.projects.keeper.shot?.endsWith("/keeper.jpg"));
  assert.equal(await sizeOf(result.outDir, "keeper"), 21_000, "its thumbnail must be untouched");
}, { timeout: 180_000 });

test("a poor concurrent capture gets one isolated retry that can improve it", async () => {
  const result = await makeRun([{ slug: "resolving", page: "resolving" }], [
    // Too short to clear the 3s splash first time; the retry doubles both.
    "--settle", "300", "--ready-timeout", "1200", "--concurrency", "1",
  ]);
  assert.match(result.stdout, /Retrying 1 poor capture/);
  assert.match(result.stdout, /improved\s+resolving/);
  assert.ok(await sizeOf(result.outDir, "resolving") > 8_000, "retry should install real content");
  assert.equal(result.manifest.projects.resolving.shotUpdated, true);
}, { timeout: 240_000 });

test("a failed retry leaves the earlier thumbnail in place", async () => {
  const result = await makeRun([{ slug: "permanent", page: "permanent" }], [
    "--settle", "300", "--ready-timeout", "800", "--concurrency", "1",
  ], { shots: { permanent: 30_000 } });

  assert.equal(
    await sizeOf(result.outDir, "permanent"), 30_000,
    "a retry that cannot beat the previous thumbnail must not replace it",
  );
  assert.ok(result.manifest.projects.permanent.shot?.endsWith("/permanent.jpg"));
}, { timeout: 240_000 });

test("a fast healthy page is unaffected by all of this", async () => {
  const result = await makeRun([{ slug: "fast", page: "fast" }], [
    "--settle", "500", "--concurrency", "1", "--no-retry",
  ]);
  const entry = result.manifest.projects.fast;
  assert.equal(entry.ok, true);
  assert.equal(entry.captureStatus, "ok");
  assert.equal(entry.shotUpdated, true);
  assert.ok(!entry.capturedWhileLoading);
  assert.ok(await sizeOf(result.outDir, "fast") > 8_000);
}, { timeout: 180_000 });


test("an English capture cannot replace the previous Uyghur thumbnail or its version", async () => {
  const seed = {
    checkedAt: null, total: 1, healthy: 1,
    projects: { english: { ok: true, status: 200, shot: "/seed/english.jpg", shotLanguage: "ug", shotVersion: "previous-version", shotCapturedAt: "2026-09-30" } },
  };
  const result = await makeRun(["english"], ["--concurrency", "1", "--no-retry"], {shots:{english:24000},manifest:seed});
  assert.equal(await sizeOf(result.outDir, "english"),24000);
  assert.equal(result.manifest.projects.english.shotUpdated,false);
  assert.equal(result.manifest.projects.english.shotLanguage,"ug");
  assert.equal(result.manifest.projects.english.shotVersion,"previous-version");
});
