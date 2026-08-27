import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright";
import { classifyPage } from "./lib/page-health.mjs";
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

/** Signals gathered inside the page, kept small and serialisable. */
const COLLECT_SIGNALS = `(() => {
  const body = document.body;
  return {
    title: document.title || "",
    text: body ? (body.innerText || "").slice(0, 4000) : "",
    elementCount: document.querySelectorAll("*").length,
  };
})()`;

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

async function capture(context, target, options) {
  const page = await context.newPage();
  const started = Date.now();
  let navigationError = null;
  let status = null;

  try {
    const response = await page.goto(target.url, {
      waitUntil: "load",
      timeout: options.timeout,
    });
    status = response ? response.status() : null;

    // Give a client-rendered app time to paint before judging it blank.
    await page.waitForTimeout(options.settle);
  } catch (error) {
    navigationError = error.message.split("\n")[0];
  }

  let signals = { title: "", text: "", elementCount: 0 };
  let image = null;

  if (!navigationError) {
    try {
      signals = await page.evaluate(COLLECT_SIGNALS);
      image = await page.screenshot({ type: "jpeg", quality: options.quality });
    } catch (error) {
      navigationError = `capture failed: ${error.message.split("\n")[0]}`;
    }
  }

  await page.close();

  const verdict = classifyPage({
    navigationError,
    status,
    title: signals.title,
    text: signals.text,
    elementCount: signals.elementCount,
    imageBytes: image ? image.length : 0,
  });

  return { ...verdict, status, image, ms: Date.now() - started };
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
      };

      done += 1;
      const label = result.ok ? "ok" : result.failures.join(",");
      console.log(
        `[${done}/${targets.length}] ${label.padEnd(22)} ${target.slug}  ${
          result.ok ? "" : result.detail.join("; ")
        }`,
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
