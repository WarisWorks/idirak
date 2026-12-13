import Link from "@/components/ui/SiteLink";
import { pagePathFor } from "@/lib/i18n/routes";
import { ArrowRight } from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContentLicense from "@/components/sections/ContentLicense";
import { serializeJsonLd } from "@/lib/seo";
import {
  UYGHUR_AI_HUB_PATHS,
  getHubCopy,
  hubArticles,
  hubCategory,
  hubGroups,
  hubJsonLd,
  type HubLanguage,
} from "@/lib/uyghur-ai-hub";

const LOW_RESOURCE_ARTICLE = "/articles/uyghur-nlp-low-resource";

/**
 * The Uyghur AI hub, rendered once per language. The English page and the
 * Uyghur page are translations of each other, so everything a searcher can
 * read here — including the FAQ that feeds the structured data — comes from
 * `lib/uyghur-ai-hub.ts`.
 */
export default function UyghurAiHub({ language }: { language: HubLanguage }) {
  const copy = getHubCopy(language);
  const other: HubLanguage = language === "uy" ? "en" : "uy";
  const htmlLang = (value: HubLanguage) => (value === "uy" ? "ug" : "en");
  const direction = (value: HubLanguage) => (value === "uy" ? "rtl" : "ltr");
  const homePath = language === "uy" ? "/ug" : "/en";
  const card =
    "rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition hover:border-color-1/40";

  return (
    <>
      {hubJsonLd(language).map((node, index) =>
        node ? (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(node) }}
          />
        ) : null,
      )}
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />

        <main>
          <article
            className="container py-14 lg:py-20"
            dir={direction(language)}
            lang={htmlLang(language)}
          >
            <nav aria-label="Breadcrumb" className="text-xs text-n-4">
              <Link href={homePath} className="hover:text-color-1">
                Idirak
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-n-2">{copy.breadcrumb}</span>
            </nav>

            <header className="mt-6 max-w-3xl">
              <h1 className="text-[2.5rem] font-semibold leading-tight text-n-1 lg:text-[3.5rem]">
                {copy.heading}
                <span className="mt-3 block text-lg font-normal leading-8 text-n-3 lg:text-2xl">
                  {copy.subheading}
                </span>
              </h1>
              <p className="mt-6 text-base leading-8 text-n-2 lg:text-lg">
                {copy.lead}
              </p>
              <Link
                href={UYGHUR_AI_HUB_PATHS[other]}
                hrefLang={htmlLang(other)}
                lang={htmlLang(other)}
                dir={direction(other)}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-n-1/10 px-4 py-2 text-sm font-semibold text-color-1 transition hover:border-color-1/40"
              >
                {copy.otherLanguage}
              </Link>
            </header>

            <section aria-labelledby="hub-tools" className="mt-16">
              <h2 id="hub-tools" className="h3 text-n-1">
                {copy.toolsHeading}
              </h2>

              <div className="mt-8 space-y-12">
                {hubGroups.map((group) => (
                  <section
                    key={group.key}
                    aria-labelledby={`hub-${group.key}`}
                  >
                    <h3
                      id={`hub-${group.key}`}
                      className="text-xl font-semibold text-n-1"
                    >
                      {group.title[language]}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-n-3">
                      {group.summary[language]}
                    </p>

                    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {group.tools.map((tool) => {
                        const Icon = tool.icon;
                        return (
                          <li key={tool.id} className={`flex flex-col ${card}`}>
                            <div className="flex items-start gap-4">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-n-6">
                                <Icon
                                  aria-hidden="true"
                                  className="h-5 w-5 text-color-1"
                                />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-semibold text-n-1">
                                  <Link
                                    href={pagePathFor(tool.directoryPath, language)}
                                    prefetch={false}
                                    className="hover:text-color-1"
                                  >
                                    {tool.name[language]}
                                  </Link>
                                  {tool.status === "beta" && (
                                    <span className="ms-2 rounded bg-color-1/15 px-2 py-0.5 align-middle text-[0.6875rem] font-semibold text-color-1">
                                      {copy.beta}
                                    </span>
                                  )}
                                </h4>
                                {/* Inline, so the name keeps its own direction
                                    but lines up with the card's text. */}
                                <p className="mt-1 text-xs text-n-4">
                                  <span
                                    lang={htmlLang(other)}
                                    dir={direction(other)}
                                  >
                                    {tool.name[other]}
                                  </span>
                                </p>
                              </div>
                            </div>
                            <p className="mt-4 flex-1 text-sm leading-6 text-n-3">
                              {tool.description[language]}
                            </p>
                            <div className="mt-4 flex gap-5 text-sm font-semibold">
                              <Link
                                href={pagePathFor(tool.directoryPath, language)}
                                prefetch={false}
                                className="text-color-1 hover:underline"
                              >
                                {copy.details}
                              </Link>
                              <a
                                href={tool.canonicalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-n-2 transition-colors hover:text-color-1"
                              >
                                {copy.open}
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-4 w-4 rtl:-scale-x-100"
                                />
                              </a>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>

              <Link
                href={hubCategory.path}
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
              >
                {copy.allInCategory}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </section>

            <section
              aria-labelledby="hub-why"
              className="mt-20 rounded-2xl border border-n-1/10 bg-n-7/40 p-6 lg:p-8"
            >
              <h2 id="hub-why" className="h4 text-n-1">
                {copy.whyHeading}
              </h2>
              {copy.why.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-3xl leading-8 text-n-3">
                  {paragraph}
                </p>
              ))}
              <Link
                href={LOW_RESOURCE_ARTICLE}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
              >
                {copy.whyLink}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </section>

            <section aria-labelledby="hub-articles" className="mt-20">
              <h2 id="hub-articles" className="h4 text-n-1">
                {copy.articlesHeading}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {hubArticles.map((article) => (
                  <li key={article.id}>
                    <Link
                      href={`/articles/${article.id}`}
                      className={`group block h-full ${card}`}
                    >
                      <span className="block font-semibold text-n-1 transition-colors group-hover:text-color-1">
                        {article.title[language]}
                      </span>
                      <span className="mt-1 block line-clamp-2 text-sm leading-6 text-n-4">
                        {article.description[language]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/articles"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
              >
                {copy.allArticles}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </section>

            <section aria-labelledby="hub-faq" className="mt-20">
              <h2 id="hub-faq" className="h4 text-n-1">
                {copy.faqHeading}
              </h2>
              <div className="mt-6 max-w-3xl space-y-3">
                {copy.faq.map((entry) => (
                  <details
                    key={entry.question}
                    className="rounded-2xl border border-n-1/10 bg-n-7/40 px-6 py-5"
                  >
                    <summary className="cursor-pointer rounded font-semibold text-n-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-color-1">
                      {entry.question}
                    </summary>
                    <p className="mt-4 text-sm leading-7 text-n-3">
                      {entry.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-20">
              <ContentLicense defaultTab={language} />
            </div>

            <nav
              aria-labelledby="hub-more"
              className="rounded-2xl border border-n-1/10 bg-n-7/40 p-6 lg:p-8"
            >
              <h2 id="hub-more" className="h5 text-n-1">
                {copy.moreHeading}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                <li>
                  <Link href="/what-is-idirak" className="v2-filter-chip">
                    {copy.more.about}
                  </Link>
                </li>
                <li>
                  <Link href="/tools" className="v2-filter-chip">
                    {copy.more.tools}
                  </Link>
                </li>
                <li>
                  <Link href={homePath} className="v2-filter-chip">
                    {copy.more.home}
                  </Link>
                </li>
              </ul>
            </nav>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}
