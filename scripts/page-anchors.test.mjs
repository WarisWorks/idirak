import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

/**
 * In-page anchors are easy to break silently: a section keeps working while the
 * links pointing at it scroll nowhere. `scripts/check-links.mjs` only follows
 * outbound URLs, so this check pairs every same-page anchor the site links to
 * with an element that actually carries that id.
 */

const projectRoot = process.cwd();
const SCAN_DIRS = ["app", "components"];
const SCAN_FILES = ["lib/constants.ts"];
const HEX_COLOR = /^(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function walk(dir) {
  return fs
    .readdirSync(path.join(projectRoot, dir), { withFileTypes: true })
    .flatMap((entry) => {
      const relative = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(relative);
      return /\.tsx?$/.test(entry.name) ? [relative] : [];
    });
}

const files = [...SCAN_FILES, ...SCAN_DIRS.flatMap(walk)].filter((file) =>
  fs.existsSync(path.join(projectRoot, file)),
);
const sources = new Map(
  files.map((file) => [file, fs.readFileSync(path.join(projectRoot, file), "utf8")]),
);

function collectIds() {
  const ids = new Set();
  for (const source of sources.values()) {
    for (const match of source.matchAll(/\bid=["']([A-Za-z][\w-]*)["']/g)) {
      ids.add(match[1]);
    }
  }
  return ids;
}

/**
 * Anchors reached through an `href` attribute, a nav `url` field, or an
 * interpolated href. A fragment only counts as navigation when its line reads
 * as a link, which keeps structured-data `"@id"` fragments out of the scan.
 */
function collectAnchors() {
  const anchors = new Map(); // anchor -> Set of "file:line"
  const patterns = [
    /\b(?:href|url)[=:]\s*["'`]([^"'`\s]*#[A-Za-z][\w-]*)["'`]/g,
    /`[^`\n]*}(#[A-Za-z][\w-]*)`/g,
  ];

  for (const [file, source] of sources) {
    const lines = source.split("\n");
    for (const pattern of patterns) {
      for (const match of source.matchAll(pattern)) {
        const value = match[1];
        if (/^(?:https?:|mailto:)/.test(value)) continue;
        const anchor = value.slice(value.indexOf("#") + 1);
        if (!anchor || HEX_COLOR.test(anchor)) continue;
        const lineNumber = source.slice(0, match.index).split("\n").length;
        const line = lines[lineNumber - 1] ?? "";
        if (!/href/i.test(line) && !/\burl\s*[=:]/i.test(line)) continue;
        const seen = anchors.get(anchor) ?? new Set();
        seen.add(`${file}:${lineNumber}`);
        anchors.set(anchor, seen);
      }
    }
  }
  return anchors;
}

test("the anchor scan finds the links it is meant to guard", () => {
  const anchors = collectAnchors();
  assert.ok(anchors.size > 0, "expected to find in-page anchors");

  // Plain attributes, interpolated locale prefixes, and nav `url` fields.
  const directory = anchors.get("products");
  assert.ok(directory, "expected the tool directory anchor");
  const files = new Set([...directory].map((place) => place.split(":")[0]));
  for (const file of [
    "components/sections/Benefits.tsx",
    "app/tools/[id]/ToolView.tsx",
    "lib/constants.ts",
  ]) {
    assert.ok(files.has(file), `expected a directory link in ${file}`);
  }
});

test("structured-data fragments are not treated as navigation", () => {
  const anchors = collectAnchors();
  for (const fragment of ["webpage", "tool-collection", "about-page"]) {
    assert.equal(anchors.has(fragment), false, `${fragment} is a JSON-LD @id`);
  }
});

test("every in-page anchor points at an element that exists", () => {
  const ids = collectIds();
  const broken = [...collectAnchors()]
    .filter(([anchor]) => !ids.has(anchor))
    .map(([anchor, places]) => `#${anchor} (${[...places].join(", ")})`);

  assert.deepEqual(broken, [], `anchors without a matching id:\n${broken.join("\n")}`);
});
