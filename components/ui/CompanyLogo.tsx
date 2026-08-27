"use client";

import { useMemo } from "react";
import Image from "next/image";
import { companyLogos } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";
import { projectUrl } from "@/lib/project-registry";

interface CompanyLogoProps {
  className?: string;
}

// Logo links - mylogo2 (index 2) links to zaman.idirak.com
const logoLinks: Record<number, string> = {
  2: projectUrl("zaman"), // mylogo2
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

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...companyLogos, ...companyLogos];

  const renderLogo = (logo: string, index: number) => {
    // Use modulo to get the correct link for duplicated logos
    const originalIndex = index % companyLogos.length;
    const link = logoLinks[originalIndex];

    const content = (
      <Image
        src={logo}
        width={100}
        height={24}
        alt={`Logo ${originalIndex + 1}`}
        className={link ? "hover:scale-110 transition-transform duration-300" : ""}
        style={{ width: "auto", height: "auto" }}
      />
    );

    return (
      <li
        className="flex items-center justify-center px-8 shrink-0"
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
  };

  return (
    <div className={className}>
      <h5 className="tagline mb-6 text-center text-n-1/50">{caption}</h5>
      <div className="overflow-hidden">
        <ul className="flex animate-marquee hover:pause-animation">
          {duplicatedLogos.map((logo, index) => renderLogo(logo, index))}
        </ul>
      </div>
    </div>
  );
};

export default CompanyLogo;
