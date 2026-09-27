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
import { fixedLanguageRoute } from "./routes";

export type Language = "uy" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  dir: "rtl" | "ltr";
  textDirection: "rtl" | "ltr";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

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

  // Keep client navigations between localized routes in sync with the
  // server-rendered <html> attributes.
  useEffect(() => {
    document.documentElement.lang = language === "uy" ? "ug" : "en";
    document.documentElement.dir = language === "uy" ? "rtl" : "ltr";
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setSelectedLanguage(lang);
      setCookie("lang", lang, {
        maxAge: 60 * 60 * 24 * 365,
        path: "/",
        sameSite: "lax",
      });

      // A single-language page cannot change its text, so switching opens
      // its translation instead.
      const fixedRoute = fixedLanguageRoute(pathname);
      if (fixedRoute) {
        if (lang !== fixedRoute.language) router.push(fixedRoute.counterpart);
        return;
      }

      if (routeLanguage) {
        const segments = pathname.split("/");
        segments[1] = lang === "uy" ? "ug" : "en";
        router.push(segments.join("/") || "/");
      }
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
