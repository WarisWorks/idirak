import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { buildLlmsTxt } from "./generate-llms-txt.mjs";
import { readProjectCatalogue, readSocialProfiles } from "./lib/project-data.mjs";

const output = buildLlmsTxt();
const projects = readProjectCatalogue();
const articles = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "public/articles/index.json"), "utf8"),
);

test("every project in the registry appears", () => {
  const missing = projects.filter((p) => !output.includes(p.url));
  assert.deepEqual(missing.map((p) => p.slug), [], "these projects are absent");
});

test("the headline count matches the registry, not a hand-typed guess", () => {
  assert.match(output, new RegExp(`It offers ${projects.length} free tools`));
  assert.match(output, new RegExp(`## All Tools \\(${projects.length}\\)`));
  assert.ok(!/60\+/.test(output), "the stale '60+' claim must be gone");
});

test("every article is listed with its canonical URL", () => {
  const missing = articles.filter(
    (a) => !output.includes(`https://www.idirak.com/articles/${a.id}`),
  );
  assert.deepEqual(missing.map((a) => a.id), []);
  assert.match(output, new RegExp(`## Articles \\(${articles.length}\\)`));
});

test("social links come from the single source in lib/seo.ts", () => {
  for (const url of Object.values(readSocialProfiles())) {
    assert.ok(output.includes(url), `${url} is missing`);
  }
  assert.ok(
    !output.includes("https://twitter.com/uyghurai"),
    "the superseded twitter.com URL must not reappear",
  );
});

test("each category links to its landing page with an accurate count", () => {
  const counts = new Map();
  for (const project of projects) {
    counts.set(project.categoryKey, (counts.get(project.categoryKey) ?? 0) + 1);
  }
  for (const [key, count] of counts) {
    const line = new RegExp(
      `\\(https://www\\.idirak\\.com/tools/category/${key}\\): ${count} tools?$`,
      "m",
    );
    assert.match(output, line, `category ${key} should report ${count}`);
  }
});

test("the conflicting ai label resolves to the one most tools use", () => {
  assert.match(output, /^### AI$/m);
  assert.ok(!output.includes("### AI Site"), "the outlier label must not win");
});

test("editorial prose that cannot be derived is preserved", () => {
  assert.ok(output.includes("idrak.com (Azerbaijani IT company)"), "disambiguation");
  assert.ok(output.includes("AI training: not allowed"), "crawling preference");
  assert.ok(output.includes("Waris Ruzi"), "creator");
});

test("generation is deterministic, so the check cannot flap", () => {
  assert.equal(buildLlmsTxt(), output);
});

test("the committed file matches what the generator produces", () => {
  const committed = fs.readFileSync(
    path.join(process.cwd(), "public/llms.txt"),
    "utf8",
  );
  assert.equal(
    committed,
    output,
    "public/llms.txt is stale — run `npm run generate:llms`",
  );
});

test("the file ends with exactly one newline", () => {
  assert.ok(output.endsWith("\n"));
  assert.ok(!output.endsWith("\n\n"));
});
