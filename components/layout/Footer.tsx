"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { socials } from "@/lib/constants";

const links = {
  uy: [
    {
      title: "ئېكولوگىيە",
      items: [
        ["قوراللار", "#projects"],
        ["AI مودېللىرى", "#models"],
        ["ئويۇنلار", "#games"],
        ["كېڭەيتىلمىلەر", "#extensions"],
      ],
    },
    {
      title: "بىلىم",
      items: [
        ["ماقالىلەر", "/articles"],
        ["ئىدراك ھەققىدە", "/what-is-idirak"],
        ["ئۇيغۇر AI", "/uyghur-ai"],
        ["سۈنئىي ئىدراك", "/suniy-idrak"],
      ],
    },
    {
      title: "جەمئىيەت",
      items: [
        ["تەتقىقات", "#research"],
        ["يول خەرىتىسى", "#roadmap"],
        ["خەۋەرنامە", "#community"],
        ["مەخپىيەتلىك", "/privacy"],
      ],
    },
  ],
  en: [
    {
      title: "Ecosystem",
      items: [
        ["All products", "#projects"],
        ["AI models", "#models"],
        ["Games", "#games"],
        ["Extensions", "#extensions"],
      ],
    },
    {
      title: "Knowledge",
      items: [
        ["Articles", "/articles"],
        ["What is Idirak?", "/what-is-idirak"],
        ["Uyghur AI", "/uyghur-ai"],
        ["Artificial intelligence", "/suniy-idrak"],
      ],
    },
    {
      title: "Community",
      items: [
        ["Research", "#research"],
        ["Roadmap", "#roadmap"],
        ["Newsletter", "#community"],
        ["Privacy", "/privacy"],
      ],
    },
  ],
};

export default function Footer() {
  const { language, dir } = useLanguage();
  const groups = links[language];

  return (
    <footer className="v2-footer" dir={dir}>
      <div aria-hidden="true" className="v2-footer-atlas" />
      <div className="container relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.15fr_1.85fr] lg:gap-20 lg:py-20">
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Idirak home"
            >
              <span className="v2-logo-mark h-12 w-12">
                <Image
                  src="/assets/brainwave-symbol.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="h-7 w-7"
                />
              </span>
              <span>
                <span className="block text-xl font-semibold tracking-tight text-n-1">
                  Idirak
                </span>
                <span className="mt-1 block text-xs text-n-3">
                  ئىدراك · Uyghur AI Ecosystem
                </span>
              </span>
            </Link>

            <p className="mt-6 text-sm leading-7 text-n-3 sm:text-base">
              {language === "uy"
                ? "ئۇيغۇر تىلى، مەدەنىيىتى، مائارىپى ۋە ئىجادىيىتى ئۈچۈن ياسالغان ئوچۇق سۈنئىي ئىدراك ئېكولوگىيە سىستېمىسى."
                : "An open AI ecosystem advancing the Uyghur language, culture, education, creativity, and everyday knowledge work."}
            </p>

            <Link
              href="https://zaman.idirak.com"
              target="_blank"
              rel="noopener noreferrer"
              className="v2-primary-button mt-7"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {language === "uy" ? "زامان AI نى سىناش" : "Try Zaman AI"}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <nav
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
            aria-label="Footer navigation"
          >
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-n-1">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.items.map(([title, href]) => (
                    <li key={href}>
                      <Link
                        href={href.startsWith("#") ? `/${href}` : href}
                        className="text-sm text-n-3 transition-colors hover:text-n-1"
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-5 border-t border-n-1/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-n-3">
            © {new Date().getFullYear()} Idirak.{" "}
            {language === "uy"
              ? "بارلىق ھوقۇقلار قوغدىلىدۇ."
              : "All rights reserved."}
          </p>

          <p className="flex items-center gap-2 text-xs text-n-3">
            {language === "uy"
              ? "ئۇيغۇر جەمئىيىتى ئۈچۈن"
              : "Built for the Uyghur community"}
            <Heart
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-color-3 text-color-3"
            />
          </p>

          <ul className="flex flex-wrap gap-2">
            {socials.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-icon-button"
                  aria-label={item.title}
                  title={item.title}
                >
                  {item.iconUrl ? (
                    <Image
                      src={item.iconUrl}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 dark:invert"
                    />
                  ) : item.icon ? (
                    <item.icon aria-hidden="true" className="h-4 w-4" />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
