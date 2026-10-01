import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { parseTools, projectSlug } from "./lib/project-data.mjs";

const {
  KEEP_GOING_TOOL_IDS,
  LEARNING_PATH_ANCHOR,
  LEARNING_STAGES,
  isUpcoming,
  learningPathShareText,
  learningPathShareUrl,
} = await loadTypeScript(new URL("../lib/learning-path.ts", import.meta.url));

const catalogue = new Map(
  parseTools(assert.fail).map((project) => [
    project.id,
    { ...project, slug: projectSlug(project, new URL(project.rawUrl)) },
  ]),
);

test("each stage points at the catalogue tool it describes", () => {
  assert.deepEqual(
    LEARNING_STAGES.map((stage) => stage.slug),
    ["oyun", "depter", "ogen", "chat"],
  );
  for (const stage of LEARNING_STAGES) {
    const project = catalogue.get(stage.toolId);
    assert.ok(project, `tool ${stage.toolId} must exist in lib/constants.ts`);
    assert.equal(project.slug, stage.slug, `tool ${stage.toolId} moved`);
  }
});

test("stages run from youngest to oldest with copy in both languages", () => {
  const ages = LEARNING_STAGES.map((stage) => stage.minAge);
  assert.deepEqual(ages, [...ages].sort((a, b) => a - b));
  for (const stage of LEARNING_STAGES) {
    for (const field of [stage.stage, stage.text]) {
      assert.ok(field.uy.trim() && field.en.trim());
    }
    if (stage.opensOn) {
      assert.match(stage.opensOn, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(stage.opensLabel?.uy && stage.opensLabel?.en, "an opening date needs a label");
    }
  }
});

test("keep-going links are real tools outside the path", () => {
  const pathIds = new Set(LEARNING_STAGES.map((stage) => stage.toolId));
  assert.equal(new Set(KEEP_GOING_TOOL_IDS).size, KEEP_GOING_TOOL_IDS.length);
  for (const id of KEEP_GOING_TOOL_IDS) {
    assert.ok(catalogue.has(id), `tool ${id} must exist in lib/constants.ts`);
    assert.ok(!pathIds.has(id), `tool ${id} is already a stage`);
  }
});

test("the opening badge shows only before the opening day, and never on the server", () => {
  const stage = { opensOn: "2026-12-01" };
  assert.equal(isUpcoming(stage, "2026-11-30"), true);
  assert.equal(isUpcoming(stage, "2026-12-01"), false);
  assert.equal(isUpcoming(stage, null), false);
  assert.equal(isUpcoming({}, "2026-01-01"), false);
});

test("shared links land on the localized section", () => {
  assert.equal(
    learningPathShareUrl("uy", "https://www.idirak.com/"),
    "https://www.idirak.com/ug#learn",
  );
  assert.equal(
    learningPathShareUrl("en", "https://www.idirak.com"),
    "https://www.idirak.com/en#learn",
  );
  assert.match(learningPathShareText("uy"), /ئۇيغۇرچە/);
  assert.match(learningPathShareText("en"), /Uyghur/);
});

test("the section carries the anchor the share links and navigation use", () => {
  const source = fs.readFileSync(
    new URL("../components/sections/LearningPath.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, new RegExp(`\\bid="${LEARNING_PATH_ANCHOR}"`));
});
