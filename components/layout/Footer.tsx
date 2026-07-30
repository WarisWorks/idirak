"use client";

import {
  Coffee,
  Globe2,
  Instagram,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { DEFAULT_HOMEPAGE_URL } from "@/lib/seo";

type FooterLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const footerLinks: FooterLink[] = [
  {
    label: "Instagram — @uyghurai",
    href: "https://instagram.com/uyghurai",
    icon: Instagram,
  },
  {
    label: "X — @uyghurai",
    href: "https://x.com/uyghurai",
    icon: Twitter,
  },
  {
    label: "YouTube — UyghurAI",
    href: "https://www.youtube.com/@UyghurAI",
    icon: Youtube,
  },
  {
    label: "Idirak website",
    href: DEFAULT_HOMEPAGE_URL,
    icon: Globe2,
  },
  {
    label: "Support UyghurAI on Ko-fi",
    href: "https://ko-fi.com/uyghurAI",
    icon: Coffee,
  },
];

export default function Footer() {
  return (
    <footer className="v2-footer relative overflow-hidden border-t border-n-1/10">
      <div aria-hidden="true" className="v2-footer-atlas opacity-50" />
      <nav
        className="container relative flex min-h-32 items-center justify-center py-10"
        aria-label="Social links"
      >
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
    </footer>
  );
}
