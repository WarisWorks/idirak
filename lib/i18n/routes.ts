/**
 * Pages written in one language only, paired with a translation when one exists.
 *
 * Every other route renders in the visitor's chosen language: the proxy
 * serves the prerendered variant (app/[locale]) that matches the `lang`
 * cookie. These pages cannot: their body text is fixed, and a crawler without
 * a cookie would otherwise be told an English page is Uyghur and
 * right-to-left. The proxy and the language switcher both read this one table
 * so the served language, the hreflang pair and the toggle's destination
 * cannot disagree.
 *
 * Kept free of imports: the proxy runs on every request and must not pull the
 * project catalogue in with it.
 */
export type RouteLanguage = "uy" | "en";

export const UYGHUR_AI_HUB_PATHS = Object.freeze({
  en: "/uyghur-ai",
  uy: "/suniy-idrak",
} as const);

export const LEARN_HUB_PATHS = Object.freeze({
  en: "/learn-uyghur",
  uy: "/uyghurche-oginish",
} as const);

interface FixedLanguageRoute {
  language: RouteLanguage;
  /** The same page in the other language. */
  counterpart?: string;
}

const FIXED_LANGUAGE_ROUTES: ReadonlyMap<string, FixedLanguageRoute> = new Map([
  [UYGHUR_AI_HUB_PATHS.en, { language: "en", counterpart: UYGHUR_AI_HUB_PATHS.uy }],
  [UYGHUR_AI_HUB_PATHS.uy, { language: "uy", counterpart: UYGHUR_AI_HUB_PATHS.en }],
  [LEARN_HUB_PATHS.en, { language: "en", counterpart: LEARN_HUB_PATHS.uy }],
  [LEARN_HUB_PATHS.uy, { language: "uy", counterpart: LEARN_HUB_PATHS.en }],
  // The explanatory article is English; /about is a different page, not its translation.
  ["/what-is-idirak", { language: "en" }],
]);

export function fixedLanguageRoute(
  pathname: string,
): FixedLanguageRoute | undefined {
  return FIXED_LANGUAGE_ROUTES.get(pathname.replace(/\/+$/, "") || "/");
}

/**
 * Pages whose English version has its own address, `/en` + the Uyghur path.
 *
 * Most pages answer one URL in whichever language the `lang` cookie picks, so
 * a crawler, which sends no cookie, only ever reads their Uyghur version. That
 * costs nothing where the English version adds little: article and news
 * bodies are written in Uyghur only. These pages do carry full English text
 * (every tool's English name, description and, for most, an English guide;
 * the About and Platform copy), so each gets an English address that search
 * engines can index, paired with the Uyghur one through hreflang.
 *
 * The Uyghur path stays the canonical, x-default address it always was.
 */
const ENGLISH_ADDRESS = /^\/(?:tools\/\d+|about|platform|projects)$/;

export function hasEnglishAddress(pathname: string) {
  return ENGLISH_ADDRESS.test(pathname.replace(/\/+$/, "") || "/");
}

/** "/tools/63" → "/en/tools/63"; undefined when the page has no English address. */
export function englishAddress(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return ENGLISH_ADDRESS.test(path) ? `/en${path}` : undefined;
}

/** The address of a tool, About or Platform page for a reader of `language`. */
export function pagePathFor(pathname: string, language: RouteLanguage) {
  return (language === "en" && englishAddress(pathname)) || pathname;
}

/** A standalone article has no translation: switch to the chosen site's homepage. */
export function fixedLanguageDestination(pathname: string, language: RouteLanguage) {
  const route = fixedLanguageRoute(pathname);
  if (!route || language === route.language) return undefined;
  return route.counterpart ?? (language === "uy" ? "/ug" : "/en");
}
