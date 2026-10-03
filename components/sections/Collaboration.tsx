"use client";

import { useMemo } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import RadialOrbitalTimeline, {
  type OrbitalItem,
  type OrbitalStatus,
} from "@/components/ui/RadialOrbitalTimeline";
import { LeftCurve, RightCurve } from "@/components/design/Collaboration";
import { useLanguage } from "@/lib/i18n/context";
import { projectRegistry } from "@/lib/project-registry";
import {
  brainwaveSymbol,
  check,
  collabContent,
  collabText,
  tools,
} from "@/lib/constants";

// write (Simple Notes), aiocr (AI OCR), tts (Text to Speech), yardem (agent builder), chat (AI Chat)
const ORBIT_TOOL_IDS = [61, 68, 52, 71, 28];
const orbitTools = ORBIT_TOOL_IDS.map((id) => tools.find((tool) => tool.id === id)).filter(
  (tool): tool is (typeof tools)[number] => Boolean(tool)
);

function getOrbitStatus(toolId: number): OrbitalStatus {
  const status = projectRegistry.find((project) => project.id === toolId)?.status;

  return status === "beta" ? "beta" : status === "active" ? "active" : "paused";
}

const Collaboration: React.FC = () => {
  const { language } = useLanguage();
  const dir = language === "uy" ? "rtl" : "ltr";
  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "بىر مۇھەررىك. بەشلا ئىدراك قورالى.",
          button: "بارلىق قوراللارنى كۆرۈش",
          content: collabContent.uy,
          text: collabText.uy,
          hint: "قورال بەلگىسىنى بېسىپ چۈشەندۈرۈشىنى كۆرۈڭ",
          related: "باغلانغان قوراللار",
          cta: "قورالنى ئېچىش",
          close: "تاقاش",
          status: { active: "ئاكتىپ", beta: "سىناق", paused: "توختىتىلغان" },
        },
        en: {
          title: "One engine. Every idirak tool.",
          button: "Browse all tools",
          content: collabContent.en,
          text: collabText.en,
          hint: "Tap a tool to read what it does",
          related: "Connected tools",
          cta: "Open tool",
          close: "Close",
          status: { active: "Active", beta: "Beta", paused: "Paused" },
        },
      })[language] || {
        title: "بىر مۇھەررىك. بەشلا ئىدراك قورالى.",
        button: "بارلىق قوراللارنى كۆرۈش",
        content: collabContent.uy,
        text: collabText.uy,
        hint: "قورال بەلگىسىنى بېسىپ چۈشەندۈرۈشىنى كۆرۈڭ",
        related: "باغلانغان قوراللار",
        cta: "قورالنى ئېچىش",
        close: "تاقاش",
        status: { active: "ئاكتىپ", beta: "سىناق", paused: "توختىتىلغان" },
      },
    [language]
  );

  const orbitItems = useMemo<OrbitalItem[]>(
    () =>
      orbitTools.map((tool, index) => {
        const previous = orbitTools[(index - 1 + orbitTools.length) % orbitTools.length];
        const next = orbitTools[(index + 1) % orbitTools.length];

        return {
          id: tool.id,
          title: tool.name[language] || tool.name.uy,
          category: tool.category.label[language] || tool.category.label.uy,
          content: tool.description[language] || tool.description.uy,
          icon: tool.icon,
          url: tool.url,
          status: getOrbitStatus(tool.id),
          relatedIds: [previous.id, next.id].filter((id) => id !== tool.id),
        };
      }),
    [language]
  );

  return (
    <Section className="overflow-hidden" crosses>
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16" style={{ direction: dir }}>
        <div className="w-full max-w-[25rem]">
          <h2 className="h3 mb-4 md:mb-8">
            <span className="collab-title-beam">{copy.title}</span>
          </h2>
          <ul className="mb-10 w-full max-w-[22rem] md:mb-14">
            {copy.content.map((item) => (
              <li className="mb-3 py-3" key={item.id}>
                <div className="flex items-start gap-4">
                  <Image
                    src={check}
                    className="body-2 mt-0.5 shrink-0"
                    width={24}
                    height={24}
                    alt="check"
                  />
                  <h3>{item.title}</h3>
                </div>
                {item.text && (
                  <p className="body-2 mt-3 text-n-4">{item.text}</p>
                )}
              </li>
            ))}
          </ul>
          <Button href="#products">{copy.button}</Button>
        </div>
        <div className="mt-2 min-w-0 lg:ms-auto lg:w-full xl:max-w-[38rem]">
          <p className="body-2 mx-auto mb-10 max-w-[30rem] text-n-4 md:mb-14 lg:mb-20">
            {copy.text}
          </p>
          <div className="relative mx-auto w-[min(100%,26rem)]">
            <RadialOrbitalTimeline
              items={orbitItems}
              relatedLabel={copy.related}
              ctaLabel={copy.cta}
              closeLabel={copy.close}
              statusLabels={copy.status}
              hub={
                <div className="aspect-square w-[4.5rem] rounded-full bg-conic-gradient p-[0.2rem]">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-n-8">
                    <Image
                      src={brainwaveSymbol}
                      width={48}
                      height={48}
                      alt="Idirak"
                    />
                  </div>
                </div>
              }
            />

            <p className="mt-6 text-center text-xs text-n-4">{copy.hint}</p>

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Collaboration;
