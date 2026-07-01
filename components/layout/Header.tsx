"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { navigation } from "@/lib/constants";

export default function Header() {
  const [openNavigation, setOpenNavigation] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigationRef = useRef<HTMLElement | null>(null);
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  const navItems = useMemo(
    () => navigation[language] || navigation.uy,
    [language]
  );

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section observer
  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = navItems
      .map((n) => (n.url?.startsWith("#") ? n.url.slice(1) : null))
      .filter(Boolean) as string[];

    if (!sectionIds.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navItems, isHomePage]);

  useEffect(() => {
    const navigationElement = navigationRef.current;
    return () => {
      enablePageScroll(navigationElement ?? undefined);
    };
  }, []);

  useEffect(() => {
    if (!openNavigation) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleDesktopBreakpoint = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      setOpenNavigation(false);
      enablePageScroll(navigationRef.current ?? undefined);
    };

    mediaQuery.addEventListener("change", handleDesktopBreakpoint);
    return () => mediaQuery.removeEventListener("change", handleDesktopBreakpoint);
  }, [openNavigation]);

  const closeNavigation = () => {
    setOpenNavigation(false);
    enablePageScroll(navigationRef.current ?? undefined);
  };

  const toggleNavigation = () => {
    if (openNavigation) {
      closeNavigation();
    } else {
      setOpenNavigation(true);
      disablePageScroll(navigationRef.current ?? undefined);
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    closeNavigation();
  };

  const getNavHref = (url: string) => {
    if (isHomePage) return url;
    if (url.startsWith("#")) return `/${url}`;
    return url;
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-fustat ${
        scrolled || openNavigation
          ? "bg-n-8/95 backdrop-blur-xl border-b border-n-6"
          : "bg-n-8/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container flex items-center h-[4.75rem] lg:h-[5.25rem]">
        {/* Back button for sub-pages */}
        {!isHomePage && (
          <Link
            href="/"
            className="group flex items-center gap-2 me-4 px-3 py-2 rounded-lg bg-n-7 hover:bg-n-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:rotate-180" />
            <span className="hidden sm:inline text-sm">
              {language === "uy" ? "باش بەت" : "Home"}
            </span>
          </Link>
        )}

        {/* Logo */}
        <Link href="/" className="block w-[10rem] xl:w-[12rem]">
          <Image
            src="/assets/brainwave.svg"
            alt="Idirak"
            width={190}
            height={40}
            priority
            style={{ width: "100%", height: "auto" }}
          />
        </Link>

        {/* Navigation */}
        <nav
          ref={navigationRef}
          id="site-navigation"
          data-scroll-lock-scrollable
          className={`${
            openNavigation ? "flex" : "hidden"
          } absolute top-full left-0 right-0 z-40 h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-n-6 bg-n-8 lg:static lg:flex lg:h-auto lg:ms-auto lg:me-auto lg:overflow-visible lg:border-t-0 lg:bg-transparent lg:z-auto`}
        >
          <div className="relative z-50 flex min-h-full flex-col items-center w-full px-6 py-8 lg:min-h-0 lg:flex-row lg:p-0 lg:w-auto lg:justify-center lg:m-auto">
            {navItems.map((item) => {
              const isActive = isHomePage && item.url === activeHash;
              return (
                <Link
                  key={item.id}
                  href={getNavHref(item.url)}
                  onClick={handleClick}
                  className={`block relative w-full text-center text-lg transition-colors px-6 py-4 rounded-xl lg:w-auto lg:text-sm lg:font-medium lg:py-4 lg:px-4 xl:px-6 lg:rounded-none ${
                    isActive
                      ? "text-color-1 bg-n-7 lg:bg-transparent"
                      : "text-n-1 hover:text-n-1 hover:bg-n-7 lg:hover:bg-transparent lg:text-n-1/80"
                  }`}
                >
                  {item.title}
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-color-1 hidden lg:block" />
                  )}
                </Link>
              );
            })}

            {/* Mobile-only: Language toggle, Yardem & Zaman buttons */}
            <div className="flex flex-col gap-4 w-full mt-8 pt-8 border-t border-n-6 lg:hidden">
              <button
                onClick={() => {
                  toggleLanguage();
                  handleClick();
                }}
                className="w-full px-6 py-4 rounded-xl text-n-1 hover:bg-n-7 transition-colors text-lg font-medium text-center"
              >
                {language === "uy" ? "English" : "ئۇيغۇرچە"}
              </button>
              <Link
                href="https://yardem.idirak.com"
                target="_blank"
                onClick={handleClick}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-n-7 hover:bg-n-6 border border-n-1/10 transition-colors"
              >
                <Bot className="w-5 h-5 text-color-1" />
                <span className="text-lg font-semibold text-n-1">
                  {language === "uy" ? "ياردەمچى ئورلاشتۇرغۇچ" : "Yardem Orchestrator"}
                </span>
              </Link>
              <Link
                href="https://zaman.idirak.com"
                target="_blank"
                onClick={handleClick}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-color-1 hover:bg-color-1/80 transition-colors"
              >
                <Sparkles className="w-5 h-5 text-n-8" />
                <span className="text-lg font-semibold text-n-8">
                  {language === "uy" ? "زامان AI قوراللىرى" : "Zaman AI Tools"}
                </span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Language toggle */}
        <button
          onClick={toggleLanguage}
          className="hidden lg:block px-4 py-2 rounded-lg text-n-1/60 hover:text-n-1 hover:bg-n-7 transition-colors text-sm font-medium"
        >
          {language === "uy" ? "English" : "ئۇيغۇرچە"}
        </button>

        {/* Yardem Button */}
        <Link
          href="https://yardem.idirak.com"
          target="_blank"
          className="hidden lg:flex items-center gap-2 ms-2 px-4 py-2 rounded-lg bg-n-7 hover:bg-n-6 border border-n-1/10 transition-colors"
        >
          <Bot className="w-4 h-4 text-color-1" />
          <span className="text-sm font-semibold text-n-1">
            {language === "uy" ? "ياردەمچى" : "Yardem"}
          </span>
        </Link>

        {/* Zaman AI Button */}
        <Link
          href="https://zaman.idirak.com"
          target="_blank"
          className="hidden lg:flex items-center gap-2 ms-2 px-4 py-2 rounded-lg bg-color-1 hover:bg-color-1/80 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-n-8" />
          <span className="text-sm font-semibold text-n-8">
            {language === "uy" ? "زامان" : "Zaman"}
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="ms-auto lg:hidden p-2"
          onClick={toggleNavigation}
          aria-label="Toggle navigation"
          aria-controls="site-navigation"
          aria-expanded={openNavigation}
        >
          <svg className="w-6 h-5" viewBox="0 0 24 20">
            <rect
              className={`transition-all duration-300 origin-center ${
                openNavigation ? "rotate-45 translate-y-[9px]" : ""
              }`}
              y="0"
              width="24"
              height="2"
              rx="1"
              fill="white"
            />
            <rect
              className={`transition-all duration-300 ${
                openNavigation ? "opacity-0" : ""
              }`}
              y="9"
              width="24"
              height="2"
              rx="1"
              fill="white"
            />
            <rect
              className={`transition-all duration-300 origin-center ${
                openNavigation ? "-rotate-45 -translate-y-[9px]" : ""
              }`}
              y="18"
              width="24"
              height="2"
              rx="1"
              fill="white"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
