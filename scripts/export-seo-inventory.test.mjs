import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readProjectCatalogue } from "./lib/project-data.mjs";

test("SEO inventory exports one row per project without claiming verification", () => {
  const output = execFileSync(process.execPath, ["scripts/export-seo-inventory.mjs"], {
    encoding: "utf8",
  }).trim().split("\n");
  const projects = readProjectCatalogue();
  assert.equal(output.length, projects.length + 1);
  assert.match(output[0], /"application_url"/);
  assert.match(output[0], /"indexing_checked"/);
  for (const row of output.slice(1)) {
    assert.match(row, /"pending"/);
    assert.match(row, /"Manual verification required/);
  }
});
