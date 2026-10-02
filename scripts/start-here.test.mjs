import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { parseTools } from "./lib/project-data.mjs";

const { PERSONAS, QUICK_PERSONA_ID, findPersona } = await loadTypeScript(
  new URL("../lib/start-here.ts", import.meta.url),
);

const tools = parseTools(assert.fail);
const toolIds = new Set(tools.map((tool) => tool.id));
const categoryKeys = new Set(tools.map((tool) => tool.categoryKey));

test("persona ids are unique and never shadow the quick view", () => {
  const ids = PERSONAS.map((persona) => persona.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes(QUICK_PERSONA_ID));
  assert.equal(findPersona(QUICK_PERSONA_ID), undefined);
  assert.equal(findPersona("parents")?.id, "parents");
});

test("every tile is a real catalogue tool, listed once, filling the 3-column grid", () => {
  for (const persona of PERSONAS) {
    const ids = persona.tiles.map((tile) => tile.toolId);
    assert.equal(ids.length, 6, `${persona.id} should fill two rows`);
    assert.equal(new Set(ids).size, ids.length, `${persona.id} repeats a tool`);
    const missing = ids.filter((id) => !toolIds.has(id));
    assert.deepEqual(missing, [], `${persona.id} names tools missing from lib/constants.ts`);
  }
});

test("copy exists in both languages and tile labels stay short", () => {
  for (const persona of PERSONAS) {
    for (const field of [persona.label, persona.hint, persona.more.label]) {
      assert.ok(field.uy.trim() && field.en.trim(), persona.id);
    }
    for (const tile of persona.tiles) {
      assert.ok(tile.label.uy.trim() && tile.label.en.trim());
      assert.ok(tile.label.uy.length <= 18 && tile.label.en.length <= 18, tile.label.en);
    }
  }
});

test("'see more' links stay on the site and point at real sections", () => {
  for (const { id, more } of PERSONAS) {
    const category = more.href.match(/^\/tools\/category\/([a-z-]+)$/)?.[1];
    assert.ok(more.href === "#learn" || (category && categoryKeys.has(category)), `${id}: ${more.href}`);
  }
});
