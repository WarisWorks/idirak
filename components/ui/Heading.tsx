"use client";

import Tagline from "./Tagline";
import { useLanguage } from "@/lib/i18n/context";

interface HeadingProps {
  className?: string;
  title?: React.ReactNode;
  text?: string;
  tag?: string;
}

const Heading: React.FC<HeadingProps> = ({ className, title, text, tag }) => {
  const { dir } = useLanguage();

  return (
    <div
      className={`${className || ""} max-w-[50rem] mx-auto mb-12 lg:mb-20 md:text-center`}
      dir={dir}
    >
      {tag && <Tagline className="mb-4 md:justify-center">{tag}</Tagline>}
      {title && <h3 className="h3">{title}</h3>}
      {text && <p className="body-2 mt-4 text-n-4">{text}</p>}
    </div>
  );
};

export default Heading;
