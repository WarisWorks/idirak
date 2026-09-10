import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { buildPageItems, clampPage, getPageCount, MOBILE_PAGE_SIZE, DESKTOP_PAGE_SIZE } =
  await loadTypeScript(new URL("../lib/directory-pagination.ts", import.meta.url));

test("desktop pages hold twice the mobile catalogue slice", () => {
  assert.equal(DESKTOP_PAGE_SIZE, MOBILE_PAGE_SIZE * 2);
});

test("page count covers the remainder and never drops below one", () => {
  assert.equal(getPageCount(91, MOBILE_PAGE_SIZE), 8);
  assert.equal(getPageCount(91, DESKTOP_PAGE_SIZE), 4);
  assert.equal(getPageCount(0, MOBILE_PAGE_SIZE), 1);
  assert.equal(getPageCount(24, DESKTOP_PAGE_SIZE), 1);
});

test("clamping keeps a requested page inside the list", () => {
  assert.equal(clampPage(8, 4), 4);
  assert.equal(clampPage(0, 4), 1);
  assert.equal(clampPage(Number.NaN, 4), 1);
  assert.equal(clampPage(3, 4), 3);
});

test("short lists show every page", () => {
  assert.deepEqual(buildPageItems(1, 4), [1, 2, 3, 4]);
  assert.deepEqual(buildPageItems(2, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test("long lists collapse around the current page", () => {
  assert.deepEqual(buildPageItems(1, 8), [1, 2, 3, 4, "gap", 8]);
  assert.deepEqual(buildPageItems(5, 8), [1, "gap", 4, 5, 6, "gap", 8]);
  assert.deepEqual(buildPageItems(8, 8), [1, "gap", 5, 6, 7, 8]);
});

test("the collapsed list always offers the same number of pages", () => {
  const counts = new Set(
    Array.from({ length: 8 }, (_, index) =>
      buildPageItems(index + 1, 8).filter((item) => item !== "gap").length),
  );
  assert.deepEqual([...counts], [5]);
});

test("an out-of-range page still renders a valid list", () => {
  assert.deepEqual(buildPageItems(99, 8), buildPageItems(8, 8));
});
