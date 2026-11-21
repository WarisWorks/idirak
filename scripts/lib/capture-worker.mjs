/**
 * Captures one project, in its own process.
 *
 * Everything that can wedge on a stuck renderer lives here so the parent can
 * end it with a signal. The worker never writes to the real thumbnail: it
 * writes a temp file and reports where, leaving the parent to decide whether
 * that file is good enough to install.
 *
 * Protocol: the job arrives as JSON on argv[2]; the result is written to the
 * file named by `resultPath` and also printed as one line prefixed with
 * RESULT: so a killed worker can still be diagnosed from its output.
 */

import fsp from "node:fs/promises";
import process from "node:process";
import { chromium } from "playwright";
import { classifyPage } from "./page-health.mjs";
import { previewLanguage, selectUyghurPreview } from "./preview-language.mjs";
import { READINESS_PREDICATE } from "./page-readiness.mjs";

const COLLECT_SIGNALS_FN = `() => {
  const body = document.body;
  return {
    title: document.title || "",
    text: body ? (body.innerText || "").slice(0, 4000) : "",
    elementCount: document.querySelectorAll("*").length,
    lang: document.documentElement.lang,
    heading: document.querySelector("h1")?.innerText || "",
  };
}`;

async function waitForReadiness(page, job) {
  if (job.readyTimeout <= 0) {
    return { waitedMs: 0, ready: true, stillLoading: false };
  }
  const startedAt = Date.now();
  try {
    await page.waitForFunction(READINESS_PREDICATE, undefined, {
      timeout: job.readyTimeout,
      polling: job.readyInterval,
    });
    return { waitedMs: Date.now() - startedAt, ready: true, stillLoading: false };
  } catch {
    return { waitedMs: Date.now() - startedAt, ready: false, stillLoading: true };
  }
}

async function collectSignals(page, job) {
  try {
    const handle = await page.waitForFunction(`(${COLLECT_SIGNALS_FN})()`, undefined, {
      timeout: job.captureTimeout,
      polling: 500,
    });
    try {
      return await handle.jsonValue();
    } finally {
      await handle.dispose().catch(() => {});
    }
  } catch {
    return null;
  }
}

async function screenshot(page, job) {
  try {
    if (job.slug === "yezam") {
      // The translated controls and WebGL fallback can appear before the village.
      await page.waitForFunction(() => window.__diorama?.renderer?.info?.render?.frame > 0, undefined, {
        timeout: job.captureTimeout,
        polling: job.readyInterval,
      });
    }
    return await page.screenshot({
      type: "jpeg",
      quality: job.quality,
      timeout: job.captureTimeout,
      animations: "disabled",
    });
  } catch {
    return null;
  }
}

async function capture(job) {
  const browser = await chromium.launch(
    job.executable ? { executablePath: job.executable } : {},
  );
  const context = await browser.newContext({
    locale: "ug-CN",
    viewport: job.viewport,
    deviceScaleFactor: job.scale,
    userAgent:
      "Mozilla/5.0 (compatible; IdirakShots/1.0; +https://www.idirak.com/)",
  });
  const page = await context.newPage();

  let navigationError = null;
  let status = null;
  let readiness = { waitedMs: 0, ready: true, stillLoading: false };
  let provisional = null;
  let selectedPreviewLanguage = "en";

  try {
    const response = await page.goto(job.url, {
      waitUntil: "load",
      timeout: job.timeout,
    });
    status = response ? response.status() : null;

    const initial = await collectSignals(page, job);
    if (job.slug === "rocket" || job.slug === "yezam" || previewLanguage({ ...initial, slug: job.slug }) !== "ug") {
      try { await selectUyghurPreview(page, job.slug); } catch { /* Keep the existing thumbnail if the language control has changed. */ }
    }
    await page.waitForTimeout(job.settle);
    readiness = await waitForReadiness(page, job);

    if (!readiness.ready) {
      // Whatever is on screen now beats nothing if the page stays wedged.
      provisional = await screenshot(page, job);
    }
  } catch (error) {
    navigationError = error.message.split("\n")[0];
  }

  let signals = null;
  let image = null;

  if (!navigationError) {
    // A page that neither settled nor photographed has a busy main thread; the
    // remaining steps would each spend a full budget proving the same thing.
    const responsive = readiness.ready || provisional !== null;
    if (responsive) {
      signals = await collectSignals(page, job);
      selectedPreviewLanguage = previewLanguage({ ...signals, slug: job.slug });
      image = (await screenshot(page, job)) ?? provisional;
    } else {
      image = provisional;
    }
  }

  await browser.close().catch(() => {});

  const measured = signals !== null;
  const read = signals ?? { title: "", text: "", elementCount: 0 };

  const verdict = classifyPage({
    navigationError,
    status,
    title: read.title,
    text: read.text,
    elementCount: read.elementCount,
    imageBytes: image ? image.length : 0,
    measured,
  });

  let tempPath = null;
  if (image) {
    tempPath = job.tempPath;
    await fsp.writeFile(tempPath, image);
  }

  return {
    slug: job.slug,
    verdict,
    status,
    tempPath,
    previewLanguage: selectedPreviewLanguage,
    sourceUrl: page.url(),
    bytes: image ? image.length : 0,
    readiness,
    capturedWhileLoading:
      readiness.stillLoading || (!navigationError && (!measured || image === null)),
  };
}

const job = JSON.parse(process.argv[2]);

try {
  const result = await capture(job);
  await fsp.writeFile(job.resultPath, JSON.stringify(result));
  console.log(`RESULT:${JSON.stringify(result)}`);
  process.exit(0);
} catch (error) {
  const failure = {
    slug: job.slug,
    workerError: error.message.split("\n")[0],
  };
  await fsp.writeFile(job.resultPath, JSON.stringify(failure)).catch(() => {});
  console.log(`RESULT:${JSON.stringify(failure)}`);
  process.exit(1);
}
