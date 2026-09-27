import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { parseTools } from "./lib/project-data.mjs";

const { featuredDirectoryOrder, gamesShowcaseOrder, FEATURED_PROJECT_IDS, GAMES_HUB_ID } =
  await loadTypeScript(new URL("../lib/directory-order.ts", import.meta.url));

const ids = (projects) => projects.map((project) => project.id);
const catalogue = [
  { id: 1 }, { id: 2 }, { id: 3, isNew: true }, { id: 4 }, { id: 5, isNew: true }, { id: 6 },
];

test("featured tools lead, then new tools newest first, then the catalogue", () => {
  assert.deepEqual(ids(featuredDirectoryOrder(catalogue, [4, 2])), [4, 2, 5, 3, 1, 6]);
});

test("every tool appears exactly once and unknown featured ids are skipped", () => {
  const ordered = featuredDirectoryOrder(catalogue, [99, 5, 1]);
  assert.deepEqual(ids(ordered), [5, 1, 3, 2, 4, 6]);
  assert.deepEqual(ids(ordered).sort(), ids(catalogue).sort());
});

test("the games hub opens the showcase, followed by the newest games", () => {
  const games = [{ id: 8 }, { id: 63 }, { id: 95, isNew: true }, { id: 97, isNew: true }, { id: 17 }];
  assert.equal(GAMES_HUB_ID, 63);
  assert.deepEqual(ids(gamesShowcaseOrder(games)), [63, 97, 95, 8, 17]);
});

test("the featured list fills the mobile first page with real catalogue tools", () => {
  const catalogueIds = new Set(parseTools(assert.fail).map((tool) => tool.id));
  assert.equal(FEATURED_PROJECT_IDS.length, 12, "one full mobile page");
  assert.equal(new Set(FEATURED_PROJECT_IDS).size, FEATURED_PROJECT_IDS.length, "no duplicates");
  const missing = FEATURED_PROJECT_IDS.filter((id) => !catalogueIds.has(id));
  assert.deepEqual(missing, [], "featured ids must exist in lib/constants.ts");
});
