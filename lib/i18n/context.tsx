"use client";

import {
  useCallback,
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { setCookie } from "cookies-next";
import {
  englishAddress,
  fixedLanguageDestination,
  fixedLanguageRoute,
} from "./routes";

export type Language = "uy" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  dir: "rtl" | "ltr";
  textDirection: "rtl" | "ltr";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

function rememberLanguage(lang: Language) {
  setCookie("lang", lang, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });
}

export function LanguageProvider({
  children,
  initialLanguage = "uy",
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] =
    useState<Language>(initialLanguage);
  const routeLanguage = useMemo<Language | null>(() => {
    const locale = pathname.split("/")[1];
    if (locale === "en") return "en";
    if (locale === "ug") return "uy";
    return fixedLanguageRoute(pathname)?.language ?? null;
  }, [pathname]);
  const language = routeLanguage ?? selectedLanguage;

  // Keep <html> in step with the language on screen. Pages are prerendered
  // per language (app/[locale]), and a page prefetched before the visitor
  // switched arrives with the other language's attributes, so this re-runs
  // whenever the server-rendered language changes as well.
  // Only write what differs: Chrome treats any write to these attributes as a
  // change of direction and language, and restyles the whole page (half a
  // second on a mid-range phone for /tools) even when the value is the same.
  useEffect(() => {
    const root = document.documentElement;
    const lang = language === "uy" ? "ug" : "en";
    const dir = language === "uy" ? "rtl" : "ltr";
    if (root.lang !== lang) root.lang = lang;
    if (root.dir !== dir) root.dir = dir;
  }, [language, initialLanguage]);

  // Opening /ug, /en or an /en/… page is a choice of language for the pages
  // that follow. It is recorded here, once the page is really shown, rather
  // than in the proxy, which cannot tell a visit from the router prefetching
  // the link. (Other /ug/… paths only ever redirect, so are never shown.)
  const homepageLanguage = /^\/(ug|en)(?:\/|$)/.test(pathname) ? routeLanguage : null;
  const [seenHomepage, setSeenHomepage] = useState(homepageLanguage);
  if (homepageLanguage !== seenHomepage) {
    setSeenHomepage(homepageLanguage);
    if (homepageLanguage) setSelectedLanguage(homepageLanguage);
  }
  useEffect(() => {
    if (homepageLanguage) rememberLanguage(homepageLanguage);
  }, [homepageLanguage]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setSelectedLanguage(lang);
      rememberLanguage(lang);

      // A single-language page cannot change its text, so switching opens
      // its translation instead.
      const fixedRoute = fixedLanguageRoute(pathname);
      if (fixedRoute) {
        const destination = fixedLanguageDestination(pathname, lang);
        if (destination) router.push(destination);
        return;
      }

      if (routeLanguage) {
        const segments = pathname.split("/");
        if (segments.length > 2 && lang === "uy") {
          // An /en/… page: its Uyghur version is the plain path.
          router.push(`/${segments.slice(2).join("/")}`);
          return;
        }
        segments[1] = lang === "uy" ? "ug" : "en";
        router.push(segments.join("/") || "/");
        return;
      }

      const english = lang === "en" ? englishAddress(pathname) : undefined;
      if (english) {
        router.push(english);
        return;
      }

      // Every other page follows the `lang` cookie just written, and some of
      // its text is rendered on the server (the /tools headings), so ask for
      // the page again in the new language instead of leaving that text behind.
      router.refresh();
    },
    [pathname, routeLanguage, router],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "uy" ? "en" : "uy");
  }, [language, setLanguage]);

  const dir: "rtl" | "ltr" = language === "uy" ? "rtl" : "ltr";

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      dir,
      textDirection: dir,
    }),
    [language, setLanguage, toggleLanguage, dir],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
