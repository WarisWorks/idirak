import test from "node:test";
import assert from "node:assert/strict";
import {
  getIsoWeekKey,
  getWeeklyProjectIndex,
  NEWSLETTER_PROJECT_EPOCH,
} from "../lib/newsletter/rotation.mjs";
import { readProjectCatalogue } from "./lib/project-data.mjs";

const WEEK = 7 * 24 * 60 * 60 * 1000;
const projects = readProjectCatalogue();
const epoch = new Date(NEWSLETTER_PROJECT_EPOCH);

test("newsletter catalogue includes Rocket and excludes retired EtlesAI", () => {
  assert.ok(projects.some((project) => project.slug === "rocket"));
  assert.ok(!projects.some((project) => project.id === 14 || project.slug === "atlas-ai"));
});

test("the launch week starts with the first catalogue project", () => {
  assert.equal(getWeeklyProjectIndex(epoch, projects.length), 0);
  // The catalogue is updated as tools are launched; rotation begins at index zero regardless of its current first entry.
  assert.ok(projects[0]?.id);
  assert.ok(projects.some((project) => project.slug === "player"));
  assert.ok(projects.some((project) => project.slug === "map"));
  assert.equal(getIsoWeekKey(epoch), "2026-W36");
});

test("every date in one UTC week selects the same project", () => {
  for (let day = 0; day < 7; day += 1) {
    const date = new Date(epoch.getTime() + day * 24 * 60 * 60 * 1000);
    assert.equal(getWeeklyProjectIndex(date, projects.length), 0);
  }
});

test("each Monday introduces the next project before the rotation repeats", () => {
  const indexes = Array.from({ length: projects.length }, (_, week) =>
    getWeeklyProjectIndex(
      new Date(epoch.getTime() + week * WEEK),
      projects.length,
    ),
  );

  assert.deepEqual(indexes, projects.map((_, index) => index));
  assert.equal(
    getWeeklyProjectIndex(
      new Date(epoch.getTime() + projects.length * WEEK),
      projects.length,
    ),
    0,
  );
});

test("rotation input validation fails clearly", () => {
  assert.throws(
    () => getWeeklyProjectIndex(new Date("invalid"), projects.length),
    /valid Date/,
  );
  assert.throws(() => getWeeklyProjectIndex(epoch, 0), /at least one project/);
});
