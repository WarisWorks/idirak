"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { loading } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";

const messages = {
  uy: "AI ھەرىكەتتە",
  en: "AI in progress",
};

interface GeneratingProps {
  className?: string;
}

const Generating: React.FC<GeneratingProps> = ({ className }) => {
  const { language } = useLanguage();
  const text = messages[language] || messages.uy;
  const dir = language === "uy" ? "rtl" : "ltr";

  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [language]);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          setDisplayedText("");
          setCurrentIndex(0);
        }
      },
      currentIndex < text.length ? 100 : 1000
    );

    return () => clearTimeout(timeout);
  }, [currentIndex, text]);

  return (
    <div
      className={`flex min-w-0 items-center h-[3.25rem] px-3 sm:px-5 bg-n-8/80 rounded-[1.7em] ${className || ""} text-sm sm:text-base backdrop-blur-md`}
      dir={dir}
    >
      <Image
        className="me-3 h-5 w-5 shrink-0 animate-spin"
        src={loading}
        width={20}
        height={20}
        alt="Loading"
      />
      {displayedText}
      <span className="animate-pulse">|</span>
    </div>
  );
};

export default Generating;
