import assert from "node:assert/strict";
import test from "node:test";
import { chromium, webkit } from "playwright";

// Run against npm run build && npm start. Development disables automatic prefetch.
const baseURL = process.env.NAV_BASE_URL || "http://127.0.0.1:3000";
const details = '#tool-directory-results a[href$="/tools/68"]';

async function pageFor(t, engine, mobile) {
  const browser = await engine.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({
    baseURL, isMobile: mobile, hasTouch: mobile, reducedMotion: "reduce",
    viewport: { width: mobile ? 375 : 1440, height: 840 }, serviceWorkers: "block",
  });
  // The status endpoint checks the whole catalogue and is unrelated to routing.
  await page.route("**/api/status", route => route.fulfill({
    json: { checkedAt: new Date().toISOString(), tools: [] },
  }));
  return page;
}

for (const [engine, language] of [[webkit, "ug"], [chromium, "en"]]) {
  test(`${engine.name()} touch navigation avoids speculative route requests`, async t => {
    const page = await pageFor(t, engine, true);
    const errors = [];
    const routes = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => {
      const url = new URL(request.url());
      if (url.searchParams.has("_rsc")) routes.push(url.pathname);
    });

    await page.goto("/" + language);
    await page.locator(".v2-prompt-box").tap();
    await page.getByRole("combobox").fill("photo to text");
    await page.keyboard.press("Escape");
    await page.locator("#tool-directory-search").fill("photo to text");
    await page.locator(details).first().focus();
    // Exercise the delayed intent timer as well as viewport prefetching.
    await page.waitForTimeout(250);
    await page.locator("#latest-news").scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    await page.goto("/workspace", { waitUntil: "domcontentloaded" });
    await page.locator("#workspace-search").waitFor();
    assert.deepEqual(routes, []);
    assert.deepEqual(errors, []);

    // Links must still navigate through the router when explicitly tapped.
    await page.goto("/" + language);
    await page.locator("#tool-directory-search").fill("AI OCR");
    await page.locator(details).first().tap();
    await page.waitForURL("**/tools/68");
    await page.locator("h1").first().waitFor();
    assert.ok(routes.some(path => path.endsWith("/tools/68")));
    assert.deepEqual(errors, []);
  });
}

test("desktop focus still warms the selected tool", async t => {
  const page = await pageFor(t, chromium, false);
  await page.goto("/en");
  await page.locator("#tool-directory-search").fill("AI OCR");
  const warmed = page.waitForRequest(request => {
    const url = new URL(request.url());
    return url.pathname.endsWith("/tools/68") && url.searchParams.has("_rsc");
  });
  await page.locator(details).first().focus();
  await warmed;
});
