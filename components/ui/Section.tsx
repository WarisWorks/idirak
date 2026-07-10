"use client";

interface SectionProps {
  className?: string;
  id?: string;
  crosses?: boolean;
  crossesOffset?: string;
  customPaddings?: string;
  children: React.ReactNode;
}

export default function Section({
  className = "",
  id,
  crosses = false,
  customPaddings,
  children,
}: SectionProps) {
  const Tag = id ? "section" : "div";
  const spacing = customPaddings || "py-16 lg:py-24 xl:py-28";

  return (
    <Tag
      id={id}
      className={`relative ${spacing} ${crosses ? "border-t border-n-1/10" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
