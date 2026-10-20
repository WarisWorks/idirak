"use client";

import { ArrowUpRight } from "@/components/ui/SpriteIcon";

interface ButtonProps {
  className?: string;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  px?: string;
  white?: boolean;
}

export default function Button({
  className = "",
  href,
  onClick,
  children,
  px,
  white = false,
}: ButtonProps) {
  const classes = `${white ? "v2-primary-button" : "v2-secondary-button"} ${px || "px-5"} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {href && <ArrowUpRight aria-hidden="true" className="h-4 w-4" />}
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
