import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { readProjectCatalogue } from "./lib/project-data.mjs";

const { getHomeFaq } = await loadTypeScript(new URL("../lib/home-faq.ts", import.meta.url));
const {
  faqPageJsonLd,
  languagePairAlternates,
  ORGANIZATION_SAME_AS,
  pageSocialMetadata,
  serializeJsonLd,
  SITE_SOCIALS,
} = await loadTypeScript(new URL("../lib/seo.ts", import.meta.url));
const { learningLaunchUrl, ogenPracticeLinks } = await loadTypeScript(new URL("../lib/learning-links.ts", import.meta.url));
const { englishAddress, fixedLanguageDestination, fixedLanguageRoute, hasEnglishAddress, LEARN_HUB_PATHS, pagePathFor, UYGHUR_AI_HUB_PATHS } = await loadTypeScript(new URL("../lib/i18n/routes.ts", import.meta.url));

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

test("Organization JSON-LD includes the official code and model profiles", () => {
  assert.deepEqual(ORGANIZATION_SAME_AS, [
    ...SITE_SOCIALS,
    "https://github.com/WarisWorks",
    "https://huggingface.co/UyghurAI",
    "https://www.wikidata.org/wiki/Q142307546",
  ]);

  const homepage = readFileSync(
    new URL("../components/home/LocalizedHomePage.tsx", import.meta.url),
    "utf8",
  );
  assert.match(homepage, /sameAs: ORGANIZATION_SAME_AS/);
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
  for (const path of ["/", "/ug", "/en", "/tools", "/uyghur-ai-extra", "/articles/uyghur-ai-glossary"]) {
    assert.equal(fixedLanguageRoute(path), undefined, path);
  }
});


test("the English brand article has no invented translation", () => {
  assert.deepEqual(fixedLanguageRoute("/what-is-idirak"), { language: "en" });
  assert.equal(fixedLanguageDestination("/what-is-idirak", "uy"), "/ug");
  assert.equal(fixedLanguageDestination("/what-is-idirak", "en"), undefined);
  assert.equal(fixedLanguageDestination("/uyghur-ai", "uy"), "/suniy-idrak");
  assert.equal(fixedLanguageDestination("/tools", "en"), undefined);
});

test("page share cards use the page's copy and the existing raster image", () => {
  const card = pageSocialMetadata("Idirak Workspace", "A workspace", "/workspace");
  assert.equal(card.openGraph.url, "https://www.idirak.com/workspace");
  assert.equal(card.openGraph.title, card.twitter.title);
  assert.equal(card.openGraph.description, card.twitter.description);
  assert.equal(card.openGraph.images[0].url, "https://www.idirak.com/og-image.png");
  assert.deepEqual(card.twitter.images, [card.openGraph.images[0].url]);
});

test("Uyghur learners open genuine localized Ogen routes and other launch URLs stay intact", () => {
  const url = "https://ogen.idirak.com/";
  assert.equal(learningLaunchUrl(31, url, "uy"), "https://ogen.idirak.com/ug");
  assert.equal(learningLaunchUrl(31, url, "en"), url);
  assert.equal(learningLaunchUrl(63, "https://oyun.idirak.com", "en"), "https://oyun.idirak.com");
  assert.deepEqual(ogenPracticeLinks("uy").map(link => link.href), ["https://ogen.idirak.com/ug/alphabet", "https://ogen.idirak.com/ug/phrases"]);
  assert.deepEqual(ogenPracticeLinks("en").map(link => link.href), ["https://ogen.idirak.com/alphabet", "https://ogen.idirak.com/phrases"]);
});

test("Oyun launches its verified Uyghur homepage while English and other origins stay intact", () => {
  const url = readProjectCatalogue().find(project => project.id === 63).url;
  assert.equal(url, "https://oyun.idirak.com/");
  assert.equal(learningLaunchUrl(63, url, "uy"), "https://oyun.idirak.com/ug/");
  assert.equal(learningLaunchUrl(63, url, "en"), url);
  assert.equal(learningLaunchUrl(63, "https://oyun.idirak.com", "en"), "https://oyun.idirak.com");
  assert.equal(learningLaunchUrl(31, url, "uy"), url, "another tool is not redirected to Oyun");
  assert.equal(learningLaunchUrl(63, "https://ogen.idirak.com/", "uy"), "https://ogen.idirak.com/", "another origin is not redirected");
});

test("tool, About and Platform pages have an English address; Uyghur-only content does not", () => {
  for (const path of ["/tools/63", "/tools/1", "/about", "/platform", "/about/"]) {
    assert.equal(hasEnglishAddress(path), true, path);
  }
  assert.equal(englishAddress("/tools/63"), "/en/tools/63");
  assert.equal(englishAddress("/about/"), "/en/about");
  // Article and news bodies are written in Uyghur only, so an English address
  // would be a near-duplicate; category pages already print both languages.
  for (const path of ["/articles/ai-agents", "/news", "/tools", "/tools/category/games", "/tools/63/opengraph-image", "/workspace", "/"]) {
    assert.equal(hasEnglishAddress(path), false, path);
    assert.equal(englishAddress(path), undefined, path);
  }
  assert.equal(pagePathFor("/tools/63", "en"), "/en/tools/63");
  assert.equal(pagePathFor("/tools/63", "uy"), "/tools/63");
  assert.equal(pagePathFor("/articles/ai-agents", "en"), "/articles/ai-agents");
});

test("each language version is canonical for itself and Uyghur is the x-default", () => {
  const origin = "https://www.idirak.com";
  for (const locale of ["ug", "en"]) {
    const alternates = languagePairAlternates("/tools/63", locale);
    assert.equal(alternates.canonical, locale === "en" ? `${origin}/en/tools/63` : `${origin}/tools/63`);
    assert.deepEqual(alternates.languages, {
      ug: `${origin}/tools/63`,
      en: `${origin}/en/tools/63`,
      "x-default": `${origin}/tools/63`,
    });
  }
});
