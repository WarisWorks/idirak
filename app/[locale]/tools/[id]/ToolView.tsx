"use client";

import AwazReader from "@/components/ui/AwazReader";
import { learningLaunchUrl, ogenPracticeLinks } from "@/lib/learning-links";

import { projectHeading } from "@/lib/tools/headings";
import Link from "@/components/ui/SiteLink";
import Image from "next/image";
import { ArrowRight, ExternalLink, ArrowLeft } from "lucide-react";
import { Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { ToolGuide } from "@/lib/tools/content";
import { CATEGORY_BASE_PATH, TOOLS_INDEX_PATH } from "@/lib/categories";
import { absoluteUrl, faqPageJsonLd, serializeJsonLd } from "@/lib/seo";
import ShareButton from "@/components/ui/ShareButton";
import { pagePathFor } from "@/lib/i18n/routes";

type SerializableTool = {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  category: { key: string; label: { uy: string; en: string } };
  isNew?: boolean;
};

type RelatedArticle = {
  id: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
};

const categoryGradients: Record<string, string> = {
  faith: "from-yellow-400 to-amber-500",
  graphics: "from-pink-400 to-rose-500",
  recipe: "from-orange-400 to-amber-500",
  utility: "from-blue-400 to-cyan-500",
  education: "from-green-400 to-emerald-500",
  games: "from-purple-400 to-violet-500",
  tools: "from-color-1 to-color-5",
  ai: "from-color-1 to-color-3",
  service: "from-color-4 to-color-6",
  culture: "from-rose-400 to-pink-500",
  research: "from-blue-400 to-indigo-500",
  technology: "from-cyan-400 to-blue-500",
  finance: "from-green-400 to-teal-500",
  crypto: "from-yellow-400 to-orange-500",
  software: "from-indigo-400 to-purple-500",
  language: "from-teal-400 to-cyan-500",
  intelligence: "from-color-1 to-color-2",
  health: "from-red-400 to-rose-500",
  productivity: "from-violet-400 to-indigo-500",
  lifestyle: "from-orange-400 to-rose-500",
  design: "from-color-5 to-color-6",
  hero: "from-amber-400 to-yellow-500",
};

export default function ToolView({
  tool,
  related,
  guide = null,
  relatedArticles = [],
  shot,
  searchNames = [],
  terms = [],
}: {
  tool: SerializableTool;
  related: SerializableTool[];
  guide?: ToolGuide | null;
  relatedArticles?: RelatedArticle[];
  shot?: string;
  /** Names and phrases people search for this tool by (lib/tools/search-names.ts). */
  searchNames?: string[];
  /** Glossary terms this tool puts to work (lib/glossary-tools.ts). */
  terms?: { href: string; uy: string; en: string }[];
}) {
  const { language, dir } = useLanguage();
  const gradient = categoryGradients[tool.category.key] ?? "from-color-1 to-color-5";
  const initial = (tool.name.en[0] ?? "T").toUpperCase();
  const categoryHref = `${CATEGORY_BASE_PATH}/${tool.category.key}`;

  const copy = {
    back: language === "uy" ? "ھەممە قوراللار" : "All Tools",
    category: language === "uy" ? "تۈركۈم" : "Category",
    visit: language === "uy" ? "قورالنى ئاچ" : "Open Tool",
    related: language === "uy" ? "مۇناسىۋەتلىك قوراللار" : "Related Tools",
    urlLabel: language === "uy" ? "ئادرېس" : "URL",
    newBadge: language === "uy" ? "يېڭى" : "New",
    what: language === "uy" ? "بۇ قورال نېمە؟" : "What is this tool?",
    why: language === "uy" ? "نېمە ئۈچۈن ئىشلىتىلىدۇ؟" : "What is it used for?",
    how: language === "uy" ? "قانداق ئىشلىتىلىدۇ؟" : "How is it used?",
    who: language === "uy" ? "كىمگە ماس كېلىدۇ؟" : "Who is it for?",
    faq: language === "uy" ? "كۆپ سورىلىدىغان سوئاللار" : "Frequently asked questions",
    articles: language === "uy" ? "مۇناسىۋەتلىك ماقالىلەر" : "Related articles",
    searchNames: language === "uy" ? "باشقا ئاتىلىشى ۋە ئىزدەش سۆزلىرى" : "Also known as",
    terms: language === "uy" ? "مۇناسىۋەتلىك ئاتالغۇلار" : "Terms behind this tool",
  };

  const guideContent = language === "en" && guide?.en ? guide.en : guide;
  const guideLanguage = language === "en" && guide?.en ? "en" : "ug";
  const guideDirection = guideLanguage === "en" ? "ltr" : "rtl";
  const pageUrl = absoluteUrl(pagePathFor(`/tools/${tool.id}`, language));
  const faqLd = faqPageJsonLd(pageUrl, guideContent?.faq ?? [], guideLanguage);
  const guideSections = guideContent
    ? [
        { title: copy.what, body: guideContent.what },
        { title: copy.why, body: guideContent.why },
        { title: copy.how, body: guideContent.how },
        { title: copy.who, body: guideContent.who },
      ]
    : [];

  return (
    <Section customPaddings="py-12 lg:py-20">
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqLd) }} />}
      <div className="container" dir={dir}>
        {/* Breadcrumb */}
        <ScrollReveal>
          <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-n-4">
            <Link
              href={language === "uy" ? "/ug" : "/en"}
              className="hover:text-n-1 transition-colors"
            >
              Idirak
            </Link>
            <span className="opacity-40">/</span>
            <Link
              href={TOOLS_INDEX_PATH}
              className="hover:text-n-1 transition-colors"
            >
              {copy.back}
            </Link>
            <span className="opacity-40">/</span>
            <Link href={categoryHref} className="hover:text-n-1 transition-colors">
              {tool.category.label[language]}
            </Link>
            <span className="opacity-40">/</span>
            <span aria-current="page" className="text-n-2 truncate max-w-[200px]">
              {tool.name[language]}
            </span>
          </nav>
        </ScrollReveal>

        {/* Hero card */}
        <ScrollReveal delay={60}>
          <div className="rounded-3xl border border-n-1/10 bg-n-7/40 p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row gap-10 lg:items-start">
              {/* Left */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-5">
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} text-n-8 text-3xl font-black select-none`}
                  >
                    {initial}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-n-1/10 bg-n-6 px-3 py-1 text-xs text-n-3">
                        {tool.category.label[language]}
                      </span>
                      {tool.isNew && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-color-1/30 bg-color-1/10 px-3 py-1 text-xs font-semibold text-color-1">
                          <Sparkles className="h-3 w-3" />
                          {copy.newBadge}
                        </span>
                      )}
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-n-1 leading-tight">
                      {projectHeading(tool)[language]}
                    </h1>
                  </div>
                </div>

                <p className="mt-7 text-lg text-n-3 leading-relaxed max-w-2xl">
                  {tool.description[language]}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={learningLaunchUrl(tool.id, tool.url, language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-color-1 px-7 py-3.5 text-sm font-semibold text-n-8 transition-opacity hover:opacity-90"
                  >
                    {copy.visit}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    href={TOOLS_INDEX_PATH}
                    className="inline-flex items-center gap-2 rounded-xl border border-n-1/10 px-7 py-3.5 text-sm font-semibold text-n-1 transition-colors hover:border-n-1/30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {copy.back}
                  </Link>
                  <AwazReader key={tool.id} source={`tool/${tool.id}`} title={tool.name.uy} text={tool.description.uy} />
                  <ShareButton
                    url={pageUrl}
                    title={tool.name[language]}
                    summary={tool.description[language]}
                    language={language}
                  />
                </div>
              </div>

              {/* Right: info card */}
              <div className="w-full lg:w-80 shrink-0 space-y-4">
                {shot && (
                  <Image
                    src={shot}
                    alt={language === "uy" ? `${tool.name.uy} تور بېتىنىڭ كۆرۈنۈشى` : `${tool.name.en} website preview`}
                    width={640}
                    height={400}
                    sizes="(min-width: 1024px) 320px, 90vw"
                    className="aspect-[16/10] w-full rounded-2xl border border-n-1/10 object-cover"
                  />
                )}
                <div className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5">
                  <p className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-widest text-n-4">
                    {copy.urlLabel}
                  </p>
                  <a
                    href={learningLaunchUrl(tool.id, tool.url, language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm text-color-1 hover:underline"
                  >
                    {learningLaunchUrl(tool.id, tool.url, language)}
                  </a>
                </div>

                {tool.id === 100 && (
                  <a href="https://lughet.idirak.com/browse" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5 text-sm text-color-1 hover:underline">
                    {language === "uy" ? "لۇغەتنى كۆرۈش" : "Browse the dictionary"}
                  </a>
                )}

                {tool.id === 31 && (
                  <nav aria-label={language === "uy" ? "ئۇيغۇرچە مەشىق" : "Uyghur practice"} className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5 flex flex-col gap-3">
                    {ogenPracticeLinks(language).map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-color-1 hover:underline">
                        {link.label}
                      </a>
                    ))}
                  </nav>
                )}

                <div className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5">
                  <p className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-widest text-n-4">
                    {copy.category}
                  </p>
                  <span
                    className={`inline-block rounded-lg bg-gradient-to-r ${gradient} px-3 py-1 text-sm font-semibold text-n-8`}
                  >
                    {tool.category.label[language]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Guide — sits below the hero so the tool itself stays the first action */}
        {guideSections.length > 0 && (
          <ScrollReveal delay={100}>
            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {guideSections.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl border border-n-1/10 bg-n-7/40 p-6"
                >
                  <h2 className="text-lg font-bold text-n-1">{section.title}</h2>
                  <p lang={guideLanguage} dir={guideDirection} className="mt-3 leading-8 text-n-3">{section.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        {guideContent?.steps?.length ? (
          <ScrollReveal delay={105}>
            <section className="mt-8 rounded-2xl border border-color-1/20 bg-color-1/5 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-n-1">{language === "uy" ? "باشلاش قەدەملىرى" : "Getting started"}</h2>
              <ol lang={guideLanguage} dir={guideDirection} className="mt-5 list-decimal space-y-3 ps-6 leading-8 text-n-3">
                {guideContent.steps.map((step) => <li key={step} className="ps-2">{step}</li>)}
              </ol>
              {guideContent.example && (
                <div className="mt-6 border-t border-n-1/10 pt-5">
                  <h3 className="font-semibold text-n-1">{language === "uy" ? "سىناپ بېقىڭ" : "Try this"}</h3>
                  <p lang={guideLanguage} dir={guideDirection} className="mt-2 leading-8 text-n-3">{guideContent.example}</p>
                </div>
              )}
            </section>
          </ScrollReveal>
        ) : null}

        {/* FAQ content and schema share the same selected translation. */}
        {guideContent?.faq?.length ? (
          <ScrollReveal delay={110}>
            <div className="mt-14">
              <h2 className="mb-6 text-xl font-bold text-n-1">{copy.faq}</h2>
              <dl lang={guideLanguage} dir={guideDirection} className="space-y-4">
                {guideContent.faq.map((entry) => (
                  <div
                    key={entry.question}
                    className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4"
                  >
                    <dt className="font-semibold text-n-1">{entry.question}</dt>
                    <dd className="mt-2 leading-8 text-n-3">{entry.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </ScrollReveal>
        ) : null}

        {/* The names people search by, in every script, as visible text:
            search engines match only what a reader can see. */}
        {searchNames.length > 1 && (
          <ScrollReveal delay={112}>
            <div className="mt-14">
              <h2 className="mb-4 text-xl font-bold text-n-1">{copy.searchNames}</h2>
              <ul className="flex flex-wrap gap-2">
                {searchNames.map((name) => (
                  <li
                    key={name}
                    dir="auto"
                    className="rounded-full border border-n-1/10 bg-n-7/40 px-3 py-1.5 text-sm text-n-3"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        )}

        {terms.length > 0 && (
          <ScrollReveal delay={113}>
            <div className="mt-14">
              <h2 className="mb-4 text-xl font-bold text-n-1">{copy.terms}</h2>
              <ul className="flex flex-wrap gap-3">
                {terms.map((term) => (
                  <li key={term.href}>
                    <Link
                      href={term.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-n-1/10 bg-n-7/40 px-4 py-2 text-sm transition-colors hover:border-color-1"
                    >
                      <span lang="ug" dir="rtl" className="font-uyghur font-semibold text-n-1">{term.uy}</span>
                      <span lang="en" dir="ltr" className="text-n-4">{term.en}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        )}

        {/* Related articles — the anchor is the article's own title, so the link
            text says what the reader will get. */}
        {relatedArticles.length > 0 && (
          <ScrollReveal delay={115}>
            <div className="mt-14">
              <h2 className="mb-6 text-xl font-bold text-n-1">{copy.articles}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/articles/${article.id}`}
                    className="group block rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1"
                  >
                    <span className="text-xs text-n-4">
                      {article.category[language]}
                    </span>
                    <p className="mt-3 font-semibold leading-7 text-n-1 transition-colors group-hover:text-color-1">
                      {article.title[language]}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm text-n-4">
                      {article.description[language]}
                    </p>
                    <ArrowRight className="mt-4 h-4 w-4 text-color-1 rtl:rotate-180" />
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Related tools */}
        {related.length > 0 && (
          <ScrollReveal delay={120}>
            <div className="mt-14">
              <h2 className="mb-6 text-xl font-bold text-n-1">
                {copy.related}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((rel) => {
                  const relGradient =
                    categoryGradients[rel.category.key] ?? "from-color-1 to-color-5";
                  const relInitial = (rel.name.en[0] ?? "T").toUpperCase();
                  return (
                    <Link
                      key={rel.id}
                      href={pagePathFor(`/tools/${rel.id}`, language)}
                      className="group block rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${relGradient} text-n-8 text-sm font-bold`}
                        >
                          {relInitial}
                        </div>
                        <span className="text-xs text-n-4">
                          {rel.category.label[language]}
                        </span>
                      </div>
                      <p className="font-semibold text-n-1 transition-colors group-hover:text-color-1">
                        {rel.name[language]}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm text-n-4">
                        {rel.description[language]}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </Section>
  );
}
