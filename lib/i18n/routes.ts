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

/** A rewritten locale segment is an implementation detail, except on homepages. */
export function publicLanguagePathname(pathname: string) {
  return pathname.replace(/^\/(?:ug|en)\/(?=.)/, "/");
}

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

/** A standalone article has no translation: switch to the chosen site's homepage. */
export function fixedLanguageDestination(pathname: string, language: RouteLanguage) {
  const route = fixedLanguageRoute(pathname);
  if (!route || language === route.language) return undefined;
  return route.counterpart ?? (language === "uy" ? "/ug" : "/en");
}
