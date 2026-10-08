"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { loading } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";
import { useVisibleMotion } from "@/lib/use-visible-motion";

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

  // Starts on the whole line, as the server renders it: when typing begins,
  // the loop holds it for its usual second before clearing and retyping,
  // instead of blanking it the moment the prompt scrolls into view.
  const [animation, setAnimation] = useState({
    text,
    displayedText: text,
    currentIndex: text.length,
  });
  // Typing re-renders every 100 ms, forever: it runs only while the prompt
  // is on screen on a desktop, and shows the whole line otherwise.
  const { ref, active } = useVisibleMotion();

  useEffect(() => {
    if (!active) {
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
  }, [animation, active, text]);

  const displayedText = !active
    ? text
    : animation.text === text
      ? animation.displayedText
      : "";

  return (
    <div
      ref={ref}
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
