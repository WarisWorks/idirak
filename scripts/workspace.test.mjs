import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const {
  filterWorkspaceTools,
  getWorkspaceCategories,
  readWorkspaceIds,
  writeWorkspaceIds,
} = await loadTypeScript(new URL("../lib/workspace.ts", import.meta.url));

const catalog = [
  {
    id: 68,
    name: { en: "AI OCR", uy: "تېكىست ئاجرىتىش" },
    description: { en: "Extract text from images and PDFs", uy: "رەسىمدىن تېكىست ئېلىش" },
    category: { key: "ai", label: { en: "AI", uy: "سۈنئىي ئەقىل" } },
    isNew: true,
  },
  {
    id: 27,
    name: { en: "Translation Hub", uy: "تەرجىمە" },
    description: { en: "Translate across languages", uy: "تىللارنى تەرجىمە قىلىش" },
    category: { key: "language", label: { en: "Language", uy: "تىل" } },
  },
  {
    id: 52,
    name: { en: "Text to Speech", uy: "تېكىستنى ئاۋازغا" },
    description: { en: "Convert Uyghur text to natural speech", uy: "ئۇيغۇرچە تېكىستنى ئاۋازغا ئايلاندۇرۇش" },
    category: { key: "ai", label: { en: "Artificial intelligence", uy: "AI" } },
  },
];

const ids = (items) => items.map((item) => item.id);

function withWindow(value, run) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", { configurable: true, value });
  try {
    run();
  } finally {
    if (original) Object.defineProperty(globalThis, "window", original);
    else delete globalThis.window;
  }
}

test("blank search includes older tools and respects category filters", () => {
  assert.deepEqual(ids(filterWorkspaceTools(catalog, " \n ")), [68, 27, 52]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "", "language")), [27]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "", "ai")), [68, 52]);
  assert.deepEqual(filterWorkspaceTools(catalog, "", "unknown"), []);
});

test("search combines every token across names, descriptions, and category labels", () => {
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "  PDFS\tocr  ")), [68]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "speech intelligence")), [52]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "رەسىمدىن AI")), [68]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "تەرجىمە تىل")), [27]);
  assert.deepEqual(filterWorkspaceTools(catalog, "PDFS speech"), []);
  assert.deepEqual(filterWorkspaceTools(catalog, "ocr", "language"), []);
});

test("saved filtering composes with search and category without changing catalogue order", () => {
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "", "all", [52, 68, 68, 999])), [68, 52]);
  assert.deepEqual(ids(filterWorkspaceTools(catalog, "speech", "ai", [52, 27])), [52]);
  assert.deepEqual(filterWorkspaceTools(catalog, "", "all", []), []);
  assert.deepEqual(filterWorkspaceTools(catalog, "translate", "language", [68]), []);
});

test("categories retain first labels and all entries beyond the previous ten-category limit", () => {
  const extended = [
    ...catalog,
    ...Array.from({ length: 12 }, (_, index) => ({
      ...catalog[0],
      id: index + 100,
      category: { key: `category-${index}`, label: { en: `Category ${index}`, uy: `${index}` } },
    })),
  ];
  const categories = getWorkspaceCategories(extended);
  assert.equal(categories.length, 14);
  assert.deepEqual(categories[0], ["ai", { en: "AI", uy: "سۈنئىي ئەقىل" }]);
  assert.equal(categories.at(-1)[0], "category-11");
  assert.deepEqual(getWorkspaceCategories([]), []);
});

test("stored selections validate IDs, preserve order, and tolerate corrupt data", () => {
  const values = new Map();
  withWindow({ localStorage: {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  } }, () => {

    assert.deepEqual(readWorkspaceIds("missing"), []);
    values.set("saved", '[52,68,52,0,-1,1.5,"27",null,{},9007199254740992]');
    assert.deepEqual(readWorkspaceIds("saved"), [52, 68]);
    for (const malformed of ["broken json", "null", "{}", '"text"', "42"]) {
      values.set("saved", malformed);
      assert.deepEqual(readWorkspaceIds("saved"), []);
    }

    assert.equal(writeWorkspaceIds("saved", [27, 68, 27, 0, -2, Infinity, NaN, 1.5]), true);
    assert.equal(values.get("saved"), "[27,68]");
    assert.deepEqual(readWorkspaceIds("saved"), [27, 68]);
  });
});

test("unavailable or denied storage does not break the workspace", () => {
  withWindow(undefined, () => {
    assert.deepEqual(readWorkspaceIds("saved"), []);
    assert.equal(writeWorkspaceIds("saved", [68]), false);
  });

  withWindow({
    get localStorage() { throw new Error("Storage access denied"); },
  }, () => {
    assert.deepEqual(readWorkspaceIds("saved"), []);
    assert.equal(writeWorkspaceIds("saved", [68]), false);
  });

  withWindow({ localStorage: {
    getItem() { throw new Error("Storage read denied"); },
    setItem() { throw new Error("Quota exceeded"); },
  } }, () => {
    assert.deepEqual(readWorkspaceIds("saved"), []);
    assert.equal(writeWorkspaceIds("saved", [68]), false);
  });
});

test("quick shortcuts use saved order first, deduplicate and limit recents", async () => {
  const { FAVORITES_KEY, RECENTS_KEY, recordToolOpen, shortcutSnapshot } =
    await loadTypeScript(new URL("../lib/workspace.ts", import.meta.url));
  const data = new Map([[FAVORITES_KEY, "[68,27]"], [RECENTS_KEY, "[68,52,85,31,1,2,3,4]"]]);
  withWindow({ localStorage: { getItem: key => data.get(key), setItem: (key, v) => data.set(key, v) },
    dispatchEvent() {} }, () => {
    recordToolOpen(50);
    assert.equal(shortcutSnapshot(), "68,27,50,52,85,31,1,2,3");
    recordToolOpen(52);
    assert.equal(shortcutSnapshot(), "68,27,52,50,85,31,1,2,3");
  });
});

test("same-tab launches notify Workspace and merge the latest persisted history", async () => {
  const { recordToolOpen, recentToolsSnapshot, WORKSPACE_CHANGE } =
    await loadTypeScript(new URL("../lib/workspace.ts", import.meta.url));
  let stored = "[27]";
  const tab = new EventTarget();
  const seen = [];
  tab.localStorage = { getItem: () => stored, setItem: (_, value) => { stored = value; } };
  tab.addEventListener(WORKSPACE_CHANGE, () => seen.push(recentToolsSnapshot()));
  withWindow(tab, () => {
    recordToolOpen(68);
    stored = "[85,68,27]";
    recordToolOpen(52);
    tab.localStorage.setItem = () => { throw Error("Quota exceeded"); };
    recordToolOpen(50);
    recordToolOpen(31);
    assert.deepEqual(seen, [[68,27],[52,85,68,27],[50,52,85,68,27],[31,50,52,85,68,27]]);
  });
});
