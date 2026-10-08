"use client";

import { Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";

interface HeadingProps {
  className?: string;
  title?: React.ReactNode;
  text?: string;
  tag?: string;
}

export default function Heading({
  className = "",
  title,
  text,
  tag,
}: HeadingProps) {
  const { dir } = useLanguage();

  return (
    <header
      className={`mx-auto mb-12 max-w-[52rem] text-center lg:mb-16 ${className}`}
      dir={dir}
    >
      {tag && (
        <span className="v2-eyebrow">
          <Sparkles aria-hidden="true" className="h-4 w-4" />
          {tag}
        </span>
      )}
      {title && <h2 className="v2-section-title mx-auto mt-5">{title}</h2>}
      {text && <p className="v2-section-copy mx-auto mt-5">{text}</p>}
    </header>
  );
}
