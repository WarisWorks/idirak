import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Check the real build output, including emitted font bytes and preload policy.
const base = new URL(process.argv[2] ?? "http://localhost:3000");
const provenance = JSON.parse(readFileSync(new URL("../app/fonts/provenance.json", import.meta.url), "utf8"));
const clean = value => value?.trim().replace(/^["']|["']$/g, "");
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const properties = block => Object.fromEntries([...block.matchAll(/([\w-]+)\s*:\s*([^;{}]+)/g)].map(match => [match[1], clean(match[2])]));
const visitedAssets = new Set();

async function get(path, language) {
  const response = await fetch(new URL(path, base), {
    redirect: "error", signal: AbortSignal.timeout(30_000),
    headers: language ? { Cookie: `lang=${language}` } : {},
  });
  assert.equal(response.status, 200, `${path}: HTTP 200`);
  return response;
}

for (const [path, language, locale] of [["/en", "en", "en"], ["/ug", "uy", "ug"], ["/en/tools/63", "en", "en"], ["/tools/63", "uy", "ug"]]) {
  const html = await (await get(path, language)).text();
  const htmlTag = attributes(html.match(/<html\b[^>]*>/)[0]);
  assert.equal(htmlTag.lang, locale);
  assert.equal(htmlTag.dir, locale === "ug" ? "rtl" : "ltr");
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]));
  const styles = links.filter(link => link.rel === "stylesheet");
  assert.ok(styles.length, `${path}: stylesheet links`);
  const sheets = await Promise.all(styles.map(async style => ({
    url: new URL(style.href, base), css: await (await get(style.href)).text(),
  })));
  const css = sheets.map(sheet => sheet.css).join("\n");
  assert.doesNotMatch(css, /https?:\/\/fonts\.(?:googleapis|gstatic)\.com/);
  const faces = sheets.flatMap(sheet => [...sheet.css.matchAll(/@font-face\s*\{([^}]+)\}/g)]
    .map(match => ({ ...properties(match[1]), stylesheet: sheet.url })));
  const preloads = links.filter(link => link.rel === "preload" && link.as === "font").map(link => new URL(link.href, base).href);
  assert.ok(preloads.includes(new URL("/fonts/noto-naskh-arabic-uyghur-400.woff2", base).href), `${path}: Uyghur preload retained`);

  for (const [index, variable, preload] of [[0, "--font-code", true], [1, "--font-grotesk", false]]) {
    const entry = provenance.fonts[index];
    const family = clean(css.match(new RegExp(`${variable}:([^;}]+)`))?.[1].split(",")[0]);
    assert.ok(family, `${path}: ${variable} is defined`);
    const familyFaces = faces.filter(face => face["font-family"] === family && /url\(/.test(face.src));
    assert.deepEqual(familyFaces.map(face => Number(face["font-weight"])).sort((a, b) => a - b), entry.weights);
    for (const face of familyFaces) {
      assert.equal(face["font-display"], "swap");
      assert.equal(face["font-style"], "normal");
      const resource = clean(face.src.match(/url\(([^)]+)\)/)?.[1]);
      assert.ok(resource, `${path}: emitted font URL`);
      const asset = new URL(resource, face.stylesheet);
      const url = asset.href;
      assert.ok(asset.origin === base.origin && asset.pathname.startsWith("/_next/static/media/"), `${path}: same-origin bundled font`);
      assert.equal(preloads.includes(url), preload, `${entry.family}: preload policy`);
      if (!visitedAssets.has(url)) {
        const buffer = Buffer.from(await (await get(url)).arrayBuffer());
        assert.equal(createHash("sha256").update(buffer).digest("hex"), entry.sha256, `${entry.family}: served original bytes`);
        visitedAssets.add(url);
      }
    }
  }
  for (const [family, ascent, descent, size] of [["Source Code Pro Fallback", "73.11%", "20.28%", "134.59%"], ["Space Grotesk Fallback", "89.71%", "26.62%", "109.69%"]]) {
    const face = faces.find(face => face["font-family"] === family);
    assert.ok(face, `${path}: ${family}`);
    assert.equal(face["ascent-override"], ascent);
    assert.equal(face["descent-override"], descent);
    assert.equal(face["size-adjust"], size);
  }
  console.log(`Font HTML/CSS passed: ${path} (${locale})`);
}
console.log(`Verified ${visitedAssets.size} complete font files, original bytes, weights, swap, preloads, fallback metrics and locale direction.`);
