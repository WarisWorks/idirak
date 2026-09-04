"use client";

import { useMemo } from "react";
import Image from "next/image";
import { brainwaveWhiteSymbol, gradient, play } from "@/lib/constants";
import ChatBubbleWing from "@/components/svg/ChatBubbleWing";
import { useLanguage } from "@/lib/i18n/context";

export const Gradient: React.FC = () => {
  return (
    <div className="absolute top-0 -left-[10rem] w-[56.625rem] h-[56.625rem] opacity-50 mix-blend-color-dodge pointer-events-none">
      <Image
        className="absolute top-1/2 left-1/2 w-[79.5625rem] max-w-[79.5625rem] h-[88.5625rem] -translate-x-1/2 -translate-y-1/2"
        src={gradient}
        width={1417}
        height={1417}
        alt="Gradient"
      />
    </div>
  );
};

const photoMessages = {
  uy: "بۇ رەسىمنى سۈزۈكلەشتۈر",
  en: "Enhance this photo",
};

const videoMessages = {
  uy: {
    title: "ۋىدىئو ياسىلىپ بولدى",
    status: "ھازىرلا",
  },
  en: {
    title: "Video render complete",
    status: "Just now",
  },
};

export const PhotoChatMessage: React.FC = () => {
  const { language } = useLanguage();
  const message = useMemo(
    () => photoMessages[language] || photoMessages.uy,
    [language]
  );
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <div
      className="absolute inset-x-4 top-5 z-[9] max-w-[17.5rem] rounded-t-xl rounded-bl-xl border border-n-1/10 bg-n-8/90 px-5 py-4 font-code text-sm shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-8 sm:top-8 sm:px-8 sm:py-6 sm:text-base lg:top-16 lg:right-[8.75rem]"
      dir={dir}
    >
      <span className="ai-glow">{message}</span>
      <ChatBubbleWing
        className="absolute left-full bottom-0"
        pathClassName="fill-n-8"
      />
    </div>
  );
};

export const VideoChatMessage: React.FC = () => {
  const { language } = useLanguage();
  const message = useMemo(
    () => videoMessages[language] || videoMessages.uy,
    [language]
  );
  const dir = language === "uy" ? "rtl" : "ltr";
  const titleCharacters = message.title.length;

  return (
    <div
      className="absolute inset-x-4 top-5 z-[5] max-w-[17.5rem] rounded-t-xl rounded-br-xl border border-n-1/10 bg-n-6/90 pb-7 pe-2.5 ps-5 pt-2.5 font-code text-sm shadow-xl backdrop-blur-xl sm:inset-x-auto sm:left-[3.125rem] sm:top-8 sm:w-full sm:text-base"
      dir={dir}
    >
      <span
        className="typewriter"
        style={{ "--type-chars": titleCharacters } as React.CSSProperties}
      >
        {message.title}
      </span>
      <div className="absolute left-5 -bottom-[1.125rem] flex items-center justify-center w-[2.25rem] h-[2.25rem] bg-color-1 rounded-[0.75rem]">
        <Image
          src={brainwaveWhiteSymbol}
          width={26}
          height={26}
          alt="Brainwave"
        />
      </div>
      <p className="tagline absolute right-2.5 bottom-1 text-[0.625rem] text-n-3 uppercase">
        {message.status}
      </p>
      <ChatBubbleWing
        className="absolute right-full bottom-0 -scale-x-100"
        pathClassName="fill-n-6"
      />
    </div>
  );
};

export const VideoBar: React.FC = () => {
  return (
    <div className="absolute inset-x-0 bottom-0 z-[4] flex w-full items-center p-4 sm:p-6">
      <Image
        src={play}
        width={24}
        height={24}
        alt="Play"
        className="object-contain mr-3"
      />

      <div className="flex-1 bg-[#D9D9D9]">
        <div className="w-1/2 h-0.5 bg-color-1"></div>
      </div>
    </div>
  );
};
