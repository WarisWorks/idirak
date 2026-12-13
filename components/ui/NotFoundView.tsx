"use client";

import Link from "@/components/ui/SiteLink";
import { Search } from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { openGlobalSearch } from "@/lib/open-search";

const copy = {
  uy: {
    code: "404",
    title: "بۇ بەت تېپىلمىدى",
    text: "ئادرېس خاتا ياكى بەت يۆتكەلگەن بولۇشى مۇمكىن. تۆۋەندىكى ئۇلانمىلاردىن داۋاملاشتۇرۇڭ ياكى ئىزدەڭ.",
    search: "قورال ۋە ماقالە ئىزدەش",
    links: [
      { href: "/ug", label: "باش بەت" },
      { href: "/tools", label: "بارلىق قوراللار" },
      { href: "/articles", label: "ماقالىلەر" },
    ],
  },
  en: {
    code: "404",
    title: "Page not found",
    text: "The address may be wrong, or the page has moved. Carry on from one of these links, or search.",
    search: "Search tools and articles",
    links: [
      { href: "/en", label: "Home" },
      { href: "/tools", label: "All tools" },
      { href: "/articles", label: "Articles" },
    ],
  },
} as const;

export default function NotFoundView() {
  const { language, dir } = useLanguage();
  const content = copy[language];

  return (
    <section className="container py-24 text-center lg:py-32" dir={dir}>
      <p className="v2-eyebrow mx-auto">{content.code}</p>
      <h1 className="mt-6 text-3xl font-semibold text-n-1 lg:text-5xl">
        {content.title}
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-n-3">{content.text}</p>
      <button
        type="button"
        onClick={openGlobalSearch}
        className="v2-primary-button mx-auto mt-9 h-12 px-6"
      >
        <Search aria-hidden="true" className="h-4 w-4" />
        {content.search}
      </button>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {content.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-6 items-center gap-1 font-semibold text-color-1 hover:underline"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
