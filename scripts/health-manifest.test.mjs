import test from "node:test";
import assert from "node:assert/strict";
import { mergeProjects, summarize } from "./lib/health-manifest.mjs";

const previous = {
  calendar: { ok: true, status: 200, shot: "/shots/calendar.jpg" },
  riwayet: { ok: true, status: 200, shot: "/shots/riwayet.jpg" },
};

test("a filtered run leaves the projects it did not visit alone", () => {
  const merged = mergeProjects(
    previous,
    { calendar: { ok: true, status: 200, shot: "/shots/calendar.jpg" } },
    { filtered: true },
  );
  assert.deepEqual(Object.keys(merged), ["calendar", "riwayet"]);
});

test("a filtered run replaces the entry it did visit", () => {
  const merged = mergeProjects(
    previous,
    { riwayet: { ok: false, status: 200, failures: ["host-error-page"] } },
    { filtered: true },
  );
  assert.equal(merged.riwayet.ok, false);
  assert.equal(merged.riwayet.shot, undefined);
  assert.equal(merged.calendar.ok, true);
});

test("a full run prunes a project that has left the registry", () => {
  const merged = mergeProjects(
    previous,
    { calendar: { ok: true, status: 200, shot: "/shots/calendar.jpg" } },
    { filtered: false },
  );
  assert.deepEqual(Object.keys(merged), ["calendar"]);
});

test("entries come out sorted, so the committed manifest has no churn", () => {
  const merged = mergeProjects(
    {},
    {
      zerre: { ok: true, status: 200 },
      arzu: { ok: true, status: 200 },
      map: { ok: true, status: 200 },
    },
    { filtered: false },
  );
  assert.deepEqual(Object.keys(merged), ["arzu", "map", "zerre"]);
});

test("the summary counts the merged set, not just this run", () => {
  const merged = mergeProjects(
    previous,
    { riwayet: { ok: false, status: 404, failures: ["http-error"] } },
    { filtered: true },
  );
  assert.deepEqual(summarize(merged), { total: 2, healthy: 1 });
});

test("an empty run against an empty manifest summarizes as zero", () => {
  assert.deepEqual(summarize(mergeProjects({}, {}, { filtered: false })), {
    total: 0,
    healthy: 0,
  });
});
