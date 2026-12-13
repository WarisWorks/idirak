"use client";

import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { CheckCircle2 } from "lucide-react";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { benefits } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";
import ZoomTextTunnel from "@/components/ui/ZoomTextTunnel";

const TUNNEL_WORDS = ["ئىزدەش", "سوئال", "جاۋاب", "ئۇيغۇرچە", "ئىدراك"];

const copy = {
  uy: {
    eyebrow: "تاللانغان مەھسۇلاتلار",
    title: "ئۇيغۇرچە ئۈچۈن ياسالغان ئەقلىي قوراللار",
    description:
      "ئىزدەشتىن OCR غىچە، ئۆگىنىشتىن ئىجادىيەتكە قەدەر — Idirak نىڭ ئەڭ مۇھىم مەھسۇلاتلىرىنى بىۋاسىتە سىناپ بېقىڭ.",
    available: "ھازىر ئىشلىتىشكە بولىدۇ",
    launch: "مەھسۇلاتنى ئېچىش",
    featured: "تاللانغان",
    all: "بارلىق قوراللارنى كۆرۈش",
  },
  en: {
    eyebrow: "Featured products",
    title: "Intelligent tools made for Uyghur",
    description:
      "From search and OCR to learning and creativity, explore the essential products already available across Idirak.",
    available: "Available now",
    launch: "Launch product",
    featured: "Featured",
    all: "Explore all tools",
  },
};

export default function Benefits() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const items = benefits[language] || benefits.uy;

  return (
    <section
      id="features"
      className="relative overflow-hidden border-y border-n-1/10 bg-n-8 py-20 lg:py-28"
      dir={dir}
      aria-labelledby="featured-products-title"
    >
      <div aria-hidden="true" className="v2-aurora v2-aurora-one opacity-20" />
      <div className="container relative z-10">
        <header className="mx-auto max-w-3xl text-center">
          <span className="v2-eyebrow">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {content.eyebrow}
          </span>
          <h2
            id="featured-products-title"
            className="v2-section-title mx-auto mt-6"
          >
            {content.title}
          </h2>
          <p className="v2-section-copy mx-auto mt-5">{content.description}</p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((item, index) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`v2-product-card group ${index === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}
            >
              <div
                className={`v2-product-preview ${index === 0 ? "min-h-[17rem]" : "min-h-[13rem]"}`}
              >
                <Image
                  src={item.backgroundUrl}
                  alt=""
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, 50vw"
                  }
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-75"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-n-7 via-n-7/20 to-transparent"
                />
                {index === 0 && (
                  <div className="pointer-events-none absolute inset-x-6 top-16 bottom-24 flex items-center justify-center">
                    <ZoomTextTunnel
                      texts={TUNNEL_WORDS}
                      font={{
                        fontFamily: "var(--font-uyghur)",
                        fontWeight: 700,
                        fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
                        lineHeight: "1em",
                        letterSpacing: "0em",
                        textAlign: "center",
                      }}
                      color="rgb(var(--n-1) / 0.85)"
                      maxScale={14}
                      hold={1400}
                    />
                  </div>
                )}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="v2-new-badge">
                    <Sparkles aria-hidden="true" className="h-3 w-3" />
                    {content.featured}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-n-1/10 bg-n-8/75 px-2.5 py-1 text-[0.65rem] font-medium text-n-2 backdrop-blur-xl">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {content.available}
                  </span>
                </div>
                <div className="absolute bottom-5 start-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-n-1/10 bg-n-8/75 shadow-xl backdrop-blur-xl">
                  <Image
                    src={item.iconUrl}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="v2-kicker">IDIRAK / 0{Number(item.id) + 1}</p>
                    <h3 className="mt-3 text-xl font-semibold text-n-1 sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-n-1/10 bg-n-8 text-n-2 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-color-1/30 group-hover:text-color-1 rtl:group-hover:-translate-x-1">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-n-3">{item.text}</p>
                <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-color-1">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  {content.launch}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/tools" className="v2-secondary-button px-5 py-3">
            {content.all}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
