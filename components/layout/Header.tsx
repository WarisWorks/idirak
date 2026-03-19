"use client";

import { useEffect, useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { navigation } from "@/lib/constants";

export default function Header() {
  const [openNavigation, setOpenNavigation] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  // Check if we're on the homepage
  const isHomePage = pathname === "/";

  const navItems = useMemo(
    () => navigation[language] || navigation.uy,
    [language]
  );

  // IntersectionObserver for active section (only on homepage)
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

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    enablePageScroll();
    setOpenNavigation(false);
  };

  // Get the href for nav items - prepend "/" if on sub-page
  const getNavHref = (url: string) => {
    if (isHomePage) return url;
    // On sub-pages, anchor links should go to homepage
    if (url.startsWith("#")) return `/${url}`;
    return url;
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm">
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        {/* Back button for sub-pages */}
        {!isHomePage && (
          <Link
            href="/"
            className="flex items-center gap-2 me-4 px-3 py-2 rounded-lg bg-n-7 hover:bg-n-6 transition-colors lg:me-6"
            title={language === "uy" ? "باش بەتكە قايتىش" : "Back to Home"}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">
              {language === "uy" ? "باش بەت" : "Home"}
            </span>
          </Link>
        )}

        <Link href="/" className="block w-[12rem] xl:me-8">
          <Image
            src="/assets/brainwave.svg"
            alt="Idirak"
            width={190}
            height={40}
            priority
          />
        </Link>

        <nav
          className={`${
            openNavigation ? "flex" : "hidden"
          } fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={getNavHref(item.url)}
                onClick={handleClick}
                className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 ${
                  isHomePage && item.url === activeHash ? "text-color-1" : ""
                } px-6 py-6 md:py-8 lg:-me-0.25 lg:text-xs lg:font-semibold lg:leading-5 lg:hover:text-n-1 xl:px-12`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </nav>

        <button
          onClick={toggleLanguage}
          className="button hidden me-8 text-n-1/50 transition-colors hover:text-n-1 lg:block"
        >
          {language === "uy" ? "English" : "ئۇيغۇرچە"}
        </button>

        <button
          className="ms-auto lg:hidden"
          onClick={toggleNavigation}
          aria-label="Toggle navigation"
        >
          <svg
            className="overflow-visible"
            width="20"
            height="12"
            viewBox="0 0 20 12"
          >
            <rect
              className={`origin-center transition-all ${
                openNavigation ? "rotate-45 translate-y-[5px]" : ""
              }`}
              y="0"
              width="20"
              height="2"
              rx="1"
              fill="white"
            />
            <rect
              className={`transition-all ${openNavigation ? "opacity-0" : ""}`}
              y="5"
              width="20"
              height="2"
              rx="1"
              fill="white"
            />
            <rect
              className={`origin-center transition-all ${
                openNavigation ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
              y="10"
              width="20"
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
