"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from "react";
import { setCookie, getCookie } from "cookies-next";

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
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const [mounted, setMounted] = useState(false);

  // Read from cookie on mount
  useEffect(() => {
    const saved = getCookie("lang") as Language | undefined;
    if (saved && (saved === "uy" || saved === "en")) {
      setLanguageState(saved);
    }
    setMounted(true);
  }, []);

  // Update DOM attributes when language changes
  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = language === "uy" ? "ug" : "en";
      document.documentElement.dir = language === "uy" ? "rtl" : "ltr";
    }
  }, [language, mounted]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setCookie("lang", lang, { maxAge: 60 * 60 * 24 * 365 }); // 1 year
  };

  const toggleLanguage = () => {
    const newLang = language === "uy" ? "en" : "uy";
    setLanguage(newLang);
  };

  const dir: "rtl" | "ltr" = language === "uy" ? "rtl" : "ltr";
  const textDirection: "rtl" | "ltr" = dir;

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      dir,
      textDirection,
    }),
    [language, dir]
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
