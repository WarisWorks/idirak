"use client";

import Link from "@/components/ui/SiteLink";
import {
  Coffee,
  Globe2,
  Instagram,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { DEFAULT_HOMEPAGE_URL, SOCIAL_PROFILES } from "@/lib/seo";
import { CONTENT_USE_ANCHOR } from "@/lib/content-license";
import { useLanguage } from "@/lib/i18n/context";
import InstallAppButton from "@/components/ui/InstallAppButton";

type FooterLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const footerLinks: FooterLink[] = [
  {
    label: "Instagram — @uyghurai",
    href: SOCIAL_PROFILES.instagram,
    icon: Instagram,
  },
  {
    label: "X — @uyghurai",
    href: SOCIAL_PROFILES.x,
    icon: Twitter,
  },
  {
    label: "YouTube — UyghurAI",
    href: SOCIAL_PROFILES.youtube,
    icon: Youtube,
  },
  {
    label: "Idirak website",
    href: DEFAULT_HOMEPAGE_URL,
    icon: Globe2,
  },
  {
    label: "Support UyghurAI on Ko-fi",
    href: SOCIAL_PROFILES.koFi,
    icon: Coffee,
  },
];

/**
 * The icon row is deliberately label-free, so these are the only text links in
 * the footer: the terms and the privacy hub are otherwise unreachable from the
 * site's navigation.
 */
const legalLinks = [
  { href: "/projects", label: { uy: "بارلىق تۈرلەرنى كۆرۈش", en: "Projects" } },
  {
    href: "/tools",
    label: { uy: "بارلىق قوراللار", en: "All tools" },
  },
  {
    href: "/about",
    label: { uy: "بىز ھەققىدە", en: "About" },
  },
  {
    href: `/what-is-idirak#${CONTENT_USE_ANCHOR}`,
    label: { uy: "مەزمۇن ئىشلىتىش", en: "Content use" },
  },
  {
    href: "/privacy",
    label: { uy: "مەخپىيەتلىك", en: "Privacy" },
  },
  {
    href: "/status",
    label: { uy: "مۇلازىمەت ھالىتى", en: "Status" },
  },
  {
    href: "/developers",
    label: { uy: "ئاچقۇچىلار", en: "Developers" },
  },
  {
    href: "/what-is-idirak",
    label: { uy: "ئىدراك نېمە؟", en: "What is Idirak" },
  },
] as const;

export default function Footer() {
  const { language, dir } = useLanguage();
  const isUy = language === "uy";

  return (
    <footer className="v2-footer relative overflow-hidden border-t border-n-1/10">
      <div aria-hidden="true" className="v2-footer-atlas opacity-50" />
      {/* Extra bottom padding on small screens keeps the link row clear of the
          fixed back-to-top button, which sits in the bottom-right corner. */}
      <div className="container relative flex min-h-32 flex-col items-center justify-center gap-7 pb-24 pt-10 sm:pb-10">
      <nav aria-label="Social links">
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {footerLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-n-1/10 bg-n-1/[0.04] text-n-3 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-color-1/40 hover:bg-color-1/10 hover:text-n-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-1 focus-visible:ring-offset-4 focus-visible:ring-offset-n-8"
                aria-label={label}
                title={label}
              >
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.8}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <InstallAppButton className="w-full max-w-xs" />

      <nav
        dir={dir}
        aria-label={isUy ? "قانۇنىي ئۇلانمىلار" : "Site information"}
        className={isUy ? "font-uyghur" : undefined}
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0 text-sm text-n-4">
          {legalLinks.map((link, index) => (
            <li key={link.href} className="flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-n-1/20">
                  ·
                </span>
              )}
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center rounded transition-colors hover:text-n-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-1 focus-visible:ring-offset-4 focus-visible:ring-offset-n-8"
              >
                {link.label[language]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      </div>
    </footer>
  );
}
