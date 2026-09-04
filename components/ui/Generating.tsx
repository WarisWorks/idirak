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

  const [animation, setAnimation] = useState({
    text,
    displayedText: "",
    currentIndex: 0,
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const currentIndex = animation.text === text ? animation.currentIndex : 0;

    const timeout = setTimeout(
      () => {
        if (currentIndex < text.length) {
          setAnimation({
            text,
            displayedText: text.slice(0, currentIndex + 1),
            currentIndex: currentIndex + 1,
          });
        } else {
          setAnimation({ text, displayedText: "", currentIndex: 0 });
        }
      },
      currentIndex < text.length ? 100 : 1000
    );

    return () => clearTimeout(timeout);
  }, [animation, prefersReducedMotion, text]);

  const displayedText = prefersReducedMotion
    ? text
    : animation.text === text
      ? animation.displayedText
      : "";

  return (
    <div
      className={`flex min-w-0 items-center h-[3.25rem] px-3 sm:px-5 bg-n-8/80 rounded-[1.7em] ${className || ""} text-sm sm:text-base backdrop-blur-md`}
      dir={dir}
    >
      <Image
        className="me-3 h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none"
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
