import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { previewLanguage } from "./lib/preview-language.mjs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
const { projectPreviewUrl } = await loadTypeScript(new URL("../lib/project-preview.ts", import.meta.url));

test("Uyghur directory suppresses English previews while preserving English view and health", () => {
  const entry = {ok: true, shot: "/shots/english.jpg", shotLanguage: "en"};
  assert.equal(projectPreviewUrl(entry), undefined);
  assert.equal(projectPreviewUrl(entry, "en"), "/shots/english.jpg");
  assert.equal(entry.ok, true);
  assert.equal(projectPreviewUrl({...entry,ok:false}, "en"), undefined);
});

test("new preview bytes invalidate stale image caches without breaking old manifest entries", () => {
  assert.equal(projectPreviewUrl({ok:true,shot:"/shots/voice.jpg",shotLanguage:"ug",shotVersion:"abc123"}), "/shots/voice.jpg?v=abc123");
  assert.equal(projectPreviewUrl({ok:true,shot:"/shots/quran.jpg"}), "/shots/quran.jpg");
  assert.equal(projectPreviewUrl(undefined), undefined);
});

test("classification checks actual heading content rather than an English page's Uyghur label", () => {
  assert.equal(previewLanguage({heading:"ئۇيغۇرچىنى AI كۈچى بىلەن تەرجىمە قىلىڭ", lang:"en"}), "ug");
  assert.equal(previewLanguage({slug:"characters",heading:"Uyghur stories, forms, and memory",lang:"ug",text:"ئۇيغۇرچە"}), "en");
  assert.equal(previewLanguage({heading:"Learn English the way you think",text:"ئۇيغۇرچە ئىنگلىزچە ئۆگىنىش",lang:"en"}), "en");
  assert.equal(previewLanguage({heading:"",text:""}), "en");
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
