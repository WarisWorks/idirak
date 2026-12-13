"use client";

import { spokenArticle } from "@/lib/awaz";
import AwazReader from "@/components/ui/AwazReader";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import {
  ArrowLeft, ArrowRight, BookOpen, Brain, Calendar, Cloud, Code, Cpu, Database,
  Globe, Shield, Smartphone, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/lib/i18n/context";
import { UYGHUR_AI_HUB_PATHS } from "@/lib/i18n/routes";
import type { ArticleBlock } from "@/lib/articles/content";
import type { ArticleFaqEntry } from "@/lib/articles/faq";
import {
  glossarySlug,
  linkGlossaryText,
  type GlossaryTerm,
} from "@/lib/articles/glossary";
import type { PathNav } from "@/lib/articles/path";
import { absoluteUrl } from "@/lib/seo";
import ShareButton from "@/components/ui/ShareButton";
import ScriptSwitcher from "@/components/script/ScriptSwitcher";
import { inScript, scriptAttributes, type UyghurScript } from "@/lib/uyghur-script";
import { useUyghurScript } from "@/lib/use-uyghur-script";

interface RelatedTool {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
}

interface ArticleData {
  id: string;
  file?: string;
  title: { uy: string; en: string };
  /** Show the original English title under the Uyghur h1. */
  showEnglishTitle?: boolean;
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  image?: string;
  date: string;
  updatedAt?: string;
}

const iconMap: Record<string, LucideIcon> = {
  cloud: Cloud, brain: Brain, code: Code, book: BookOpen, cpu: Cpu,
  globe: Globe, smartphone: Smartphone, database: Database, shield: Shield, zap: Zap,
};

/*
  `richText` and `articleBody` are plain functions, not components, on purpose.
  The first mention of each glossary term is linked, which they track in a
  `seen` set that ArticleView creates fresh on every render. As components,
  React renders each of them on its own (twice in development), so the second
  pass found every term already seen and the client markup stopped matching
  the server's. Called from ArticleView, they share its one render.
*/
function richText(text: string, terms: GlossaryTerm[], seen: Set<string>, script: UyghurScript) {
  const parts = linkGlossaryText(text, terms, seen);
  return (
    <>
      {parts.map((part, index) =>
        part.kind === "text" ? (
          <span key={index}>{inScript(part.text, script)}</span>
        ) : (
          <Link
            key={index}
            href={part.page ?? `/articles/uyghur-ai-glossary#${part.id}`}
            title={part.hint}
            className="underline decoration-color-1/50 underline-offset-4 transition-colors hover:text-color-1"
          >
            {inScript(part.text, script)}
          </Link>
        ),
      )}
    </>
  );
}

function headingId(index: number) {
  return `section-${index}`;
}

function articleBody(
  blocks: ArticleBlock[],
  terms: GlossaryTerm[],
  seen: Set<string>,
  glossary: boolean,
  script: UyghurScript,
) {
  const { lang, dir } = scriptAttributes(script);
  return (
    <article lang={lang} dir={dir} className="mx-auto max-w-4xl space-y-6 text-n-2">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "heading") {
          const Heading = block.level === 1 ? "h2" : block.level === 2 ? "h2" : "h3";
          return (
            <Heading id={headingId(index)} key={key} className={`scroll-mt-28 ${Heading === "h2" ? "pt-8 text-2xl font-semibold tracking-tight text-n-1 sm:text-3xl" : "pt-5 text-xl font-semibold text-n-1"}`}>
              {richText(block.text, terms, seen, script)}
            </Heading>
          );
        }
        if (block.type === "link") {
          const className = "block break-words text-base leading-8 text-color-1 underline underline-offset-4 hover:text-n-1";
          return block.href.startsWith("/") ? (
            <Link key={key} href={block.href} className={className}>{block.text}</Link>
          ) : (
            <a key={key} href={block.href} target="_blank" rel="noopener noreferrer" className={className}>{block.text}</a>
          );
        }
        if (block.type === "code") {
          return (
            <div key={key} className="overflow-hidden rounded-2xl border border-n-1/10 bg-[#080b12] shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <pre dir="ltr" tabIndex={0} aria-label="كود" className="max-w-full overflow-x-auto overscroll-x-contain focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-color-1 p-4 text-left font-mono text-xs leading-6 text-sky-100 sm:p-5 sm:text-[0.82rem]"><code>{block.text}</code></pre>
            </div>
          );
        }
        if (block.type === "image") {
          return (
            <figure key={key} className="overflow-hidden rounded-3xl border border-n-1/10 bg-n-8">
              <Image
                src={block.src}
                alt={block.alt}
                width={1792}
                height={1008}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 56rem, 100vw"
              />
              <figcaption className="px-4 py-3 text-sm leading-6 text-n-4">
                {richText(block.alt, terms, seen, script)}
              </figcaption>
            </figure>
          );
        }
        if (block.type === "table") {
          return (
            // Focusable so a keyboard user can scroll a table wider than the
            // screen; named by its columns ("جەدۋەل" is "table").
            <div key={key} tabIndex={0} role="region" aria-label={`جەدۋەل: ${(block.rows[0] ?? []).join("، ")}`} className="max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-n-1/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1">
              <table className="w-full min-w-[32rem] border-collapse text-sm sm:min-w-[36rem]">
                {/* The first row is the header: a real <thead> lets screen
                    readers announce each cell's column. */}
                <thead>
                  <tr className="border-b border-n-1/10">
                    {(block.rows[0] ?? []).map((cell, cellIndex) => (
                      <th key={cellIndex} scope="col" className="bg-n-1/[0.06] px-4 py-3 text-start align-top font-semibold leading-6 text-n-1">
                        {glossary ? inScript(cell, script) : richText(cell, terms, seen, script)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>{block.rows.slice(1).map((row, bodyIndex) => {
                  const rowId = glossary ? glossarySlug(row[0] ?? "") : "";
                  // The Uyghur term links to its own page, where it has one.
                  const rowPage = rowId ? terms.find((term) => term.id === rowId)?.page : undefined;
                  return (
                  <tr key={bodyIndex} id={rowId || undefined} className={`border-b border-n-1/10 last:border-0 ${rowId ? "scroll-mt-28 target:bg-color-1/10" : ""}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-3 align-top leading-6 text-n-3">
                        {glossary && cellIndex === 1 && rowPage ? (
                          <Link href={rowPage} className="font-semibold text-n-1 underline decoration-color-1/50 underline-offset-4 hover:text-color-1">
                            {inScript(cell, script)}
                          </Link>
                        ) : glossary ? inScript(cell, script) : richText(cell, terms, seen, script)}
                      </td>
                    ))}
                  </tr>
                  );
                })}</tbody>
              </table>
            </div>
          );
        }
        if (block.type === "list-item") {
          return (
            <div key={key} className="flex gap-3 rounded-xl border border-n-1/[0.06] bg-n-1/[0.025] px-4 py-3 text-[1.0625rem] leading-8">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-color-1" />
              <p>{richText(block.text, terms, seen, script)}</p>
            </div>
          );
        }
        return <p key={key} className="text-lg leading-9 text-n-3">{richText(block.text, terms, seen, script)}</p>;
      })}
    </article>
  );
}

export default function ArticleView({
  article,
  related,
  blocks,
  faq = [],
  relatedTools = [],
  glossaryTerms = [],
  pathNav = null,
}: {
  article: ArticleData;
  related: ArticleData[];
  blocks: ArticleBlock[];
  faq?: ArticleFaqEntry[];
  relatedTools?: RelatedTool[];
  glossaryTerms?: GlossaryTerm[];
  pathNav?: PathNav | null;
}) {
  const { language, dir } = useLanguage();
  const script = useUyghurScript();
  // Article text is Uyghur; titles follow the reader's script when the page is Uyghur.
  const uyghurText = (text: string) => (language === "uy" ? inScript(text, script) : text);
  const titleScript = language === "uy" ? scriptAttributes(script) : {};
  const Icon = iconMap[article.icon] ?? Cloud;
  const seen = new Set<string>();
  const isGlossary = article.id === "uyghur-ai-glossary";
  const copy = {
    back: language === "uy" ? "ماقالىلەر" : "Articles",
    related: language === "uy" ? "مۇناسىۋەتلىك ماقالىلەر" : "Related articles",
    empty: language === "uy" ? "بۇ ماقالە تەييارلىنىۋاتىدۇ." : "This article is being prepared.",
    faq: language === "uy" ? "كۆپ سورىلىدىغان سوئاللار" : "Frequently asked questions",
    tools: language === "uy" ? "بۇ ماقالىگە مۇناسىۋەتلىك قوراللار" : "Tools related to this article",
    hub: language === "uy" ? "بارلىق ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرى" : "All Uyghur AI tools",
    here: language === "uy" ? "بۇ يەردە" : "You are here",
    step: language === "uy"
      ? `قەدەم ${pathNav ? pathNav.index + 1 : 0} / ${pathNav?.total ?? 0}`
      : `Step ${pathNav ? pathNav.index + 1 : 0} of ${pathNav?.total ?? 0}`,
    also: language === "uy" ? "بىللە ئوقۇڭ" : "Read with this",
    start: language === "uy" ? "ئۇيغۇرچە AI نى 1-قەدەمدىن باشلاڭ" : "Start the Uyghur AI path at step 1",
    contents: language === "uy" ? "مەزمۇن" : "Contents",
  };

  return (
    <div dir={dir}>
      {/* Only the backdrop is clipped: the share menu has to open past the header. */}
      <header className="relative border-b border-n-1/10 bg-n-8/80">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_20%_10%,rgba(92,124,250,.16),transparent_38%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,.10),transparent_35%)]" />
        <div className="container relative py-8 sm:py-14">
          <ScrollReveal>
            <nav className="mb-7 flex items-center gap-2 text-sm text-n-4">
              <Link
                href={language === "uy" ? "/ug" : "/en"}
                className="transition-colors hover:text-n-1"
              >
                Idirak
              </Link>
              <span>/</span>
              <Link href="/articles" className="transition-colors hover:text-n-1">{copy.back}</Link>
            </nav>
            <div className="grid gap-8 lg:grid-cols-[1fr_21rem] lg:items-end">
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-color-1 to-cyan-400 text-n-8"><Icon className="h-6 w-6" /></span>
                  <span className="rounded-full border border-color-1/25 bg-color-1/10 px-3 py-1 text-xs font-semibold text-color-1">{article.category[language]}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-n-4"><Calendar className="h-3.5 w-3.5" /><span dir="ltr">{article.date}</span></span>
                  {article.updatedAt && <span className="text-xs text-n-4">{language === "uy" ? "يېڭىلانغان" : "Updated"}: <time dateTime={article.updatedAt} dir="ltr">{article.updatedAt}</time></span>}
                </div>
                <h1 {...titleScript} className="max-w-4xl text-2xl font-semibold tracking-tight text-n-1 min-[380px]:text-3xl sm:text-5xl">{uyghurText(article.title[language])}</h1>
                {language === "uy" && article.showEnglishTitle ? (
                  <p className="mt-3 max-w-4xl text-base font-medium text-n-3 sm:text-xl">
                    <bdi lang="en" dir="ltr">({article.title.en})</bdi>
                  </p>
                ) : null}
                <p {...titleScript} className="mt-5 max-w-3xl text-base leading-8 text-n-3 sm:text-lg">{uyghurText(article.description[language])}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {/* Read the article in Arabic, Latin or Cyrillic script. */}
                  <ScriptSwitcher />
                  <AwazReader key={article.id} source={`article/${article.id}`} title={article.title.uy} text={spokenArticle(article.title.uy, blocks)} />
                  <ShareButton
                    url={absoluteUrl(`/articles/${article.id}`)}
                    title={article.title[language]}
                    summary={article.description[language]}
                    language={language}
                  />
                </div>
              </div>
              {article.image ? <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-n-1/10"><Image src={article.image} alt="" fill className="object-cover" sizes="21rem" /></div> : null}
            </div>
          </ScrollReveal>
        </div>
      </header>

      <section className="container py-10 sm:py-16" aria-label="Article content">
        {pathNav ? (
          <nav className="mx-auto mb-8 max-w-4xl rounded-2xl border border-n-1/10 bg-n-7/40 px-4 py-4 sm:px-5" aria-label={copy.here}>
            <p className="text-sm leading-7 text-n-3">
              <span className="font-semibold text-color-1">{copy.here}</span>
              {" · "}
              <span dir="ltr">{copy.step}</span>
              {" — "}
              {pathNav.label[language]}
            </p>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {Array.from({ length: pathNav.total }, (_, index) => (
                <span
                  key={index}
                  className={`h-1.5 flex-1 rounded-full ${index === pathNav.index ? "bg-color-1" : index < pathNav.index ? "bg-color-1/40" : "bg-n-1/10"}`}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
              {pathNav.prev ? (
                <Link href={`/articles/${pathNav.prev.id}`} className="inline-flex items-center gap-2 text-n-2 hover:text-color-1">
                  <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                  <span className="line-clamp-1">{pathNav.prev.title[language]}</span>
                </Link>
              ) : <span />}
              {pathNav.next ? (
                <Link href={`/articles/${pathNav.next.id}`} className="inline-flex items-center gap-2 text-n-1 hover:text-color-1">
                  <span className="line-clamp-1">{pathNav.next.title[language]}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              ) : <span />}
            </div>
            {pathNav.sibling ? (
              <Link href={`/articles/${pathNav.sibling.id}`} className="mt-3 inline-flex text-sm font-semibold text-color-1 hover:underline">
                {copy.also}: {pathNav.sibling.title[language]}
              </Link>
            ) : null}
          </nav>
        ) : (
          <p className="mx-auto mb-8 max-w-4xl text-sm leading-7 text-n-4">
            <Link href="/articles#learning-path" className="font-semibold text-color-1 hover:underline">
              {copy.start}
            </Link>
          </p>
        )}
        {(() => {
          const contents = blocks.flatMap((block, index) =>
            block.type === "heading"
              ? [{ id: headingId(index), text: block.text, depth: (block.level ?? 2) >= 3 ? 1 : 0 }]
              : [],
          );
          if (contents.length < 2) return null;
          return (
            <nav className="mx-auto mb-8 max-w-4xl rounded-2xl border border-n-1/10 bg-n-7/40 px-4 py-4 sm:px-5" aria-label={copy.contents}>
              <p className="text-sm font-semibold text-n-1">{copy.contents}</p>
              <ol className="mt-3 max-h-64 space-y-1.5 overflow-y-auto">
                {contents.map((item) => (
                  <li key={item.id} className={item.depth ? "ps-4" : undefined}>
                    <a href={`#${item.id}`} className="text-sm leading-6 text-n-3 hover:text-color-1">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          );
        })()}
        {blocks.length ? articleBody(blocks, glossaryTerms, seen, isGlossary, script) : <p className="text-center text-n-3">{copy.empty}</p>}
      </section>

      {faq.length > 0 && (
        <section className="container pb-12 sm:pb-16" aria-label="Frequently asked questions">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight text-n-1 sm:text-3xl">{copy.faq}</h2>
            <dl className="mt-6 space-y-4">
              {faq.map((entry) => (
                <div key={entry.question} className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4">
                  <dt className="text-lg font-semibold text-n-1">{richText(entry.question, glossaryTerms, seen, script)}</dt>
                  <dd className="mt-2 text-base leading-8 text-n-3">{richText(entry.answer, glossaryTerms, seen, script)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {relatedTools.length > 0 && (
        <section className="container pb-12 sm:pb-16" aria-label="Related tools">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight text-n-1 sm:text-3xl">{copy.tools}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={`/tools/${tool.id}`}
                  className="group flex gap-4 rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition hover:-translate-y-1 hover:border-color-1/40"
                >
                  <Wrench className="mt-1 h-5 w-5 shrink-0 text-color-1" />
                  <span className="min-w-0">
                    <span className="block font-semibold text-n-1 transition-colors group-hover:text-color-1">
                      {tool.name[language]}
                    </span>
                    <span className="mt-1 block line-clamp-2 text-sm leading-6 text-n-4">
                      {tool.description[language]}
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 self-start text-n-4 rtl:rotate-180" />
                </Link>
              ))}
            </div>
            {article.category.en === "AI" && (
              <Link
                href={UYGHUR_AI_HUB_PATHS[language]}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
              >
                {copy.hub}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            )}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <aside className="border-t border-n-1/10 bg-n-8/60">
          <div className="container py-12">
            <h2 className="mb-6 text-xl font-semibold text-n-1">{copy.related}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const RelatedIcon = iconMap[item.icon] ?? Cloud;
                return <Link key={item.id} href={`/articles/${item.id}`} className="group rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition hover:-translate-y-1 hover:border-color-1/40">
                  <RelatedIcon className="h-5 w-5 text-color-1" />
                  <h3 className="mt-4 line-clamp-2 font-semibold text-n-1 group-hover:text-color-1">{item.title[language]}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-n-4">{item.description[language]}</p>
                </Link>;
              })}
            </div>
            <Link href="/articles" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-color-1"><ArrowLeft className="h-4 w-4" />{copy.back}</Link>
          </div>
        </aside>
      )}
    </div>
  );
}
