"use client";

import { useMemo } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { LeftCurve, RightCurve } from "@/components/design/Collaboration";
import { useLanguage } from "@/lib/i18n/context";
import {
  brainwaveSymbol,
  check,
  collabApps,
  collabContent,
  collabText,
} from "@/lib/constants";

const Collaboration: React.FC = () => {
  const { language } = useLanguage();
  const dir = language === "uy" ? "rtl" : "ltr";
  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "AI پاراڭ دىتالى بىلەن باشقا دىتالنى ئۇلاش",
          button: "ئاۋازنى تېكىستقا",
          content: collabContent.uy,
          text: collabText.uy,
        },
        en: {
          title: "Connect AI chat with any platform",
          button: "Try it now",
          content: collabContent.en,
          text: collabText.en,
        },
      })[language] || {
        title: "AI پاراڭ دىتالى بىلەن باشقا دىتالنى ئۇلاش",
        button: "2ئاۋازنى تېكىستقا",
        content: collabContent.uy,
        text: collabText.uy,
      },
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
                  <h6>{item.title}</h6>
                </div>
                {item.text && (
                  <p className="body-2 mt-3 text-n-4">{item.text}</p>
                )}
              </li>
            ))}
          </ul>
          <Button>{copy.button}</Button>
        </div>
        <div className="mt-2 min-w-0 lg:ms-auto lg:w-full xl:max-w-[38rem]">
          <p className="body-2 mx-auto mb-10 max-w-[30rem] text-n-4 md:mb-14 lg:mb-20">
            {copy.text}
          </p>
          <div
            className="relative mx-auto flex aspect-square w-[min(100%,22rem)] border border-n-6 rounded-full scale-[0.82] sm:scale-90 md:scale-100"
          >
            <div className="m-auto flex aspect-square w-[68%] border border-n-6 rounded-full">
              <div className="m-auto aspect-square w-[27%] max-w-[6rem] p-[0.2rem] bg-conic-gradient rounded-full">
                <div className="flex items-center justify-center w-full h-full bg-n-8 rounded-full">
                  <Image
                    src={brainwaveSymbol}
                    width={48}
                    height={48}
                    alt="brainwave"
                  />
                </div>
              </div>
            </div>
            <ul>
              {collabApps.map((app, index) => (
                <li
                  key={app.id}
                  className="absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom"
                  style={{ transform: `rotate(${index * 45}deg)` }}
                >
                  <div
                    className="relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-n-7 border border-n-1/15 rounded-xl"
                    style={{ transform: `rotate(-${index * 45}deg)` }}
                  >
                    <Image
                      className="m-auto"
                      width={app.width}
                      height={app.height}
                      alt={app.title}
                      src={app.icon}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Collaboration;
