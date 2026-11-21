import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { parseTools, readProjectCatalogue } from "./lib/project-data.mjs";
import { selectUyghurPreview } from "./lib/preview-language.mjs";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { projectPreviewUrl } = await loadTypeScript(new URL("../lib/project-preview.ts", import.meta.url));

test("Rocket has a unique education catalogue entry and bilingual copy", () => {
  const catalogue = readProjectCatalogue();
  const rocket = catalogue.find((project) => project.slug === "rocket");
  assert.ok(rocket);
  assert.equal(rocket.id, 99);
  assert.equal(rocket.url, "https://rocket.idirak.com/");
  assert.equal(rocket.categoryKey, "education");
  assert.match(rocket.name, /Rocket/);
  assert.match(rocket.uyghurName, /راكېتا/);
  assert.match(rocket.description, /launch.*anatomy.*engines/);
  assert.match(parseTools().find((project) => project.id === rocket.id).uyghurDescription, /راكېتا/);
  assert.equal(new Set(catalogue.map((project) => project.id)).size, catalogue.length);
  assert.equal(new Set(catalogue.map((project) => project.slug)).size, catalogue.length);
  assert.equal(new Set(catalogue.map((project) => project.url)).size, catalogue.length);
});

test("Rocket preview has real versioned bytes independent of UI language and accurate health totals", () => {
  const manifest = JSON.parse(readFileSync(new URL("../public/project-health.json", import.meta.url)));
  const entry = manifest.projects.rocket;
  const bytes = readFileSync(new URL("../public" + entry.shot, import.meta.url));
  assert.equal(entry.shotLanguage, "ug");
  assert.equal(entry.shotSourceUrl, "https://rocket.idirak.com/learn#anatomy");
  assert.equal(entry.shotVersion, createHash("sha256").update(bytes).digest("hex").slice(0, 12));
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  assert.equal(projectPreviewUrl(entry), "/shots/rocket.jpg?v=" + entry.shotVersion);
  assert.equal(manifest.total, readProjectCatalogue().length);
  assert.equal(manifest.healthy, Object.values(manifest.projects).filter((project) => project.ok).length);
});

test("Rocket capture uses its SVG anatomy guide, without invoking audio or 3D", async () => {
  let current = "https://rocket.idirak.com/?old=1";
  const calls = [];
  const page = {
    url: () => current,
    goto: async (url, options) => { calls.push({ url, options }); current = url; },
  };
  await selectUyghurPreview(page, "rocket");
  assert.equal(current, "https://rocket.idirak.com/learn#anatomy");
  assert.deepEqual(calls, [{ url: current, options: { waitUntil: "load", timeout: 15000 } }]);
  await selectUyghurPreview(page, "rocket");
  assert.equal(calls.length, 1, "the correct preview route is not reloaded");
  const worker = readFileSync(new URL("./lib/capture-worker.mjs", import.meta.url), "utf8");
  // Rocket is always sent to its anatomy guide, whatever language it opened in;
  // other always-switched slugs (such as Yezam) may share the same condition.
  assert.match(worker, /job\.slug === "rocket" \|\|[^\n]*previewLanguage/);
});
