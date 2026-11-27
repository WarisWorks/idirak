import test from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { findNetworkTool, relatedNetworkTools, networkScriptSource } = await loadTypeScript(
  new URL("../lib/network-embed.ts", import.meta.url),
);

const entry = (i, u, c) => ({ i, n: `ئەپ ${i}`, e: `App ${i}`, u, c, p: `/tools/${i}`, q: `/en/tools/${i}` });
const entries = [
  entry(1, "https://putuk.idirak.com/", "utility"),
  entry(2, "https://qolay.idirak.com/", "utility"),
  entry(3, "https://calendar.idirak.com/", "utility"),
  entry(4, "https://oyun.idirak.com/", "games"),
  entry(5, "https://tebrik.netlify.app/", "graphics"),
  entry(6, "https://write.idirak.com/", "utility"),
];

test("an app is found by its hostname, with or without www, or by id", () => {
  assert.equal(findNetworkTool(entries, "putuk.idirak.com").i, 1);
  assert.equal(findNetworkTool(entries, "www.PUTUK.idirak.com").i, 1);
  assert.equal(findNetworkTool(entries, "tebrik.netlify.app").i, 5);
  assert.equal(findNetworkTool(entries, "localhost", 4).i, 4);
  assert.equal(findNetworkTool(entries, "example.com"), null);
});

test("related apps come from the same category first, starting after the app", () => {
  const ids = (tool) => relatedNetworkTools(entries, tool, 3).map((other) => other.i);
  assert.deepEqual(ids(entries[0]), [2, 3, 6]);
  assert.deepEqual(ids(entries[2]), [6, 1, 2]);
  // A category with no other member fills from the rest of the catalogue.
  assert.deepEqual(ids(entries[3]), [5, 6, 1]);
  // An unknown page still gets three apps, never a duplicate.
  assert.deepEqual(ids(null), [1, 2, 3]);
});

test("the served script is self-contained and runs without errors", () => {
  const source = networkScriptSource(entries, "https://www.idirak.com");
  assert.ok(!/\bimport\b|\brequire\(/.test(source));
  // Parses as a plain script.
  assert.doesNotThrow(() => new Function(source));
});

const origin = "https://www.idirak.com";

function renderEmbed(pageLang, dataset = {}) {
  function createElement(tag) {
    return {
      tag,
      children: [],
      attributes: {},
      appendChild(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; },
      setAttribute(name, value) { this.attributes[name] = value; },
    };
  }

  const document = {
    documentElement: { getAttribute: (name) => name === "lang" ? pageLang : null },
    currentScript: { dataset },
    body: createElement("body"),
    head: createElement("head"),
    cookie: "",
    querySelector: (selector) => selector === "style[data-idirak-network-style]" ? document.head.children[0] : null,
    createElement,
  };
  let onLanguageChange;
  class MutationObserver {
    constructor(callback) { onLanguageChange = callback; }
    observe(target, options) {
      assert.equal(target, document.documentElement);
      assert.equal(options.attributes, true);
      assert.equal(options.attributeFilter.join(","), "lang");
    }
  }

  const source = networkScriptSource(entries, origin);
  runInNewContext(source, { window: {}, document, location: { hostname: "putuk.idirak.com" }, URL, MutationObserver });
  const [bar] = document.body.children;
  return {
    bar,
    document,
    changePageLang(lang) {
      pageLang = lang;
      onLanguageChange?.();
    },
  };
}

function assertProjectsLink(bar, lang, dir, path) {
  assert.equal(bar.attributes.lang, lang);
  assert.equal(bar.attributes.dir, dir);
  const label = lang === "en" ? "Projects" : "بارلىق تۈرلەرنى كۆرۈش";
  const projectsLink = bar.children[0].children.find((node) => node.tag === "a" && node.textContent === label);
  assert.equal(projectsLink?.href, `${origin}${path}`);
}

test("the served Projects link follows the embed language without a cookie", async (t) => {
  const cases = [
    { pageLang: "en-US", lang: "en", dir: "ltr", path: "/en/projects" },
    { pageLang: "ug", lang: "ug", dir: "rtl", path: "/projects" },
    { pageLang: "ug", override: "en", lang: "en", dir: "ltr", path: "/en/projects" },
    { pageLang: "en", override: "ug", lang: "ug", dir: "rtl", path: "/projects" },
  ];

  for (const { pageLang, override, lang, dir, path } of cases) {
    await t.test(`html lang=${pageLang}, data-lang=${override ?? "unset"}`, () => {
      const { bar } = renderEmbed(pageLang, override ? { lang: override } : {});
      assertProjectsLink(bar, lang, dir, path);
    });
  }
});

test("an opted-in embed updates the Projects link and direction when the host switches language", () => {
  const { bar, document, changePageLang } = renderEmbed("en", { followLang: "" });
  assertProjectsLink(bar, "en", "ltr", "/en/projects");
  changePageLang("ug");
  assertProjectsLink(bar, "ug", "rtl", "/projects");
  changePageLang("en-US");
  assertProjectsLink(bar, "en", "ltr", "/en/projects");
  assert.deepEqual(document.body.children, [bar]);
  assert.equal(document.head.children.length, 1);
});

test("language changes preserve the initial language unless the host opts in without an override", () => {
  for (const dataset of [{}, { followLang: "", lang: "en" }]) {
    const { bar, changePageLang } = renderEmbed("en", dataset);
    changePageLang("ug");
    assertProjectsLink(bar, "en", "ltr", "/en/projects");
  }
});

test("the bar's own stylesheet is never mistaken for the page's slot", () => {
  const source = networkScriptSource(entries, "https://www.idirak.com");
  assert.ok(source.includes("data-idirak-network-style"));
  assert.ok(!/querySelector\("\[data-idirak-network\]"\)/.test(source));
});
