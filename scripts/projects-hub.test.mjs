import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildLlmsTxt, buildLlmsFullTxt } from "./generate-llms-txt.mjs";

const projects = JSON.parse(fs.readFileSync("lib/projects-hub-data.json", "utf8"));
const categories = new Set(["learning", "dictionary", "tales", "ai", "games", "books", "culture", "other"]);

test("hub inventory has unique HTTPS Idirak sites, categories, and host-local sitemaps", () => {
  const slugs = new Set();
  for (const project of projects) {
    assert.ok(!slugs.has(project.slug), `duplicate ${project.slug}`);
    slugs.add(project.slug);
    const url = new URL(project.url);
    assert.equal(url.protocol, "https:");
    assert.ok(url.hostname.endsWith(".idirak.com"));
    assert.ok(categories.has(project.category));
    if (project.sitemap) assert.equal(new URL(project.sitemap).origin, url.origin);
  }
});

test("both text directories include every audited site and available sitemap", () => {
  for (const text of [buildLlmsTxt(), buildLlmsFullTxt()]) {
    for (const project of projects) {
      assert.ok(text.includes(project.url), `missing ${project.slug}`);
      for (const description of Object.values(project.description)) {
        if (description) assert.ok(text.includes(description), `missing ${project.slug} description`);
      }
      if (project.sitemap) assert.ok(text.includes(project.sitemap), `missing ${project.slug} sitemap`);
    }
  }
  assert.equal(fs.readFileSync("public/llms-full.txt", "utf8"), buildLlmsFullTxt());
});

// These sites are deliberately excluded until their owner says they are ready.
test("unready Fonts and Insta sites are omitted from the hub and text directories", () => {
  for (const host of ["fonts.idirak.com", "insta.idirak.com"]) {
    assert.ok(projects.every((project) => new URL(project.url).hostname !== host));
    assert.ok(!buildLlmsTxt().includes(host));
    assert.ok(!buildLlmsFullTxt().includes(host));
  }
});
