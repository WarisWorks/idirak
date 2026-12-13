import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "@/components/ui/SiteLink";
import projects from "@/lib/projects-hub-data.json";
import { NPM_PACKAGES_ANCHOR } from "@/lib/open-source-packages";
import { breadcrumbJsonLd, localizedHomeUrl, absoluteUrl, languagePairAlternates, serializeJsonLd } from "@/lib/seo";

const categories = [
  { key: "learning", uy: "ئۆگىنىش", en: "Learning" },
  { key: "dictionary", uy: "لۇغەت", en: "Dictionary" },
  { key: "tales", uy: "چۆچەكلەر", en: "Tales" },
  { key: "ai", uy: "سۈنئىي ئىدراك", en: "AI tools" },
  { key: "games", uy: "ئويۇنلار", en: "Games" },
  { key: "books", uy: "كىتابلار", en: "Books" },
  { key: "culture", uy: "مەدەنىيەت", en: "Culture" },
  { key: "other", uy: "قورال", en: "Other tools" },
] as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "en" ? "Idirak projects" : "بارلىق تۈرلەرنى كۆرۈش";
  return { title, alternates: languagePairAlternates("/projects", locale), description: "Explore the Idirak network of language, learning, AI, games, books, culture and everyday tools." };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const isEnglish = locale === "en";
  const ordered = categories.flatMap((category) => projects.filter((project) => project.category === category.key));
  const jsonLd = {
    "@context": "https://schema.org", "@type": "ItemList",
    name: isEnglish ? "Idirak projects" : "بارلىق تۈرلەرنى كۆرۈش",
    url: absoluteUrl(isEnglish ? "/en/projects" : "/projects"),
    numberOfItems: ordered.length,
    itemListElement: ordered.map((project, index) => ({
      "@type": "ListItem", position: index + 1,
      item: { "@type": "WebSite", url: project.url, name: isEnglish ? project.name.en : project.name.uy },
    })),
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", item: localizedHomeUrl(isEnglish ? "en" : "ug") },
    { name: "Idirak Projects", item: jsonLd.url },
  ]);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
    <Header />
    <main className="container pb-24 pt-32 sm:pt-36">
      <h1 className="mb-4 text-3xl font-bold text-n-1 sm:text-5xl">{isEnglish ? "Idirak projects" : "بارلىق تۈرلەرنى كۆرۈش"}</h1>
      <p className="text-n-3" lang="en" dir="ltr">{projects.length} sites in the Idirak network</p>
      <p className="mb-10 mt-3">
        <Link href={`/developers#${NPM_PACKAGES_ANCHOR}`} className={`font-semibold text-color-1 underline underline-offset-4 ${isEnglish ? "" : "font-uyghur"}`}>
          {isEnglish ? "Open-source npm packages" : "ئوچۇق مەنبەلىك npm بوغچىلىرى"}
        </Link>
      </p>
      {categories.map((category) => {
        const entries = projects.filter((project) => project.category === category.key);
        if (!entries.length) return null;
        return <section key={category.key} className="mb-14" aria-labelledby={`category-${category.key}`}>
          <h2 id={`category-${category.key}`} className="mb-5 text-2xl font-semibold text-n-1" lang={isEnglish ? "en" : "ug"}>{isEnglish ? category.en : category.uy}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((project) => {
              const hasUyghur = Boolean(project.description.uy);
              const description = isEnglish ? (project.description.en || project.description.uy) : (project.description.uy || project.description.en);
              const descriptionIsUyghur = isEnglish ? !project.description.en : hasUyghur;
              return <li key={project.slug} className="rounded-2xl border border-n-1/10 bg-n-8/50 p-5">
                <a href={project.url} className="text-lg font-semibold text-n-1 underline underline-offset-4 hover:text-color-1" lang={isEnglish || project.name.uy === project.name.en ? "en" : "ug"}>{isEnglish ? project.name.en : project.name.uy}</a>
                {/* TODO(waris): provide an English description for QolayApp; see docs/projects-hub-review.md. */}
                {description && <p className="mt-3 text-sm leading-loose text-n-3" lang={descriptionIsUyghur ? "ug" : "en"} dir={descriptionIsUyghur ? "rtl" : "ltr"}>{description}</p>}
              </li>;
            })}
          </ul>
        </section>;
      })}
    </main>
    <Footer />
  </>;
}
