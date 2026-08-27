import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright";
import { classifyPage } from "./lib/page-health.mjs";
import {
  READINESS_DEFAULTS,
  READINESS_PREDICATE,
} from "./lib/page-readiness.mjs";
import { readProjectTargets } from "./lib/project-data.mjs";
import {
  mergeProjects,
  reportableFailures,
  summarize,
  unvisitedFailures,
} from "./lib/health-manifest.mjs";

const projectRoot = process.cwd();

const DEFAULTS = {
  /**
   * Path to a Chromium binary. Leave unset to use the one Playwright installed
   * (`npx playwright install chromium`); set it when the image already ships a
   * compatible Chromium, which is common in CI and dev containers.
   */
  executable: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || null,
  out: "public/shots",
  manifest: "public/project-health.json",
  concurrency: 4,
  timeout: 30_000,
  /** Time a client-rendered app gets to paint after load fires. */
  settle: 2_000,
  /**
   * Extra budget, on top of `settle`, for a page still showing a splash or
   * progress screen. Spent only while the page still looks unready, so a page
   * that is already done costs one extra poll rather than the whole budget.
   */
  readyTimeout: READINESS_DEFAULTS.timeout,
  readyInterval: READINESS_DEFAULTS.interval,
  /**
   * Upper bound for each page operation that needs the renderer's main thread
   * (reading signals, taking the picture). A page busy-looping in JS cannot
   * serve either, so both are bounded rather than left on Playwright's 30s
   * default, which is most of a minute for one stuck project.
   */
  captureTimeout: 15_000,
  viewport: { width: 1280, height: 800 },
  /** Halves the pixel dimensions, so a 1280x800 view lands as a 640x400 thumb. */
  scale: 0.5,
  quality: 72,
};

function parseArgs(argv) {
  const options = { ...DEFAULTS, targets: null, only: null, keepFailures: null };

  for (let i = 0; i < argv.length; i += 1) {
    const [flag, inline] = argv[i].split("=");
    const value = inline ?? argv[i + 1];
    const consume = () => {
      if (inline === undefined) i += 1;
      return value;
    };

    switch (flag) {
      case "--targets": options.targets = consume(); break;
      case "--executable": options.executable = consume(); break;
      case "--only": options.only = consume().split(","); break;
      case "--out": options.out = consume(); break;
      case "--manifest": options.manifest = consume(); break;
      case "--keep-failures": options.keepFailures = consume(); break;
      case "--concurrency": options.concurrency = Number(consume()); break;
      case "--timeout": options.timeout = Number(consume()); break;
      case "--settle": options.settle = Number(consume()); break;
      case "--ready-timeout": options.readyTimeout = Number(consume()); break;
      case "--ready-interval": options.readyInterval = Number(consume()); break;
      case "--capture-timeout": options.captureTimeout = Number(consume()); break;
      case "--help":
        console.log(
          [
            "Capture a thumbnail per project and check the page actually serves.",
            "",
            "  --targets <file>    JSON [{slug,url,name}] instead of the project registry",
            "  --executable <path> Chromium binary to use (env PLAYWRIGHT_CHROMIUM_EXECUTABLE)",
            "  --only <a,b>        restrict to these slugs",
            "  --out <dir>         thumbnail directory (default public/shots)",
            "  --manifest <file>   health manifest (default public/project-health.json)",
            "  --keep-failures <dir>  also save captures of failing pages",
            "  --concurrency <n>   parallel pages (default 4)",
            "  --timeout <ms>      navigation timeout (default 30000)",
            "  --settle <ms>       paint budget after load (default 2000)",
            "  --ready-timeout <ms>  extra wait while a page still looks like it is",
            "                        loading; 0 disables (default 6000)",
            "  --ready-interval <ms> readiness poll gap (default 400)",
            "  --capture-timeout <ms>  per-operation bound for reading the page and",
            "                        taking the picture (default 15000)",
          ].join("\n"),
        );
        process.exit(0);
        break;
      default:
        if (flag.startsWith("--")) {
          console.error(`Unknown option: ${flag}`);
          process.exit(2);
        }
    }
  }

  return options;
}

async function loadTargets(options) {
  if (options.targets) {
    const raw = await fsp.readFile(path.resolve(projectRoot, options.targets), "utf8");
    return JSON.parse(raw);
  }

  return readProjectTargets();
}

/**
 * Signals gathered inside the page, kept small and serialisable. Unchanged
 * from the original measurement — `innerText` and the same slice — so health
 * classification sees exactly what it always did.
 */
const COLLECT_SIGNALS_FN = `() => {
  const body = document.body;
  return {
    title: document.title || "",
    text: body ? (body.innerText || "").slice(0, 4000) : "",
    elementCount: document.querySelectorAll("*").length,
  };
}`;

/** Existing manifest, or an empty one when absent or unreadable. */
async function readManifest(manifestPath) {
  try {
    const parsed = JSON.parse(await fsp.readFile(manifestPath, "utf8"));
    if (parsed && typeof parsed.projects === "object" && parsed.projects) {
      return parsed;
    }
  } catch {
    // No manifest yet, or one this version cannot read: start clean.
  }
  return { projects: {} };
}

/**
 * Wait, bounded, for the page to stop looking like it is loading.
 *
 * One `waitForFunction` does the whole job: Playwright owns the deadline and
 * enforces it on the Node side, so a page whose main thread is busy cannot
 * overrun the budget. It also tears down its own polling loop on timeout,
 * which a Node-side loop racing a timer cannot do — losing a race does not
 * cancel an outstanding `page.evaluate`, it just stops waiting for it.
 */
async function waitForReadiness(page, options) {
  if (options.readyTimeout <= 0) {
    return { waitedMs: 0, ready: true, stillLoading: false };
  }

  const startedAt = Date.now();

  try {
    await page.waitForFunction(READINESS_PREDICATE, undefined, {
      timeout: options.readyTimeout,
      polling: options.readyInterval,
    });
    return { waitedMs: Date.now() - startedAt, ready: true, stillLoading: false };
  } catch {
    // Budget spent without the page settling. It never reported ready, so by
    // definition it still looked like it was loading.
    return { waitedMs: Date.now() - startedAt, ready: false, stillLoading: true };
  }
}

/**
 * Read the health signals under a Playwright-enforced bound.
 *
 * `page.evaluate` takes no timeout, so it is wrapped in a `waitForFunction`
 * whose predicate returns the signals object. Truthy resolves on the first
 * poll, and the deadline is Playwright's.
 *
 * Returns `null` when the page could not be read in time — distinct from
 * "read the page and it was empty", which the caller must not conflate.
 */
async function collectSignals(page, options) {
  try {
    const handle = await page.waitForFunction(
      // Immediately invoked: Playwright evaluates a string predicate as an
      // expression, and a bare function expression would resolve as truthy
      // without ever running.
      `(${COLLECT_SIGNALS_FN})()`,
      undefined,
      { timeout: options.captureTimeout, polling: 500 },
    );
    try {
      return await handle.jsonValue();
    } finally {
      await handle.dispose().catch(() => {});
    }
  } catch {
    return null;
  }
}

/** Screenshot under an explicit bound; null rather than throwing on timeout. */
async function screenshot(page, options) {
  try {
    return await page.screenshot({
      type: "jpeg",
      quality: options.quality,
      timeout: options.captureTimeout,
      // Settle CSS animations so a spinner cannot keep the frame unstable.
      animations: "disabled",
    });
  } catch {
    return null;
  }
}

async function capture(context, target, options) {
  const page = await context.newPage();
  const started = Date.now();
  let navigationError = null;
  let status = null;
  let readiness = { waitedMs: 0, ready: true, stillLoading: false };
  let provisional = null;

  try {
    const response = await page.goto(target.url, {
      waitUntil: "load",
      timeout: options.timeout,
    });
    status = response ? response.status() : null;

    // Give a client-rendered app time to paint before judging it blank.
    await page.waitForTimeout(options.settle);

    // Then wait, bounded, for anything still mounting or showing a splash.
    readiness = await waitForReadiness(page, options);

    if (!readiness.ready) {
      // The page never settled, which on a busy main thread often means the
      // final screenshot will not come back either. Whatever was on screen
      // when the budget expired beats no thumbnail at all, so keep it as a
      // fallback. Waiting could only ever have improved on this frame.
      provisional = await screenshot(page, options);
    }
  } catch (error) {
    navigationError = error.message.split("\n")[0];
  }

  let signals = null;
  let image = null;

  if (!navigationError) {
    // Every remaining step needs the renderer's main thread. If the page never
    // settled and could not even be photographed, that thread is busy and the
    // rest will time out too — so stop rather than spending a full budget per
    // step proving the same thing three times over.
    const responsive = readiness.ready || provisional !== null;

    if (responsive) {
      signals = await collectSignals(page, options);
      image = (await screenshot(page, options)) ?? provisional;
    } else {
      image = provisional;
    }
  }

  await page.close().catch(() => {});

  const measured = signals !== null;
  const readSignals = signals ?? { title: "", text: "", elementCount: 0 };

  const verdict = classifyPage({
    navigationError,
    status,
    title: readSignals.title,
    text: readSignals.text,
    elementCount: readSignals.elementCount,
    imageBytes: image ? image.length : 0,
    // Distinguishes "read the page and it was empty" from "could not read the
    // page in time". Only the first is evidence of a blank page.
    measured,
  });

  return {
    ...verdict,
    status,
    image,
    readiness,
    // A page that served fine but could not be read or photographed within
    // budget is a thumbnail problem, not a health problem.
    unmeasured: !navigationError && (!measured || image === null),
    ms: Date.now() - started,
  };
}

async function run() {
  const options = parseArgs(process.argv.slice(2));
  let targets = await loadTargets(options);

  if (options.only) {
    const wanted = new Set(options.only);
    targets = targets.filter((target) => wanted.has(target.slug));
  }

  const outDir = path.resolve(projectRoot, options.out);
  const publicDir = path.resolve(projectRoot, "public");
  await fsp.mkdir(outDir, { recursive: true });

  /**
   * The manifest is read by the site, so a thumbnail is only addressable when
   * it lands inside `public/`. A run pointed elsewhere (a test, a dry run)
   * records the verdict without claiming a URL that would 404.
   */
  const webPath = (filePath) => {
    const relative = path.relative(publicDir, filePath);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
      return null;
    }
    return `/${relative.split(path.sep).join("/")}`;
  };
  if (options.keepFailures) {
    await fsp.mkdir(path.resolve(projectRoot, options.keepFailures), {
      recursive: true,
    });
  }

  console.log(
    `Capturing ${targets.length} project pages (concurrency ${options.concurrency})...\n`,
  );

  const browser = await chromium.launch(
    options.executable ? { executablePath: options.executable } : {},
  );
  const context = await browser.newContext({
    viewport: options.viewport,
    deviceScaleFactor: options.scale,
    // A project may look different to a phone; the directory shows desktop.
    userAgent:
      "Mozilla/5.0 (compatible; IdirakShots/1.0; +https://www.idirak.com/)",
  });

  const results = {};
  let cursor = 0;
  let done = 0;

  async function worker() {
    while (cursor < targets.length) {
      const target = targets[cursor++];
      const result = await capture(context, target, options);
      const shotPath = path.join(outDir, `${target.slug}.jpg`);

      if (result.ok && result.image) {
        await fsp.writeFile(shotPath, result.image);
      } else {
        // Never leave a stale thumbnail of a page that is now broken — the
        // card falls back to its icon instead of showing a screenshot of a 404.
        await fsp.rm(shotPath, { force: true });
        if (options.keepFailures && result.image) {
          await fsp.writeFile(
            path.resolve(projectRoot, options.keepFailures, `${target.slug}.jpg`),
            result.image,
          );
        }
      }

      const shotUrl = result.ok ? webPath(shotPath) : null;

      results[target.slug] = {
        ok: result.ok,
        status: result.status,
        ...(result.ok
          ? shotUrl
            ? { shot: shotUrl }
            : {}
          : { failures: result.failures, detail: result.detail }),
        // Thumbnail quality, not health: the page served fine, it just had not
        // finished painting when the readiness budget ran out.
        ...(result.readiness.stillLoading || result.unmeasured
          ? { capturedWhileLoading: true }
          : {}),
      };

      done += 1;
      const label = result.ok
        ? result.unmeasured
          ? "ok (capture timed out)"
          : result.readiness.stillLoading
            ? "ok (still loading)"
            : "ok"
        : result.failures.join(",");
      const note = result.ok
        ? result.readiness.waitedMs >= options.readyInterval
          ? `waited ${result.readiness.waitedMs}ms for content`
          : ""
        : result.detail.join("; ");
      console.log(
        `[${done}/${targets.length}] ${label.padEnd(22)} ${target.slug}  ${note}`,
      );
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(options.concurrency, targets.length) }, worker),
  );

  await context.close();
  await browser.close();

  const manifestPath = path.resolve(projectRoot, options.manifest);

  /**
   * Merge into whatever the manifest already holds. A filtered run only visits
   * some projects, so replacing the file wholesale would drop every other
   * project's entry and blank its thumbnail on the site even though the image
   * is still on disk. A full run still prunes entries whose project has left
   * the registry.
   */
  const previous = await readManifest(manifestPath);
  const ordered = mergeProjects(previous.projects, results, {
    filtered: Boolean(options.only),
  });
  const filtered = Boolean(options.only);
  const failed = reportableFailures(ordered, results, { filtered });
  const stale = unvisitedFailures(ordered, results, { filtered });
  const visited = Object.keys(results).length;

  const manifest = {
    checkedAt: new Date().toISOString(),
    ...summarize(ordered),
    projects: ordered,
  };

  await fsp.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(
    `\n${manifest.healthy}/${manifest.total} healthy` +
      (options.only ? ` (${visited} visited this run).` : "."),
  );

  if (failed.length) {
    console.log(`\nNeeds attention (${failed.length}):`);
    for (const [slug, entry] of failed) {
      console.log(`  ${slug} — ${entry.failures.join(", ")}`);
      for (const line of entry.detail) console.log(`    ${line}`);
    }
    process.exitCode = 1;
  }

  // Healthy only: a failing project is already reported above, and its
  // thumbnail was deleted, so its paint state is not the interesting part.
  const loading = Object.entries(ordered)
    .filter(([, entry]) => entry.ok && entry.capturedWhileLoading)
    .map(([slug]) => slug);

  // Thumbnail quality, never fatal — these projects are healthy.
  if (loading.length) {
    console.log(
      `\nCaptured while still loading (${loading.length}): ${loading.join(", ")}` +
        `\n  Their pages served fine; the thumbnail may show a splash screen.` +
        `\n  Retry one with: npm run shots -- --only <slug> --ready-timeout 12000`,
    );
  }

  // Reported, never fatal: this run did not re-check these.
  if (stale.length) {
    console.log(
      `\nStill failing from an earlier run, not re-checked (${stale.length}): ${stale.join(", ")}`,
    );
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
