import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { readProjectCatalogue } from "./lib/project-data.mjs";

const { getHomeFaq } = await loadTypeScript(new URL("../lib/home-faq.ts", import.meta.url));
const { faqPageJsonLd, serializeJsonLd } = await loadTypeScript(new URL("../lib/seo.ts", import.meta.url));
const { fixedLanguageRoute, LEARN_HUB_PATHS, UYGHUR_AI_HUB_PATHS } = await loadTypeScript(new URL("../lib/i18n/routes.ts", import.meta.url));

test("homepage FAQ schema preserves the visible answers and language", () => {
  for (const [language, locale] of [["uy", "ug"], ["en", "en"]]) {
    const entries = getHomeFaq(language, 97);
    const schema = faqPageJsonLd(`https://www.idirak.com/${locale}`, entries, locale);
    assert.equal(schema.inLanguage, locale);
    assert.deepEqual(schema.mainEntity.map((entry) => ({
      question: entry.name, answer: entry.acceptedAnswer.text,
    })), entries);
    assert.equal(new Set(entries.map((entry) => entry.question)).size, entries.length);
  }
});

test("homepage answers use the current catalogue size", () => {
  for (const language of ["uy", "en"]) {
    assert.match(getHomeFaq(language, 97)[0].answer, /\b97\b/);
    assert.match(getHomeFaq(language, 103)[0].answer, /\b103\b/);
    assert.doesNotMatch(getHomeFaq(language, 103)[0].answer, /\b97\b|60\+/);
  }
});

test("existing Uyghur FAQs retain their default language and empty lists emit no schema", () => {
  assert.equal(faqPageJsonLd("https://www.idirak.com/tools/7", [{ question: "نېمە؟", answer: "جاۋاب" }]).inLanguage, "ug");
  assert.equal(faqPageJsonLd("https://www.idirak.com/tools/95", []), null);
});

test("JSON-LD escapes script boundaries while preserving content", () => {
  const content = { name: '</script><script>alert("test")</script>', description: "ئۇيغۇرچە & English" };
  const serialized = serializeJsonLd(content);
  assert.ok(!serialized.includes("<"));
  assert.deepEqual(JSON.parse(serialized), content);
});

test("the Uyghur AI hub pages are a reciprocal language pair", () => {
  const english = fixedLanguageRoute(UYGHUR_AI_HUB_PATHS.en);
  const uyghur = fixedLanguageRoute(UYGHUR_AI_HUB_PATHS.uy);
  assert.equal(english.language, "en");
  assert.equal(uyghur.language, "uy");
  assert.equal(english.counterpart, UYGHUR_AI_HUB_PATHS.uy);
  assert.equal(uyghur.counterpart, UYGHUR_AI_HUB_PATHS.en);
  assert.deepEqual(fixedLanguageRoute("/uyghur-ai/"), english, "a trailing slash is the same page");
});

test("every curated Uyghur AI hub tool exists in the active catalogue", () => {
  const source = readFileSync(new URL("../lib/uyghur-ai-hub.ts", import.meta.url), "utf8");
  const groups = [...source.matchAll(/toolIds:\s*\[([\d,\s]+)\]/g)];
  const ids = new Set(readProjectCatalogue().map((project) => project.id));
  assert.ok(groups.length > 0, "the hub must have capability groups");
  for (const [, list] of groups) {
    for (const id of list.split(",").map((value) => value.trim()).filter(Boolean).map(Number)) {
      assert.ok(ids.has(id), `Uyghur AI hub lists unknown tool ${id}`);
    }
  }
});

test("the learning hub pages are a reciprocal language pair", () => {
  const english = fixedLanguageRoute(LEARN_HUB_PATHS.en);
  const uyghur = fixedLanguageRoute(LEARN_HUB_PATHS.uy);
  assert.equal(english.language, "en");
  assert.equal(uyghur.language, "uy");
  assert.equal(english.counterpart, LEARN_HUB_PATHS.uy);
  assert.equal(uyghur.counterpart, LEARN_HUB_PATHS.en);
});

test("pages that follow the visitor's language are not pinned", () => {
  for (const path of ["/", "/ug", "/en", "/tools", "/what-is-idirak", "/uyghur-ai-extra", "/articles/uyghur-ai-glossary"]) {
    assert.equal(fixedLanguageRoute(path), undefined, path);
  }
});
