"use client";

import { useMemo } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import PricingList from "./PricingList";
import Section from "@/components/ui/Section";
import { LeftLine, RightLine } from "@/components/design/Pricing";
import { useLanguage } from "@/lib/i18n/context";
import { smallSphere, stars } from "@/lib/constants";

const Pricing: React.FC = () => {
  const { language } = useLanguage();
  const copy = useMemo(
    () =>
      ({
        uy: {
          tag: "قوراللىرىڭىز بىلەن بىللە ئىشلىتىڭ",
          title: "خاتىرە، تەگسىز ۋە تەگلىكلەرگە ئۇلىنىدۇ",
          link: "بارلىق بىرلەشتۈرۈشلەرنى كۆرۈڭ",
        },
        en: {
          tag: "Works with your tools",
          title: "Connect to Memory, Borderless, Wallpapers and more",
          link: "See all integrations",
        },
      })[language] || {
        tag: "قوراللىرىڭىز بىلەن بىللە ئىشلىتىڭ",
        title: "خاتىرە، تەگسىز ۋە تەگلىكلەرگە ئۇلىنىدۇ",
        link: "بارلىق بىرلەشتۈرۈشلەرنى كۆرۈڭ",
      },
    [language]
  );

  return (
    <Section className="overflow-hidden" id="integrations">
      <div className="container relative z-2">
        <div className="hidden relative justify-center mb-[6.5rem] lg:flex">
          <Image
            src={smallSphere}
            className="relative z-1 floating-sphere"
            width={350}
            height={350}
            alt="Sphere"
          />
          <div className="absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <Image
              src={stars}
              className="w-full"
              width={950}
              height={400}
              alt="Stars"
            />
          </div>
        </div>
        <Heading tag={copy.tag} title={copy.title} />
        <div className="relative">
          <PricingList />
          <LeftLine />
          <RightLine />
        </div>
        <div className="flex justify-center mt-10">
          <a
            className="text-xs font-code font-bold tracking-wider border-b"
            href="#integrations"
          >
            {copy.link}
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Pricing;
