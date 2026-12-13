"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  Command,
  Heart,
  Menu,
  Search,
  X,
} from "lucide-react";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { bindFocusTrap } from "@/lib/focus-trap";
import { openGlobalSearch } from "@/lib/open-search";
import ThemeToggle from "@/components/ui/ThemeToggle";
import InstallAppButton from "@/components/ui/InstallAppButton";
import { projectUrl } from "@/lib/project-registry";
import { SOCIAL_PROFILES } from "@/lib/seo";

const navigation = {
  uy: [
    { title: "خىزمەت بوشلۇقى", url: "/workspace" },
    { title: "قوراللار", url: "#products" },
    { title: "بارلىق تۈرلەرنى كۆرۈش", url: "/projects" },
    { title: "ئويۇنلار", url: "/tools/category/games" },
    { title: "ئائىلە ئۆگىنىشى", url: "#learn" },
    { title: "ماقالىلەر", url: "/articles" },
    { title: "تېخنىكا خەۋەرلىرى", url: "/news" },
    { title: "ئاساسلىق تۈرلەر", url: "#integrations" },
    { title: "جەمئىيەت", url: "#community" },
    { title: "سۇپا ھەققىدە", url: "/platform" },
  ],
  en: [
    { title: "Workspace", url: "/workspace" },
    { title: "Tools", url: "#products" },
    { title: "Projects", url: "/projects" },
    { title: "Games", url: "/tools/category/games" },
    { title: "Family learning", url: "#learn" },
    { title: "Blog", url: "/articles" },
    { title: "News", url: "/news" },
    { title: "Core projects", url: "#integrations" },
    { title: "Community", url: "#community" },
    { title: "Platform", url: "/platform" },
  ],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const { language, toggleLanguage, dir } = useLanguage();
  const pathname = usePathname();
  const isLocalizedHomePage = pathname === "/en" || pathname === "/ug";
  const isHomePage = pathname === "/" || isLocalizedHomePage;
  const localeHomePath = language === "uy" ? "/ug" : "/en";
  const alternateLocalePath = language === "uy" ? "/en" : "/ug";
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
    const frame = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  /**
   * The open menu covers the page, so Tab stays inside it — the trigger doubles
   * as the close button and joins the cycle — and Escape closes it, handing
   * focus back to that trigger.
   */
  useEffect(() => {
    if (!menuOpen) return;
    return bindFocusTrap({
      containers: [menuTriggerRef.current, menuRef.current],
      initialFocus: firstMenuLinkRef.current,
      returnFocus: menuTriggerRef.current,
      onEscape: () => setMenuOpen(false),
    });
  }, [menuOpen]);

  const hrefFor = (url: string) => {
    if (url.startsWith("#") && !isHomePage) return `${localeHomePath}${url}`;
    return url;
  };

  const closeMenu = () => setMenuOpen(false);
  const themeLabels =
    language === "uy"
      ? { light: "يورۇق ھالەت", dark: "قاراڭغۇ ھالەت" }
      : { light: "Light mode", dark: "Dark mode" };

  return (
    <>
      <header
        className={`v2-header ${isHomePage ? "v2-header-home" : ""} ${scrolled || menuOpen ? "v2-header-scrolled" : ""}`}
        dir={dir}
      >
        <div className="container v2-header-inner flex items-center gap-2 sm:gap-3">
          {!isHomePage && (
            <Link
              href={localeHomePath}
              className="v2-icon-button v2-header-action shrink-0"
              aria-label={language === "uy" ? "باش بەت" : "Home"}
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 rtl:rotate-180"
              />
            </Link>
          )}

          <Link
            href={localeHomePath}
            className="group flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 sm:gap-3"
            // Starts with the visible wordmark and tagline (the space between
            // their spans keeps them two words), so speech control users can
            // say what they see (WCAG 2.5.3).
            aria-label="Idirak Uyghur AI Ecosystem, home"
          >
            <span className="v2-logo-mark v2-header-logo">
              <Image
                src="/assets/brainwave-symbol.svg"
                alt=""
                width={32}
                height={32}
                priority
                className="h-6 w-6 sm:h-7 sm:w-7"
              />
            </span>
            <span className={isHomePage ? "min-w-0 max-[359px]:hidden" : "min-w-0 max-[419px]:hidden"}>
              <span className="block text-[1.05rem] font-semibold leading-none tracking-[-0.02em] text-n-1">
                Idirak
              </span>{" "}
              <span className="mt-1 hidden whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.18em] text-n-3 sm:block">
                Uyghur AI Ecosystem
              </span>
            </span>
          </Link>

          <nav
            className="v2-desktop-nav mx-auto shrink-0 items-center rounded-full border border-n-1/10 bg-n-8/45 p-1.5 backdrop-blur-xl"
            aria-label="Primary navigation"
          >
            {items.map((item) => (
              <Link
                key={item.url}
                href={hrefFor(item.url)}
                className={`v2-nav-link ${["/workspace", "#products", "/tools/category/games", "#learn", "/articles", "/news"].includes(item.url) ? "" : "v2-nav-secondary"}`}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={openGlobalSearch}
              className="v2-search-trigger v2-header-action"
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

            {/* Every tool is free; this is how visitors can help keep it so.
                A plain link in the header, not a floating widget, so it
                never covers the page on a phone. */}
            <a
              href={SOCIAL_PROFILES.koFi}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-header-support"
              aria-label={language === "uy" ? "Ko-fi دا Idirak نى قوللاش" : "Support Idirak on Ko-fi"}
            >
              <Heart aria-hidden="true" className="h-4 w-4" fill="currentColor" />
              <span className="v2-header-support-label">
                {language === "uy" ? "قوللاش" : "Support"}
              </span>
            </a>

            <ThemeToggle className="v2-desktop-header-control v2-header-action" />

            {isLocalizedHomePage ? (
              <Link
                href={alternateLocalePath}
                hrefLang={language === "uy" ? "en" : "ug"}
                className="v2-language-button v2-header-language"
                aria-label={
                  language === "uy"
                    ? "Switch to English"
                    : "ئۇيغۇرچىغا ئالماشتۇرۇش"
                }
              >
                {language === "uy" ? "EN" : "ئۇيغۇرچە"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={toggleLanguage}
                className="v2-language-button v2-header-language"
                aria-label={
                  language === "uy"
                    ? "Switch to English"
                    : "ئۇيغۇرچىغا ئالماشتۇرۇش"
                }
              >
                {language === "uy" ? "EN" : "ئۇيغۇرچە"}
              </button>
            )}

            <Link
              href={projectUrl("zaman")}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-primary-button v2-desktop-header-control v2-header-zaman"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              <span>{language === "uy" ? "زامان" : "Zaman"}</span>
            </Link>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="v2-icon-button v2-header-action v2-header-menu-trigger"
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
        ref={menuRef}
        id="v2-mobile-navigation"
        className={`v2-mobile-nav ${menuOpen ? "v2-mobile-nav-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        dir={dir}
      >
        <div className="container flex min-h-full flex-col pb-[max(1rem,env(safe-area-inset-bottom))] pt-20 sm:pt-24">
          <p className="v2-kicker mb-4 sm:mb-5">
            {language === "uy" ? "ئىدراك V2.0" : "IDIRAK V2.0"}
          </p>
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {items.map((item, index) => (
              <Link
                key={item.url}
                ref={index === 0 ? firstMenuLinkRef : undefined}
                href={hrefFor(item.url)}
                onClick={closeMenu}
                className="v2-mobile-nav-link"
              >
                <span className="font-code text-[0.68rem] text-n-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.title}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ms-auto h-4 w-4 text-n-3"
                />
              </Link>
            ))}
          </nav>

          <div className="v2-mobile-actions mt-auto grid grid-cols-2 gap-2 border-t border-n-1/10 pt-4 sm:pt-5">
            <Link
              href={projectUrl("yardem")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="v2-secondary-button v2-mobile-action"
            >
              <Bot aria-hidden="true" className="h-4 w-4" />
              {language === "uy" ? "ياردەمچى" : "Yardem"}
            </Link>
            <Link
              href={projectUrl("zaman")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="v2-primary-button v2-mobile-action"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {language === "uy" ? "زامان" : "Zaman"}
            </Link>
            <a
              href={SOCIAL_PROFILES.koFi}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="v2-mobile-support col-span-2"
            >
              <Heart aria-hidden="true" className="h-4 w-4" fill="currentColor" />
              {language === "uy" ? "Ko-fi دا Idirak نى قوللاش" : "Support Idirak on Ko-fi"}
            </a>
            <InstallAppButton className="col-span-2" />
            {isLocalizedHomePage ? (
              <Link
                href={alternateLocalePath}
                hrefLang={language === "uy" ? "en" : "ug"}
                onClick={closeMenu}
                className="v2-mobile-utility-button"
              >
                {language === "uy" ? "English" : "ئۇيغۇرچە"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={toggleLanguage}
                className="v2-mobile-utility-button"
              >
                {language === "uy" ? "English" : "ئۇيغۇرچە"}
              </button>
            )}
            <ThemeToggle
              className="v2-mobile-utility-button"
              showLabel
              labels={themeLabels}
            />
          </div>
        </div>
      </div>
    </>
  );
}
