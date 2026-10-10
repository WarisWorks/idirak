import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fromBuffer = require("next/dist/compiled/@next/font/dist/fontkit").default;
const root = new URL("../app/fonts/", import.meta.url);
const provenance = JSON.parse(readFileSync(new URL("provenance.json", root), "utf8"));

test("bundled fonts are the pinned, licensed originals with complete coverage and requested weights", () => {
  assert.equal(provenance.sourceRepository, "https://github.com/google/fonts");
  assert.match(provenance.sourceCommit, /^[a-f0-9]{40}$/);
  assert.deepEqual(provenance.fonts.map(font => [font.family, font.weights]), [
    ["Source Code Pro", [400, 600, 700]], ["Space Grotesk", [300]],
  ]);
  for (const entry of provenance.fonts) {
    const buffer = readFileSync(new URL(entry.file, root));
    assert.equal(createHash("sha256").update(buffer).digest("hex"), entry.sha256);
    assert.equal(createHash("sha1").update(`blob ${buffer.length}\0`).update(buffer).digest("hex"), entry.sourceGitBlob);
    const license = readFileSync(new URL(entry.license, root), "utf8");
    assert.match(license, /Copyright/);
    assert.match(license, /SIL OPEN FONT LICENSE Version 1\.1/);
    const font = fromBuffer(buffer);
    assert.ok(font.familyName.startsWith(entry.family));
    assert.ok(font.characterSet.length >= entry.characterCount);
    assert.ok(entry.characterCount >= entry.previousCharacterCount);
    for (const character of "Idirak ČĞéệ0123456789") {
      assert.ok(font.hasGlyphForCodePoint(character.codePointAt(0)), `${entry.family}: missing ${character}`);
    }
    for (const weight of entry.weights) {
      assert.ok(weight >= font.variationAxes.wght.min && weight <= font.variationAxes.wght.max);
      assert.ok(font.getVariation({ wght: weight }).glyphsForString("Idirak").every(glyph => glyph.id !== 0));
    }
    if (entry.family === "Source Code Pro") {
      for (const character of "αЖ") assert.ok(font.hasGlyphForCodePoint(character.codePointAt(0)));
    }
  }
});

test("app source has no build-time Google Fonts loader dependency", () => {
  function inspect(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const url = new URL(entry.name + (entry.isDirectory() ? "/" : ""), directory);
      if (entry.isDirectory()) inspect(url);
      else if (/\.(tsx?|css)$/.test(entry.name)) {
        const source = readFileSync(url, "utf8");
        assert.doesNotMatch(source, /["']next\/font\/google["']/, `${url.pathname}: build-time Google font dependency`);
      }
    }
  }
  inspect(new URL("../app/", import.meta.url));
});
