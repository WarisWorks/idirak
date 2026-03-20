"use client";

import { useMemo } from "react";
import Image from "next/image";
import { companyLogos } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";

interface CompanyLogoProps {
  className?: string;
}

// Logo links - mylogo2 (index 2) links to zaman.idirak.com
const logoLinks: Record<number, string> = {
  2: "https://zaman.idirak.com", // mylogo2
};

const CompanyLogo: React.FC<CompanyLogoProps> = ({ className }) => {
  const { language } = useLanguage();
  const caption = useMemo(
    () =>
      language === "en"
        ? "A new wave of intelligence is ready for you"
        : "يېڭى ئۇقۇم ۋە ئەقلى ئىدراك ئامبىرى سىزنىڭ ئىشلىتىشىڭزنى كۈتمەكتە",
    [language]
  );

  return (
    <div className={className}>
      <h5 className="tagline mb-6 text-center text-n-1/50">{caption}</h5>
      <ul className="flex">
        {companyLogos.map((logo, index) => {
          const link = logoLinks[index];
          const content = (
            <Image
              src={logo}
              width={134}
              height={28}
              alt={`Logo ${index + 1}`}
              className={link ? "hover:scale-110 transition-transform duration-300" : ""}
              style={{ width: "auto", height: "auto" }}
            />
          );

          return (
            <li
              className="flex items-center justify-center flex-1 h-[8.5rem]"
              key={index}
            >
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  title={language === "uy" ? "زامان AI نى سىناڭ" : "Try Zaman AI"}
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CompanyLogo;
