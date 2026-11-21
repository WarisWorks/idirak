import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { previewLanguage, selectUyghurPreview } from "./lib/preview-language.mjs";
import { readProjectCatalogue } from "./lib/project-data.mjs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
const { projectPreviewUrl } = await loadTypeScript(new URL("../lib/project-preview.ts", import.meta.url));

test("healthy previews remain available regardless of screenshot content language", () => {
  for (const shotLanguage of ["ug", "en", undefined]) {
    const entry = {ok: true, shot: "/shots/preview.jpg", shotLanguage};
    assert.equal(projectPreviewUrl(entry), "/shots/preview.jpg");
    assert.equal(entry.shotLanguage, shotLanguage);
  }
});

test("unhealthy projects and missing screenshots still use the fallback", () => {
  assert.equal(projectPreviewUrl({ok:false,shot:"/shots/english.jpg",shotLanguage:"en"}), undefined);
  assert.equal(projectPreviewUrl({ok:true}), undefined);
  assert.equal(projectPreviewUrl(undefined), undefined);
});

test("Catalogue projects resolve to their saved previews", () => {
  const catalogue = readProjectCatalogue();
  const manifest = JSON.parse(readFileSync(new URL("../public/project-health.json", import.meta.url)));
  for (const [id, slug] of [[62, "writers"], [64, "english"], [33, "haraktir"], [37, "kitabhumar"]]) {
    assert.equal(catalogue.find(project => project.id === id)?.slug, slug);
    const entry = manifest.projects[slug];
    const shot = projectPreviewUrl(entry);
    assert.ok(shot, `${slug} should show its preview in the directory and detail page`);
    assert.equal(new URL(shot, "https://www.idirak.com").pathname, entry.shot);
    const bytes = readFileSync(new URL("../public" + entry.shot, import.meta.url));
    assert.equal(bytes.readUInt16BE(0), 0xffd8);
  }
});

test("new preview bytes invalidate stale image caches without breaking old manifest entries", () => {
  assert.equal(projectPreviewUrl({ok:true,shot:"/shots/voice.jpg",shotLanguage:"ug",shotVersion:"abc123"}), "/shots/voice.jpg?v=abc123");
  assert.equal(projectPreviewUrl({ok:true,shot:"/shots/quran.jpg"}), "/shots/quran.jpg");
  assert.equal(projectPreviewUrl({ok:true,shot:"/shots/english.jpg?size=640",shotLanguage:"en",shotVersion:"def456"}), "/shots/english.jpg?size=640&v=def456");
  assert.equal(projectPreviewUrl(undefined), undefined);
});

test("classification checks actual heading content rather than an English page's Uyghur label", () => {
  assert.equal(previewLanguage({heading:"ئۇيغۇرچىنى AI كۈچى بىلەن تەرجىمە قىلىڭ", lang:"en"}), "ug");
  assert.equal(previewLanguage({slug:"haraktir",heading:"Uyghur stories, forms, and memory",lang:"ug",text:"ئۇيغۇرچە"}), "en");
  assert.equal(previewLanguage({heading:"Learn English the way you think",text:"ئۇيغۇرچە ئىنگلىزچە ئۆگىنىش",lang:"en"}), "en");
  assert.equal(previewLanguage({heading:"",text:""}), "en");
});

test("Yezam uses a versioned Uyghur screenshot of the village", async () => {
  const project = readProjectCatalogue().find((item) => item.slug === "yezam");
  assert.equal(project?.id, 104);
  assert.equal(project.url, "https://yezam.idirak.com/");
  const manifest = JSON.parse(readFileSync(new URL("../public/project-health.json", import.meta.url)));
  const entry = manifest.projects.yezam;
  assert.equal(entry.shotLanguage, "ug");
  const bytes = readFileSync(new URL("../public" + entry.shot, import.meta.url));
  const version = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  assert.equal(projectPreviewUrl(entry), `/shots/yezam.jpg?v=${version}`);

  let url = project.url;
  await selectUyghurPreview({
    url: () => url,
    goto: async (next) => { url = next; },
  }, project.slug);
  assert.equal(url, "https://yezam.idirak.com/?lang=ug");
  assert.equal(url, entry.shotSourceUrl);
});

test("all refreshed screenshots exist, match their cache version and record Uyghur source pages", async () => {
  const { createHash } = await import("node:crypto");
  const manifest=JSON.parse(readFileSync(new URL("../public/project-health.json",import.meta.url)));
  for(const slug of ["voice","terjime","aiocr","doors","fashion","isim","model","neqish","ogen","oyun","qr","teglik","write"]){
    const entry=manifest.projects[slug];assert.equal(entry.shotLanguage,"ug");
    const bytes=readFileSync(new URL("../public"+entry.shot,import.meta.url));
    assert.equal(entry.shotVersion,createHash("sha256").update(bytes).digest("hex").slice(0,12));
    assert.equal(new URL(entry.shotSourceUrl).protocol,"https:");
  }
});

test("every saved preview lives at public/shots/<slug>.jpg, where the capture script looks for it", () => {
  const manifest = JSON.parse(readFileSync(new URL("../public/project-health.json", import.meta.url)));
  for (const [slug, entry] of Object.entries(manifest.projects)) {
    if (!entry.shot) continue;
    // A query string is only a cache key; the file name is what matters.
    assert.equal(entry.shot.split("?")[0], `/shots/${slug}.jpg`, `${slug} preview path`);
    assert.equal(readFileSync(new URL(`../public/shots/${slug}.jpg`, import.meta.url)).readUInt16BE(0), 0xffd8);
  }
});
