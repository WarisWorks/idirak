"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Command,
  Menu,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import GlobalSearch, { openGlobalSearch } from "@/components/ui/GlobalSearch";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navigation = {
  uy: [
    { title: "خىزمەت بوشلۇقى", url: "/workspace" },
    { title: "مەھسۇلاتلار", url: "#products" },
    { title: "مودېللار", url: "#models" },
    { title: "ئاچقۇچىلار", url: "#ecosystem" },
    { title: "تەتقىقات", url: "#research" },
    { title: "ماقالىلەر", url: "/articles" },
    { title: "جەمئىيەت", url: "#community" },
  ],
  en: [
    { title: "Workspace", url: "/workspace" },
    { title: "Products", url: "#products" },
    { title: "Models", url: "#models" },
    { title: "Developers", url: "#ecosystem" },
    { title: "Research", url: "#research" },
    { title: "Blog", url: "/articles" },
    { title: "Community", url: "#community" },
  ],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage, dir } = useLanguage();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const items = useMemo(() => navigation[language], [language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const hrefFor = (url: string) => {
    if (url.startsWith("#") && !isHomePage) return `/${url}`;
    return url;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`v2-header ${scrolled || menuOpen ? "v2-header-scrolled" : ""}`}
        dir={dir}
      >
        <div className="container flex h-[4.5rem] items-center gap-2 sm:gap-3 lg:h-[5rem]">
          {!isHomePage && (
            <Link
              href="/"
              className="v2-icon-button shrink-0"
              aria-label={language === "uy" ? "باش بەت" : "Home"}
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 rtl:rotate-180"
              />
            </Link>
          )}

          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2 sm:gap-3"
            aria-label="Idirak home"
          >
            <span className="v2-logo-mark">
              <Image
                src="/assets/brainwave-symbol.svg"
                alt=""
                width={32}
                height={32}
                priority
                className="h-7 w-7"
              />
            </span>
            <span className="min-w-0 max-[359px]:hidden">
              <span className="block text-[1.05rem] font-semibold leading-none tracking-[-0.02em] text-n-1">
                Idirak
              </span>
              <span className="mt-1 hidden text-[0.6rem] font-medium uppercase tracking-[0.18em] text-n-3 sm:block">
                Uyghur AI Ecosystem
              </span>
            </span>
          </Link>

          <nav
            className="mx-auto hidden items-center rounded-full border border-n-1/10 bg-n-8/45 p-1.5 backdrop-blur-xl xl:flex"
            aria-label="Primary navigation"
          >
            {items.map((item) => (
              <Link
                key={item.url}
                href={hrefFor(item.url)}
                className="v2-nav-link"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={openGlobalSearch}
              className="v2-search-trigger"
              aria-label={language === "uy" ? "ئىزدەش" : "Search"}
            >
              <Search
                aria-hidden="true"
                className="h-[1.125rem] w-[1.125rem]"
              />
              <span className="hidden 2xl:inline">
                {language === "uy" ? "ئىزدەش" : "Search"}
              </span>
              <kbd className="hidden 2xl:flex">
                <Command className="h-3 w-3" />K
              </kbd>
            </button>

            <ThemeToggle className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={toggleLanguage}
              className="v2-language-button hidden lg:inline-flex"
              aria-label={
                language === "uy"
                  ? "Switch to English"
                  : "ئۇيغۇرچىغا ئالماشتۇرۇش"
              }
            >
              {language === "uy" ? "EN" : "ئۇيغۇرچە"}
            </button>

            <Link
              href="https://zaman.idirak.com"
              target="_blank"
              rel="noopener noreferrer"
              className="v2-primary-button hidden lg:inline-flex"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              <span>{language === "uy" ? "زامان" : "Try Zaman"}</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="v2-icon-button xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="v2-mobile-navigation"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="v2-mobile-navigation"
        className={`v2-mobile-nav ${menuOpen ? "v2-mobile-nav-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        dir={dir}
      >
        <div className="container flex min-h-full flex-col pb-[max(2rem,env(safe-area-inset-bottom))] pt-24">
          <p className="v2-kicker mb-5">
            {language === "uy" ? "ئىدراك V2.0" : "IDIRAK V2.0"}
          </p>
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {items.map((item, index) => (
              <Link
                key={item.url}
                href={hrefFor(item.url)}
                onClick={closeMenu}
                className="v2-mobile-nav-link"
              >
                <span className="font-code text-[0.68rem] text-n-3">
                  0{index + 1}
                </span>
                <span>{item.title}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ms-auto h-4 w-4 text-n-3"
                />
              </Link>
            ))}
          </nav>

          <div className="mt-auto grid gap-3 border-t border-n-1/10 pt-6 sm:grid-cols-2">
            <Link
              href="https://yardem.idirak.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="v2-secondary-button w-full"
            >
              <Bot aria-hidden="true" className="h-4 w-4" />
              {language === "uy" ? "ياردەمچى" : "Open Yardem"}
            </Link>
            <Link
              href="https://zaman.idirak.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="v2-primary-button w-full"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {language === "uy" ? "زاماننى سىناڭ" : "Try Zaman"}
            </Link>
            <button
              type="button"
              onClick={toggleLanguage}
              className="v2-secondary-button w-full"
            >
              {language === "uy" ? "English" : "ئۇيغۇرچە"}
            </button>
            <ThemeToggle className="w-full rounded-xl" />
          </div>
        </div>
      </div>

      <GlobalSearch />
    </>
  );
}

