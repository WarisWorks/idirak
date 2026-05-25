"use client";

import { useMemo } from "react";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";
import { Gamepad2, Trophy, Zap } from "lucide-react";

const gameTools = tools.filter((t) => t.category.key === "games");

const gradients: Record<number, string> = {
  8: "from-blue-500 to-cyan-500",
  17: "from-purple-500 to-pink-500",
  42: "from-orange-500 to-red-500",
  45: "from-green-500 to-emerald-500",
  58: "from-amber-500 to-yellow-500",
  63: "from-violet-500 to-indigo-500",
};

const Games: React.FC = () => {
  const { language } = useLanguage();

  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "ئۇيغۇرچە ئويۇنلار",
          text: "دوستلار ۋە ئائىلە ئارىسىدا ئانا تىلىڭىزنى مەشىق قىلىڭ",
          play: "ئويناش",
          hub: "بارلىق ئويۇنلارنى كۆرۈش",
          badge: "ئويۇن",
          new: "يېڭى",
        },
        en: {
          title: "Uyghur Games",
          text: "Practice your mother tongue with friends and family",
          play: "Play",
          hub: "View all games",
          badge: "Game",
          new: "New",
        },
      })[language] || {
        title: "ئۇيغۇرچە ئويۇنلار",
        text: "دوستلار ۋە ئائىلە ئارىسىدا ئانا تىلىڭىزنى مەشىق قىلىڭ",
        play: "ئويناش",
        hub: "بارلىق ئويۇنلارنى كۆرۈش",
        badge: "ئويۇن",
        new: "يېڭى",
      },
    [language]
  );

  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section id="games">
      <div className="container" dir={dir}>
        <Heading
          title={
            <span className="inline-flex items-center gap-3">
              <Gamepad2 className="w-8 h-8 text-color-1" />
              <span>{copy.title}</span>
            </span>
          }
          text={copy.text}
        />

        {/* Stats bar */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center gap-2 px-4 py-2 bg-n-7/50 border border-n-1/10 rounded-full text-sm text-n-3">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>{gameTools.length} {copy.badge}s</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-n-7/50 border border-n-1/10 rounded-full text-sm text-n-3">
            <Zap className="w-4 h-4 text-color-1" />
            <span>{language === "uy" ? "ھەقسىز ئويناش" : "Free to play"}</span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gameTools.map((game) => {
            const gradient = gradients[game.id] ?? "from-color-1 to-color-2";
            const initial = (language === "uy" ? game.name.uy : game.name.en).slice(0, 1);
            return (
              <Link
                key={game.id}
                href={`/tools/${game.id}`}
                className="group relative flex flex-col p-6 bg-n-7/50 border border-n-1/10 rounded-2xl hover:border-color-1/50 transition-all duration-300 hover:shadow-lg hover:shadow-color-1/5"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-color-1/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badge row */}
                <div className="relative flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-n-6 border border-n-1/10 text-n-3">
                    <Gamepad2 className="w-3 h-3" />
                    {copy.badge}
                  </span>
                  {game.isNew && (
                    <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-color-1/20 text-color-1 border border-color-1/30">
                      {copy.new}
                    </span>
                  )}
                </div>

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 mb-4 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg text-white text-xl font-bold select-none`}
                >
                  {initial}
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-semibold text-n-1 mb-2 group-hover:text-color-1 transition-colors">
                  {game.name[language]}
                </h3>
                <p className="relative text-sm text-n-3 leading-relaxed mb-4 flex-grow">
                  {game.description[language]}
                </p>

                {/* CTA */}
                <div className="relative flex items-center gap-2 text-sm font-medium text-color-1 group-hover:gap-3 transition-all">
                  <span>{copy.play}</span>
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Hub link */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://oyun.idirak.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/20"
          >
            <Gamepad2 className="w-5 h-5" />
            {copy.hub}
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Games;
