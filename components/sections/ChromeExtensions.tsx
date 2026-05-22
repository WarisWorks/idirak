"use client";

import { useMemo } from "react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import { Chrome, Sun, StickyNote, Clock, Sparkles, Type, Camera, BookOpen, CheckSquare } from "lucide-react";

interface Extension {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
}

const extensions: Extension[] = [
  {
    id: 1,
    name: { uy: "خاتىرە", en: "Uyghur Note" },
    description: {
      uy: "ئۇيغۇرچە خاتىرە يېزىش Chrome كېڭەيتىلمىسى. تور بەتتە تېز خاتىرە يېزىڭ.",
      en: "Uyghur note-taking Chrome extension. Quickly jot down notes while browsing.",
    },
    url: "https://chromewebstore.google.com/detail/%D8%AE%D8%A7%D8%AA%D9%89%D8%B1%DB%95-%E2%80%94-uyghur-note/egmljadmjgikffphdkckejjeingehbok",
    icon: StickyNote,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: 2,
    name: { uy: "ناماز ۋاقتى", en: "Prayer Times" },
    description: {
      uy: "ئۇيغۇرچە ناماز ۋاقتى كۆرسەتكۈچ. ھەر كۈنلۈك ناماز ۋاقتىنى ئاسان كۆرۈڭ.",
      en: "Uyghur Prayer Times display. Easily view daily prayer times.",
    },
    url: "https://chromewebstore.google.com/detail/%D8%A6%DB%87%D9%8A%D8%BA%DB%87%D8%B1-%D9%86%D8%A7%D9%85%D8%A7%D8%B2-%DB%8B%D8%A7%D9%82%D8%AA%D9%89-uyghur/dhbeiialmihppipofiokgckcdngpohaa",
    icon: Clock,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    name: { uy: "Aether يېڭى بەت", en: "Aether New Tab" },
    description: {
      uy: "چىرايلىق يېڭى بەت كېڭەيتىلمىسى. ھەر قېتىم يېڭى بەت ئاچقاندا گۈزەل كۆرۈنۈش.",
      en: "Beautiful new tab extension. Stunning visuals every time you open a new tab.",
    },
    url: "https://chromewebstore.google.com/detail/aether-new-tab/oijcjkigfhjjfobncjepeikbheammfnk",
    icon: Sun,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    name: { uy: "Uyghur Pro", en: "Uyghur Pro: Heritage & UI" },
    description: {
      uy: "ئۇيغۇر مىراسى ۋە كۆرۈنمە يۈز كېڭەيتىلمىسى. توركۆرگۈڭىزنى ئۇيغۇرچە ئۇسلۇبتا بېزەڭ.",
      en: "Uyghur heritage and UI extension. Customize your browser with Uyghur cultural elements.",
    },
    url: "https://chromewebstore.google.com/detail/lkgncabjolllhhokpejadpibeakpojha",
    icon: Sparkles,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: 5,
    name: { uy: "ئۇيغۇرچە خەت گۈزەللىگۈچى", en: "Uyghur Font Beautifier" },
    description: {
      uy: "تور بەتلەردىكى ئۇيغۇرچە خەتلەرنى چىرايلىق قىلىدىغان كېڭەيتىلمە.",
      en: "Extension that beautifies Uyghur fonts on web pages for better readability.",
    },
    url: "https://chromewebstore.google.com/detail/uyghur-font-beautifier/cahlkmoiibhnfbdkhboicpdjhpgihfod",
    icon: Type,
    gradient: "from-rose-500 to-red-500",
  },
  {
    id: 6,
    name: { uy: "Screenshot X", en: "Screenshot X" },
    description: {
      uy: "تور بەتلەرنى ئېكران رەسىمى تارتىش ۋە تەھرىرلەش قورالى.",
      en: "Powerful screenshot capture and editing tool for web pages.",
    },
    url: "https://chromewebstore.google.com/detail/screenshot-x/cjbaphcjfeckacojflplcdpddaalnndg",
    icon: Camera,
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    id: 7,
    name: { uy: "ئۇيغۇرچە ئۆگەنگۈچى", en: "Uyghur Learner" },
    description: {
      uy: "ئۇيغۇر تىلىنى ئۆگىنىشكە ياردەم بېرىدىغان كېڭەيتىلمە.",
      en: "Extension to help you learn the Uyghur language effectively.",
    },
    url: "https://chromewebstore.google.com/detail/uyghur-learner-%D8%A6%DB%87%D9%8A%D8%BA%DB%87%D8%B1%DA%86%DB%95-%D8%A6/fdjaimhidlgmcopmeidoeaogdeofbclg",
    icon: BookOpen,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 8,
    name: { uy: "Focus To-Do", en: "Focus To-Do" },
    description: {
      uy: "ۋەزىپىلەرنى باشقۇرۇش ۋە ۋاقىت باشقۇرۇش قورالى. Pomodoro تېخنىكىسى بىلەن.",
      en: "Task management and time tracking tool with Pomodoro technique.",
    },
    url: "https://chromewebstore.google.com/detail/focus-to-do/bcekglgakmjegkmhcfbloicmdbmehdnf",
    icon: CheckSquare,
    gradient: "from-sky-500 to-cyan-500",
  },
];

const ChromeExtensions: React.FC = () => {
  const { language } = useLanguage();

  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "Chrome كېڭەيتىلمىلىرىمىز",
          text: "توركۆرگۈڭىزنى كۈچەيتىدىغان ئىشلەتكۈچىگە قولايلىق كېڭەيتىلمىلەر",
          install: "ئورنىتىش",
          badge: "Chrome كېڭەيتىلمە",
        },
        en: {
          title: "Our Chrome Extensions",
          text: "User-friendly extensions that enhance your browsing experience",
          install: "Install",
          badge: "Chrome Extension",
        },
      })[language] || {
        title: "Chrome كېڭەيتىلمىلىرىمىز",
        text: "توركۆرگۈڭىزنى كۈچەيتىدىغان ئىشلەتكۈچىگە قولايلىق كېڭەيتىلمىلەر",
        install: "ئورنىتىش",
        badge: "Chrome كېڭەيتىلمە",
      },
    [language]
  );

  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section id="extensions">
      <div className="container" dir={dir}>
        <Heading
          title={
            <span className="inline-flex items-center gap-3">
              <Chrome className="w-8 h-8 text-color-1" />
              <span className="chrome-title-glow">{copy.title}</span>
            </span>
          }
          text={copy.text}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {extensions.map((ext) => {
            const Icon = ext.icon;
            return (
              <a
                key={ext.id}
                href={ext.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col p-6 bg-n-7/50 border border-n-1/10 rounded-2xl hover:border-color-1/50 transition-all duration-300 hover:shadow-lg hover:shadow-color-1/5"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-color-1/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badge */}
                <div className="relative flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-n-6 border border-n-1/10 text-n-3">
                    <Chrome className="w-3 h-3" />
                    {copy.badge}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 mb-4 rounded-xl bg-gradient-to-br ${ext.gradient} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-semibold text-n-1 mb-2 group-hover:text-color-1 transition-colors">
                  {ext.name[language]}
                </h3>
                <p className="relative text-sm text-n-3 leading-relaxed mb-4 flex-grow">
                  {ext.description[language]}
                </p>

                {/* Install button */}
                <div className="relative flex items-center gap-2 text-sm font-medium text-color-1 group-hover:gap-3 transition-all">
                  <span>{copy.install}</span>
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default ChromeExtensions;
