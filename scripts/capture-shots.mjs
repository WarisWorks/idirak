import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { readProjectTargets } from "./lib/project-data.mjs";
import {
  mergeProjects,
  reportableFailures,
  summarize,
  unvisitedFailures,
} from "./lib/health-manifest.mjs";
import {
  buildManifestEntry,
  CAPTURE_STATUS,
  isSuspiciousCapture,
  isValidJpeg,
  retryIsBetter,
} from "./lib/capture-result.mjs";
import { READINESS_DEFAULTS } from "./lib/page-readiness.mjs";

const projectRoot = process.cwd();
const WORKER = path.join(projectRoot, "scripts/lib/capture-worker.mjs");

const DEFAULTS = {
  executable: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || null,
  out: "public/shots",
  manifest: "public/project-health.json",
  concurrency: 4,
  timeout: 30_000,
  settle: 2_000,
  readyTimeout: READINESS_DEFAULTS.timeout,
  readyInterval: READINESS_DEFAULTS.interval,
  captureTimeout: 15_000,
  /**
   * The real safety boundary: wall-clock budget for one project's worker
   * process, enforced by the parent with a signal. Every page-side timeout is
   * advisory — a wedged renderer can ignore all of them — so this is the only
   * bound that always holds.
   */
  hardTimeout: 45_000,
  /** Disable the one bounded retry for a poor-looking capture. */
  retry: true,
  viewport: { width: 1280, height: 800 },
  scale: 0.5,
  quality: 72,
};

function parseArgs(argv) {
  const options = { ...DEFAULTS, targets: null, only: null };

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
      case "--concurrency": options.concurrency = Number(consume()); break;
      case "--timeout": options.timeout = Number(consume()); break;
      case "--settle": options.settle = Number(consume()); break;
      case "--ready-timeout": options.readyTimeout = Number(consume()); break;
      case "--ready-interval": options.readyInterval = Number(consume()); break;
      case "--capture-timeout": options.captureTimeout = Number(consume()); break;
      case "--hard-timeout": options.hardTimeout = Number(consume()); break;
      case "--no-retry": options.retry = false; break;
      case "--help":
        console.log(
          [
            "Capture a thumbnail per project and check the page actually serves.",
            "",
            "  --targets <file>      JSON [{slug,url,name}] instead of the registry",
            "  --only <a,b>          restrict to these slugs",
            "  --out <dir>           thumbnail directory (default public/shots)",
            "  --manifest <file>     health manifest (default public/project-health.json)",
            "  --executable <path>   Chromium binary (env PLAYWRIGHT_CHROMIUM_EXECUTABLE)",
            "  --concurrency <n>     parallel workers (default 4)",
            "  --timeout <ms>        navigation timeout (default 30000)",
            "  --settle <ms>         paint budget after load (default 2000)",
            "  --ready-timeout <ms>  bounded wait while still loading; 0 disables (default 6000)",
            "  --ready-interval <ms> readiness poll gap (default 400)",
            "  --capture-timeout <ms>  per page operation bound (default 15000)",
            "  --hard-timeout <ms>   wall-clock budget per project, enforced by",
            "                        killing the worker process (default 45000)",
            "  --no-retry            skip the single bounded retry for poor captures",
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

async function readManifest(manifestPath) {
  try {
    const parsed = JSON.parse(await fsp.readFile(manifestPath, "utf8"));
    if (parsed && typeof parsed.projects === "object" && parsed.projects) return parsed;
  } catch {
    // No manifest yet, or one this version cannot read: start clean.
  }
  return { projects: {} };
}

async function fileExists(filePath) {
  try {
    const stat = await fsp.stat(filePath);
    return stat.isFile() && stat.size > 0;
  } catch {
    return false;
  }
}

/**
 * Runs one capture in a child process under a wall-clock budget the parent
 * enforces itself.
 *
 * This is the whole point of the worker split. Playwright's own timeouts are
 * requests to a renderer that may never answer; SIGKILL is not. Nothing here
 * awaits anything owned by the page, so a wedged project costs its budget and
 * no more, and cannot hold up the queue behind it.
 */
function runWorker(job, hardTimeout) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [WORKER, JSON.stringify(job)], {
      cwd: projectRoot,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let settled = false;
    let stdout = "";
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", () => {});

    const finish = (outcome) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(outcome);
    };

    const timer = setTimeout(() => {
      // SIGKILL, not SIGTERM: a process blocked inside a native call may never
      // reach a handler, and the guarantee has to hold even then.
      child.kill("SIGKILL");
      finish({ timedOut: true });
    }, hardTimeout);

    child.on("error", () => finish({ timedOut: false, spawnFailed: true }));

    child.on("exit", () => {
      const marker = stdout.lastIndexOf("RESULT:");
      if (marker === -1) return finish({ timedOut: false });
      try {
        finish({ timedOut: false, result: JSON.parse(stdout.slice(marker + 7).trim()) });
      } catch {
        finish({ timedOut: false });
      }
    });
  });
}

/**
 * Installs a captured temp file over the real thumbnail, atomically.
 *
 * The existing file is only ever replaced by `rename`, which is atomic on the
 * same filesystem, and only after the new bytes have been validated. A capture
 * that fails, times out, or produces a broken file leaves the old thumbnail
 * exactly where it was — a failed refresh must never make the directory worse
 * than it was before the refresh.
 */
async function installShot(tempPath, finalPath, { existingBytes = 0, suspicious = false } = {}) {
  if (!tempPath) return { installed: false, bytes: 0 };

  let buffer;
  try {
    buffer = await fsp.readFile(tempPath);
  } catch {
    return { installed: false, bytes: 0 };
  }

  if (!isValidJpeg(buffer)) {
    await fsp.rm(tempPath, { force: true });
    return { installed: false, bytes: buffer.length };
  }

  // A capture that looks like a splash must not displace a better thumbnail
  // that is already on disk. Replacing a real screenshot with a spinner is
  // still making the directory worse, even though the capture "succeeded".
  if (suspicious && existingBytes > 0 && buffer.length <= existingBytes) {
    await fsp.rm(tempPath, { force: true });
    return { installed: false, bytes: buffer.length, keptBetter: true };
  }

  await fsp.rename(tempPath, finalPath);
  return { installed: true, bytes: buffer.length };
}

/** Size of a file on disk, or 0 when it is absent. */
async function sizeOf(filePath) {
  try {
    return (await fsp.stat(filePath)).size;
  } catch {
    return 0;
  }
}

function buildJob(target, options, tempDir) {
  const id = randomUUID();
  return {
    slug: target.slug,
    url: target.url,
    tempPath: path.join(tempDir, `${id}.jpg`),
    resultPath: path.join(tempDir, `${id}.json`),
    executable: options.executable,
    timeout: options.timeout,
    settle: options.settle,
    readyTimeout: options.readyTimeout,
    readyInterval: options.readyInterval,
    captureTimeout: options.captureTimeout,
    viewport: options.viewport,
    scale: options.scale,
    quality: options.quality,
  };
}

async function captureOne(target, options, tempDir, overrides = {}) {
  const job = { ...buildJob(target, options, tempDir), ...overrides };
  const outcome = await runWorker(job, overrides.hardTimeout ?? options.hardTimeout);

  if (outcome.timedOut) {
    await fsp.rm(job.tempPath, { force: true });
    return { captureStatus: CAPTURE_STATUS.TIMEOUT, job };
  }
  if (!outcome.result || outcome.result.workerError) {
    await fsp.rm(job.tempPath, { force: true });
    return {
      captureStatus: CAPTURE_STATUS.FAILED,
      job,
      workerError: outcome.result?.workerError,
    };
  }

  return { captureStatus: CAPTURE_STATUS.OK, job, ...outcome.result };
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
  const manifestPath = path.resolve(projectRoot, options.manifest);
  const tempDir = path.join(outDir, ".capture-tmp");

  await fsp.mkdir(outDir, { recursive: true });
  await fsp.mkdir(tempDir, { recursive: true });

  const webPath = (filePath) => {
    const relative = path.relative(publicDir, filePath);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) return null;
    return `/${relative.split(path.sep).join("/")}`;
  };

  const previous = await readManifest(manifestPath);

  console.log(
    `Capturing ${targets.length} project pages (concurrency ${options.concurrency}, hard timeout ${options.hardTimeout}ms)...\n`,
  );

  const results = {};
  const suspicious = [];
  let cursor = 0;
  let done = 0;

  async function settleProject(target, capture) {
    const finalPath = path.join(outDir, `${target.slug}.jpg`);
    const hadShot = await fileExists(finalPath);

    const existingBytes = await sizeOf(finalPath);

    let installed = { installed: false, bytes: 0 };
    if (capture.captureStatus === CAPTURE_STATUS.OK && capture.verdict?.ok && capture.previewLanguage === "ug") {
      installed = await installShot(capture.tempPath, finalPath, {
        existingBytes,
        suspicious: isSuspiciousCapture({
          captureStatus: capture.captureStatus,
          bytes: capture.bytes ?? 0,
          capturedWhileLoading: capture.capturedWhileLoading,
          ok: true,
        }),
      });
    } else if (capture.tempPath) {
      // Not installed: an unhealthy page's picture is never shown (the site
      // hides thumbnails for failing projects), and a stale good one is worth
      // more than a fresh picture of a 404.
      await fsp.rm(capture.tempPath, { force: true });
    }

    const shotExists = installed.installed || hadShot;
    const verdict = capture.verdict ?? {
      ok: false,
      failures: ["unreachable"],
      detail: [
        capture.captureStatus === CAPTURE_STATUS.TIMEOUT
          ? `capture exceeded its ${options.hardTimeout}ms hard budget`
          : (capture.workerError ?? "capture worker produced no result"),
      ],
    };

    // A capture problem is never a health verdict. When the worker was killed
    // we learned nothing about the application, so a project that was healthy
    // stays healthy on its previous evidence.
    const previousEntry = previous.projects[target.slug];
    const healthVerdict =
      capture.captureStatus === CAPTURE_STATUS.OK
        ? verdict
        : previousEntry
          ? { ok: previousEntry.ok, failures: previousEntry.failures ?? [], detail: previousEntry.detail ?? [] }
          : { ok: true, failures: [], detail: [] };

    results[target.slug] = buildManifestEntry({
      verdict: healthVerdict,
      status: capture.status ?? previousEntry?.status ?? null,
      captureStatus: capture.captureStatus,
      shotUrl: shotExists ? webPath(finalPath) : null,
      shotUpdated: installed.installed,
      capturedWhileLoading: Boolean(capture.capturedWhileLoading),
    });

    const entry = results[target.slug];
    if (installed.installed) {
      entry.shotLanguage = "ug";
      entry.shotVersion = createHash("sha256").update(await fsp.readFile(finalPath)).digest("hex").slice(0, 12);
      entry.shotCapturedAt = new Date().toISOString();
      entry.shotSourceUrl = capture.sourceUrl ?? target.url;
    } else if (previousEntry?.shot) {
      for (const key of ["shotLanguage", "shotVersion", "shotCapturedAt", "shotSourceUrl"]) {
        if (previousEntry[key] !== undefined) entry[key] = previousEntry[key];
      }
    }

    if (
      options.retry &&
      isSuspiciousCapture({
        captureStatus: capture.captureStatus,
        bytes: installed.bytes || capture.bytes || 0,
        capturedWhileLoading: capture.capturedWhileLoading,
        ok: healthVerdict.ok,
      })
    ) {
      // Compare a retry against whatever is actually on disk now, which is the
      // better of the previous thumbnail and this capture.
      suspicious.push({
        target,
        bytes: await sizeOf(finalPath),
        finalPath,
      });
    }

    done += 1;
    const label =
      capture.captureStatus === CAPTURE_STATUS.TIMEOUT
        ? "capture timed out"
        : capture.captureStatus === CAPTURE_STATUS.FAILED
          ? "capture failed"
          : healthVerdict.ok
            ? installed.installed
              ? "ok"
              : "ok (thumbnail kept)"
            : healthVerdict.failures.join(",");

    console.log(`[${done}/${targets.length}] ${label.padEnd(22)} ${target.slug}`);
  }

  async function worker() {
    while (cursor < targets.length) {
      const target = targets[cursor++];
      await settleProject(target, await captureOne(target, options, tempDir));
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(options.concurrency, targets.length) }, worker),
  );

  // One bounded retry, run alone with a longer settle. Concurrency makes a slow
  // page slower, so a capture that competed with three others can land on a
  // splash that an isolated attempt clears.
  if (suspicious.length) {
    console.log(`\nRetrying ${suspicious.length} poor capture(s) in isolation...`);
    for (const { target, bytes, finalPath } of suspicious) {
      const retry = await captureOne(target, options, tempDir, {
        settle: options.settle * 2,
        readyTimeout: options.readyTimeout * 2,
      });

      let improved = false;
      if (retry.captureStatus === CAPTURE_STATUS.OK && retry.verdict?.ok && retry.previewLanguage === "ug" && retry.tempPath) {
        const buffer = await fsp.readFile(retry.tempPath).catch(() => null);
        if (buffer && retryIsBetter(buffer, bytes)) {
          await fsp.rename(retry.tempPath, finalPath);
          improved = true;
        }
      }
      if (!improved && retry.tempPath) await fsp.rm(retry.tempPath, { force: true });

      const entry = results[target.slug];
      if (improved) {
        entry.shot = webPath(finalPath);
        entry.shotUpdated = true;
        entry.shotLanguage = "ug";
        entry.shotVersion = createHash("sha256").update(await fsp.readFile(finalPath)).digest("hex").slice(0, 12);
        entry.shotCapturedAt = new Date().toISOString();
        entry.shotSourceUrl = retry.sourceUrl ?? target.url;
        delete entry.capturedWhileLoading;
      }
      console.log(`  ${improved ? "improved" : "kept previous"}  ${target.slug}`);
    }
  }

  await fsp.rm(tempDir, { recursive: true, force: true });

  const filtered = Boolean(options.only);
  const ordered = mergeProjects(previous.projects, results, { filtered });

  // Last line of defence for the manifest invariant: a `shot` must name a file
  // that exists right now, including entries carried over from earlier runs.
  for (const [slug, entry] of Object.entries(ordered)) {
    if (!entry.shot) continue;
    if (!(await fileExists(path.join(outDir, `${slug}.jpg`)))) delete entry.shot;
  }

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
      (filtered ? ` (${visited} visited this run).` : "."),
  );

  const notRefreshed = Object.entries(results).filter(
    ([, entry]) => entry.captureStatus !== CAPTURE_STATUS.OK,
  );
  if (notRefreshed.length) {
    console.log(
      `\nThumbnail not refreshed (${notRefreshed.length}): ` +
        notRefreshed.map(([slug, e]) => `${slug} (${e.captureStatus})`).join(", ") +
        `\n  These projects kept whatever thumbnail they already had.`,
    );
  }

  if (failed.length) {
    console.log(`\nNeeds attention (${failed.length}):`);
    for (const [slug, entry] of failed) {
      console.log(`  ${slug} — ${(entry.failures ?? []).join(", ")}`);
      for (const line of entry.detail ?? []) console.log(`    ${line}`);
    }
    process.exitCode = 1;
  }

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
