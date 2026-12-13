import Image from "next/image";
import { pagePathFor } from "@/lib/i18n/routes";
import Link from "@/components/ui/SiteLink";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getProjectShot } from "@/lib/project-health";
import { serializeJsonLd } from "@/lib/seo";
import { learningLaunchUrl, ogenPracticeLinks } from "@/lib/learning-links";
import {
  LEARN_HUB_PATHS,
  getLearnCopy,
  learnGroups,
  learnJsonLd,
  learnSteps,
  type LearnLanguage,
} from "@/lib/learn-hub";

/**
 * The learning hub, rendered once per language. The English page and the
 * Uyghur page are translations of each other, so everything a searcher can
 * read here — including the FAQ that feeds the structured data — comes from
 * `lib/learn-hub.ts`.
 */
export default function LearnHub({ language }: { language: LearnLanguage }) {
  const copy = getLearnCopy(language);
  const other: LearnLanguage = language === "uy" ? "en" : "uy";
  const htmlLang = (value: LearnLanguage) => (value === "uy" ? "ug" : "en");
  const direction = (value: LearnLanguage) => (value === "uy" ? "rtl" : "ltr");
  const homePath = language === "uy" ? "/ug" : "/en";
  const card =
    "rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition hover:border-color-1/40";

  return (
    <>
      {learnJsonLd(language).map((node, index) =>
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
                href={LEARN_HUB_PATHS[other]}
                hrefLang={htmlLang(other)}
                lang={htmlLang(other)}
                dir={direction(other)}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-n-1/10 px-4 py-2 text-sm font-semibold text-color-1 transition hover:border-color-1/40"
              >
                {copy.otherLanguage}
              </Link>
            </header>

            <section aria-labelledby="learn-steps" className="mt-16">
              <h2 id="learn-steps" className="h3 text-n-1">
                {copy.stepsHeading}
              </h2>
              <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {learnSteps.map(({ stage, project }, index) => {
                  const shot = getProjectShot(project.slug);
                  return (
                    <li key={stage.toolId} className="v2-product-card">
                      <div className="v2-product-preview aspect-[16/10]">
                        {shot ? (
                          <Image
                            src={shot}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover opacity-80"
                            // The first step is the largest paint on a phone.
                            loading={index === 0 ? "eager" : "lazy"}
                            fetchPriority={index === 0 ? "high" : "auto"}
                          />
                        ) : null}
                        <span className="v2-path-age absolute end-3 top-3">
                          {copy.ages(stage.minAge)}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="v2-path-stage">
                          {copy.step} {index + 1} · {stage.stage[language]}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-n-1">
                          <Link
                            href={pagePathFor(project.directoryPath, language)}
                            prefetch={false}
                            className="hover:text-color-1"
                          >
                            {project.name[language]}
                          </Link>
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-7 text-n-3">
                          {stage.text[language]}
                        </p>
                        <a
                          href={learningLaunchUrl(project.id, project.canonicalUrl, language)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-color-1 hover:underline"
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
              </ol>
            </section>

            <section aria-labelledby="learn-tools" className="mt-20">
              <h2 id="learn-tools" className="h3 text-n-1">
                {copy.toolsHeading}
              </h2>

              <div className="mt-8 space-y-12">
                {learnGroups.map((group) => (
                  <section
                    key={group.key}
                    aria-labelledby={`learn-${group.key}`}
                  >
                    <h3
                      id={`learn-${group.key}`}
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
                                href={learningLaunchUrl(tool.id, tool.canonicalUrl, language)}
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

              <nav aria-label={language === "uy" ? "ئۇيغۇرچە مەشىق" : "Uyghur practice"} className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
                {ogenPracticeLinks(language).map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-color-1 hover:underline">
                    {link.label}
                  </a>
                ))}
              </nav>

              <Link
                href="/tools/category/education"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
              >
                {copy.more.education}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </section>

            <section
              aria-labelledby="learn-tips"
              className="v2-path-family mt-20"
            >
              <h2 id="learn-tips" className="flex items-center gap-3 text-xl font-semibold text-n-1">
                <span className="v2-path-family-icon" aria-hidden="true">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                {copy.tipsHeading}
              </h2>
              <ul className="mt-5 max-w-3xl list-disc space-y-3 ps-5 text-sm leading-7 text-n-3">
                {copy.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="learn-faq" className="mt-20">
              <h2 id="learn-faq" className="h4 text-n-1">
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

            <nav
              aria-labelledby="learn-more"
              className="mt-20 rounded-2xl border border-n-1/10 bg-n-7/40 p-6 lg:p-8"
            >
              <h2 id="learn-more" className="h5 text-n-1">
                {copy.moreHeading}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                <li>
                  <Link href={`${homePath}#learn`} className="v2-filter-chip">
                    {copy.more.path}
                  </Link>
                </li>
                <li>
                  <Link href="/tools/category/education" className="v2-filter-chip">
                    {copy.more.education}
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
