"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { socials } from "@/lib/constants";

export default function Footer() {
  const { language } = useLanguage();

  const copyrightText = useMemo(() => {
    return language === "uy"
      ? "بارلىق ھوقۇقلار قوغدىلىدۇ."
      : "All rights reserved.";
  }, [language]);

  return (
    <footer className="py-10 border-t border-n-6">
      <div className="container">
        {/* SEO Internal Links */}
        <nav className="mb-8">
          <ul className="flex flex-wrap gap-6 justify-center">
            <li>
              <Link
                href="/what-is-idirak"
                className="text-n-4 hover:text-n-1 transition-colors"
              >
                What is Idirak?
              </Link>
            </li>
            <li>
              <Link
                href="/suniy-idrak"
                className="text-n-4 hover:text-n-1 transition-colors"
              >
                سۈنئىي ئىدراك
              </Link>
            </li>
            <li>
              <Link
                href="/uyghur-ai"
                className="text-n-4 hover:text-n-1 transition-colors"
              >
                Uyghur AI
              </Link>
            </li>
            <li>
              <a
                href="https://zaman.idirak.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-n-4 hover:text-n-1 transition-colors"
              >
                AI قوراللىرى
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex sm:justify-between justify-center items-center gap-10 max-sm:flex-col">
          <p className="caption text-n-4">
            © {new Date().getFullYear()} Uyghur AI. {copyrightText}
          </p>

          <ul className="flex gap-5 flex-wrap">
            {socials.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-n-7 rounded-full transition-colors hover:bg-n-6"
                  aria-label={item.title}
                  title={item.title}
                >
                  {item.iconUrl ? (
                    <Image
                      src={item.iconUrl}
                      alt={item.title}
                      width={16}
                      height={16}
                    />
                  ) : item.icon ? (
                    <item.icon className="w-4 h-4" />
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
