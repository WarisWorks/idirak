"use client";

import { useState } from "react";
import { BadgeCheck, Copyright, Layers, Quote, ShieldAlert } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";
import {
  CONTENT_LICENSE_LABEL,
  CONTENT_LICENSE_URL,
  CONTENT_USE_ANCHOR,
  PERMISSION_EMAIL,
} from "@/lib/content-license";
import { DEFAULT_HOMEPAGE_URL, SITE_NAME } from "@/lib/seo";

type Condition = { title: string; detail: string };

type Copy = {
  badge: string;
  title: string;
  intro: string;
  introStrong: string;
  introTail: string;
  scope: string;
  allowedTitle: string;
  conditions: Condition[];
  permissionTitle: string;
  permissionItems: string[];
  permissionAsk: string;
  exampleTitle: string;
  example: string;
  licenseNote: [string, string];
  thirdPartyTitle: string;
  thirdParty: string;
  governing: string;
};

/**
 * The English text is the operative version — see `governing`. The Uyghur is a
 * translation for readers, so the two blocks must be edited together whenever
 * the terms change.
 */
const copy: Record<Language, Copy> = {
  uy: {
    badge: "ئىجازەتنامە",
    title: "مەزمۇن ئىشلىتىش ۋە مەنبە كۆرسىتىش",
    intro: `${SITE_NAME} نىڭ نۇرغۇن تۈر ۋە بايلىقلىرىنى ھەقسىز ئىشلىتەلەيسىز. لېكىن `,
    introStrong:
      "ھەقسىز ئىشلىتىش بۇ مەزمۇنلارنىڭ ئاپتورلۇق ھوقۇقىدىن ئازاد ياكى ئاممىۋى مۈلۈك ئىكەنلىكىنى بىلدۈرمەيدۇ",
    introTail: ".",
    scope: `باشقىچە ئېنىقلانمىغان بولسا، ${SITE_NAME} نىڭ ئەسلى رەسىم، 3D مودېل، يازما مەزمۇن ۋە باشقا بايلىقلىرىنى شەخسىي، مائارىپ ۋە سودا مەقسىتىدە بولمىغان تۈرلەردە ئورتاقلىشالايسىز ياكى ئۆزگەرتىپ ئىشلىتەلەيسىز.`,
    allowedTitle: "تۆۋەندىكى شەرتلەرگە ئەمەل قىلسىڭىز ئىشلىتەلەيسىز",
    conditions: [
      {
        title: `${SITE_NAME} نىڭ نامىنى كۆرسىتىڭ`,
        detail: `ئەسلى ماتېرىيالنىڭ ئاپتورى سۈپىتىدە ${SITE_NAME} نى ئەسكەرتىڭ.`,
      },
      {
        title: "مەنبەگە ئۇلانما قوشۇڭ",
        detail:
          "www.idirak.com غا ياكى ماتېرىيال ئېلىنغان بەتكە ئۇلانما بېرىڭ.",
      },
      {
        title: "ئۆزگەرتكەنلىكىڭىزنى ئېيتىڭ",
        detail:
          "ئەسلى ماتېرىيالنى ئۆزگەرتكەن بولسىڭىز، بۇنى ئېنىق كۆرسىتىپ قويۇڭ.",
      },
      {
        title: "قوللاشقا ئېرىشكەن دەپ چۈشەندۈرمەڭ",
        detail: `${SITE_NAME} نىڭ تۈرىڭىزنى رەسمىي قوللايدىغانلىقى ياكى ھامىيلىق قىلىدىغانلىقىنى ھەرگىز مەلۇم قىلماڭ.`,
      },
      {
        title: "ماتېرىيالنىڭ ئۆز ئىجازەتنامىسىگە ئەمەل قىلىڭ",
        detail:
          "مەلۇم بىر بايلىق بىلەن بىللە كۆرسىتىلگەن ئىجازەتنامە بۇ بەتتىكى شەرتلەردىن ئۈستۈن تۇرىدۇ.",
      },
    ],
    permissionTitle: "ئالدىن يازما رۇخسەت تەلەپ قىلىنىدۇ",
    permissionItems: [
      "ھەرقانداق شەكىلدىكى سودا مەقسىتىدە ئىشلىتىش",
      "ماتېرىياللارنى ئايرىم ياكى ھەقلىق مەھسۇلات ئىچىدە قايتا سېتىش",
      "تولۇق ماتېرىيال توپلاملىرى ياكى ئارخىپلىرىنى قايتا تارقىتىش",
      `${SITE_NAME} ماركا بەلگىسىنى ئۆچۈرۈش ياكى ئۆزگەرتىش`,
    ],
    permissionAsk: "ئاۋۋال سوراڭ — خەت يېزىڭ:",
    exampleTitle: "مەنبە كۆرسىتىش ئۈلگىسى",
    example: `رەسىم / 3D مودېل: ${SITE_NAME} — `,
    licenseNote: [
      `${SITE_NAME} نىڭ ئەسلى مەزمۇنى، باشقىچە ئىجازەتنامە كۆرسىتىلمىگەن بولسا، `,
      " ئىجازەتنامىسى ئاستىدا تارقىتىلىدۇ.",
    ],
    thirdPartyTitle: "ئۈچىنچى تەرەپ ۋە AI ياردىمىدە ياسالغان ماتېرىياللار",
    thirdParty: `بەزى ماتېرىياللاردا ئۈچىنچى تەرەپكە تەۋە بۆلەكلەر ياكى سىرتقى سۇپا ھەم AI مۇلازىمەتلىرى ئارقىلىق ھاسىل قىلىنغان مەزمۇنلار بار. بۇ بۆلەكلەرنىڭ ئۆزىگە خاس ئايرىم شەرت ۋە ئىجازەتنامىسى بولۇشى مۇمكىن. ${SITE_NAME} پەقەت ئۆزىگە تەۋە ياكى ئىجازەت بېرىش ھوقۇقىغا ئىگە بولغان مەزمۇنلارغىلا رۇخسەت بېرەلەيدۇ.`,
    governing:
      "بۇ ئۇيغۇرچە تېكىست چۈشىنىشكە قولايلىق ئۈچۈن تەييارلانغان تەرجىمە. ئىككى نۇسخا ئوتتۇرىسىدا پەرق كۆرۈلگەندە ئىنگلىزچە نۇسخا ئاساس قىلىنىدۇ.",
  },
  en: {
    badge: "Licensing",
    title: "Content Use and Attribution",
    intro: `Many ${SITE_NAME} projects and resources are available free of charge. However, `,
    introStrong:
      "free access does not mean the content is copyright-free or in the public domain",
    introTail: ".",
    scope: `Unless otherwise stated, you may share or adapt original ${SITE_NAME} images, 3D models, written content, and other resources for personal, educational, and non-commercial projects.`,
    allowedTitle: "You may use it, provided that you",
    conditions: [
      {
        title: `Credit ${SITE_NAME}`,
        detail: `Name ${SITE_NAME} as the author of the original material.`,
      },
      {
        title: "Link back to the source",
        detail: "Point to www.idirak.com or to the page the resource came from.",
      },
      {
        title: "Say what you changed",
        detail: "Clearly indicate if you modified the original material.",
      },
      {
        title: "Do not imply endorsement",
        detail: `Never suggest that ${SITE_NAME} officially endorses or sponsors your project.`,
      },
      {
        title: "Follow the resource's own license",
        detail:
          "Any license shown with a specific resource takes precedence over this page.",
      },
    ],
    permissionTitle: "Requires prior written permission",
    permissionItems: [
      "Commercial use of any kind",
      "Resale of assets, on their own or inside a paid product",
      "Redistribution of complete asset collections or archives",
      `Removal or alteration of ${SITE_NAME} branding and watermarks`,
    ],
    permissionAsk: "Ask first — write to",
    exampleTitle: "Attribution example",
    example: `Image / 3D model by ${SITE_NAME} — `,
    licenseNote: [
      `Original ${SITE_NAME} content is released under `,
      " unless a different license is shown with the resource.",
    ],
    thirdPartyTitle: "Third-party and AI-assisted material",
    thirdParty: `Some materials include third-party assets or content produced with external platforms and AI services. Those parts may carry their own separate terms and licenses. ${SITE_NAME} can only grant permission for content it owns or has the right to license.`,
    governing:
      "The Uyghur text is a good-faith translation provided for convenience. Where the two versions differ, the English version governs.",
  },
};

const tabLabels: Record<Language, string> = {
  uy: "ئۇيغۇرچە",
  en: "English",
};

const CARD = "rounded-2xl border border-n-6 bg-n-7/50 p-6";
const CARD_TITLE = "h6 mb-5 flex items-center gap-3 text-n-1";

function Panel({ language }: { language: Language }) {
  const t = copy[language];
  const isUy = language === "uy";
  const dir = isUy ? "rtl" : "ltr";
  // ALKATIP-style Uyghur script needs the extra line-height; English keeps the
  // page's default stack so it does not inherit the loose leading.
  const script = isUy ? "font-uyghur leading-loose" : "";

  return (
    <div dir={dir} lang={isUy ? "ug" : "en"} className={script}>
      <p className="body-2 mb-4 max-w-3xl text-n-2">
        {t.intro}
        <strong className="text-n-1">{t.introStrong}</strong>
        {t.introTail}
      </p>
      <p className="body-2 mb-10 max-w-3xl text-n-3">{t.scope}</p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={CARD}>
          <h3 className={CARD_TITLE}>
            <BadgeCheck
              className="h-5 w-5 flex-shrink-0 text-color-1"
              aria-hidden="true"
            />
            {t.allowedTitle}
          </h3>
          <ul className="space-y-4">
            {t.conditions.map((condition) => (
              <li key={condition.title} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-color-1"
                />
                <span>
                  <span className="block font-semibold text-n-1">
                    {condition.title}
                  </span>
                  <span className="block text-sm text-n-4">
                    {condition.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={CARD}>
          <h3 className={CARD_TITLE}>
            <ShieldAlert
              className="h-5 w-5 flex-shrink-0 text-color-1"
              aria-hidden="true"
            />
            {t.permissionTitle}
          </h3>
          <ul className="space-y-3 text-n-2">
            {t.permissionItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-n-4"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-n-4">
            {t.permissionAsk}{" "}
            <a
              href={`mailto:${PERMISSION_EMAIL}`}
              className="text-color-1 hover:underline"
              dir="ltr"
            >
              {PERMISSION_EMAIL}
            </a>
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className={CARD}>
          <h3 className="h6 mb-4 flex items-center gap-3 text-n-1">
            <Quote
              className="h-5 w-5 flex-shrink-0 text-color-1"
              aria-hidden="true"
            />
            {t.exampleTitle}
          </h3>
          {/* Source Code Pro carries no Uyghur Arabic glyphs, so the Uyghur
              example keeps the panel's font-uyghur face instead. */}
          <p
            className={`rounded-xl border border-n-6 bg-n-8 p-4 text-sm text-n-2 ${
              isUy ? "leading-loose" : "font-code leading-relaxed"
            }`}
          >
            {t.example}
            <a
              href={DEFAULT_HOMEPAGE_URL}
              className="text-color-1 underline underline-offset-4"
              dir="ltr"
            >
              www.idirak.com
            </a>
            {isUy ? ". ئەسلىسىدىن ئۆزگەرتىلگەن." : ". Modified from the original."}
          </p>
          <p className="mt-4 text-sm text-n-4">
            {t.licenseNote[0]}
            <a
              href={CONTENT_LICENSE_URL}
              rel="license noopener noreferrer"
              target="_blank"
              className="text-color-1 hover:underline"
              dir="ltr"
            >
              {CONTENT_LICENSE_LABEL}
            </a>
            {t.licenseNote[1]}
          </p>
        </div>

        <div className={CARD}>
          <h3 className="h6 mb-4 flex items-center gap-3 text-n-1">
            <Layers
              className="h-5 w-5 flex-shrink-0 text-color-1"
              aria-hidden="true"
            />
            {t.thirdPartyTitle}
          </h3>
          <p className="text-n-3">{t.thirdParty}</p>
        </div>
      </div>

      <p className="mt-6 text-sm text-n-5">{t.governing}</p>
    </div>
  );
}

export default function ContentLicense({
  defaultTab,
}: {
  /** Forces the tab a page opens on. Omit to follow the site language toggle. */
  defaultTab?: Language;
}) {
  const { language } = useLanguage();
  const [picked, setPicked] = useState<Language | null>(null);
  const active = picked ?? defaultTab ?? language;

  return (
    <section id={CONTENT_USE_ANCHOR} className="mb-20 scroll-mt-28">
      <header className="mb-10">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-n-6 bg-n-7/50 px-4 py-2 text-sm text-n-3 backdrop-blur-sm">
          <Copyright className="h-4 w-4 text-color-1" aria-hidden="true" />
          {copy[active].badge}
        </span>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h3">
            <span className="block" lang="en" dir="ltr">
              {copy.en.title}
            </span>
            <span
              dir="rtl"
              lang="ug"
              className="mt-3 block text-left font-uyghur text-xl leading-loose text-n-3"
            >
              {copy.uy.title}
            </span>
          </h2>

          <div
            role="tablist"
            aria-label="Terms language"
            className="flex gap-1 rounded-xl border border-n-6 bg-n-7/50 p-1"
          >
            {(["uy", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                id={`content-use-tab-${lang}`}
                aria-selected={active === lang}
                aria-controls={`content-use-panel-${lang}`}
                onClick={() => setPicked(lang)}
                className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                  active === lang
                    ? "bg-color-1 font-semibold text-n-8"
                    : "text-n-3 hover:text-n-1"
                } ${lang === "uy" ? "font-uyghur" : ""}`}
              >
                {tabLabels[lang]}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Both panels stay in the DOM so search engines and AI crawlers index the
          Uyghur and English terms alike; only the inactive one is hidden. No
          display utility may be added to these wrappers or `hidden` loses. */}
      {(["uy", "en"] as const).map((lang) => (
        <div
          key={lang}
          role="tabpanel"
          id={`content-use-panel-${lang}`}
          aria-labelledby={`content-use-tab-${lang}`}
          hidden={active !== lang}
        >
          <Panel language={lang} />
        </div>
      ))}
    </section>
  );
}
