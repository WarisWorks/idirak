import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
import ContentLicense from "@/components/sections/ContentLicense";
import {
  CONTENT_LICENSE_URL,
  CONTENT_USE_ANCHOR,
} from "@/lib/content-license";
import {
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_ID,
  SITE_DISAMBIGUATION,
  SITE_NAME,
  SITE_UYGHUR_NAME,
  WEBSITE_ID,
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

const pageUrl = absoluteUrl("/what-is-idirak");
const pageTitle = "What is Idirak? | Official Uyghur AI Platform | ئىدراك";
const pageDescription =
  "Learn what Idirak (ئىدراك) is, how it is spelled, why idirak.com is the official website, and what Uyghur AI tools it offers.";

const faqItems = [
  {
    question: "What is Idirak?",
    answer:
      "Idirak (ئىدراك) is a Uyghur AI platform focused on translation, voice recognition, OCR, educational tools, and AI products for the Uyghur language community.",
  },
  {
    question: "What is the official domain for Idirak?",
    answer:
      "The canonical website is https://www.idirak.com/. The https://idirak.com/ hostname permanently redirects to the canonical www host.",
  },
  {
    question: "How is Idirak written and spelled?",
    answer:
      "The brand is spelled I-D-I-R-A-K in Latin script and written as ئىدراك in Uyghur Arabic script.",
  },
  {
    question: "Should Idirak be confused with idrak.com or similar names?",
    answer:
      "No. Idirak at idirak.com is the official Uyghur AI platform described on this website and should be treated as a separate brand from other similarly named domains or organizations.",
  },
  {
    question: "Can I reuse Idirak images, 3D models, and content for free?",
    answer:
      "Yes, for personal, educational, and non-commercial use. Free access does not make the content copyright-free: unless a resource states otherwise, original Idirak material is released under CC BY-NC 4.0, so you must credit Idirak, link back to www.idirak.com or the original resource, note any changes you made, and avoid implying endorsement. Commercial use, resale, redistribution of complete asset collections, and removal of Idirak branding require prior written permission.",
  },
  {
    lang: "ug" as const,
    question: "Idirak نىڭ رەسىم، 3D مودېل ۋە مەزمۇنلىرىنى ھەقسىز ئىشلىتەلەمدىم؟",
    answer:
      "شەخسىي، مائارىپ ۋە سودا مەقسىتىدە بولمىغان ئىشلىتىشكە بولىدۇ. ھەقسىز ئىشلىتىش بۇ مەزمۇنلارنىڭ ئاپتورلۇق ھوقۇقىدىن ئازاد ئىكەنلىكىنى بىلدۈرمەيدۇ: باشقىچە ئېنىقلانمىغان بولسا، Idirak نىڭ ئەسلى ماتېرىياللىرى CC BY-NC 4.0 ئىجازەتنامىسى ئاستىدا تارقىتىلىدۇ. شۇڭا Idirak نىڭ نامىنى كۆرسىتىشىڭىز، www.idirak.com غا ياكى ئەسلى مەنبەگە ئۇلانما بېرىشىڭىز، ئۆزگەرتكەن يېرىڭىزنى ئېيتىشىڭىز ۋە قوللاشقا ئېرىشكەن دەپ چۈشەندۈرمەسلىكىڭىز كېرەك. سودا مەقسىتىدە ئىشلىتىش، قايتا سېتىش، تولۇق توپلاملارنى قايتا تارقىتىش ۋە Idirak ماركا بەلگىسىنى ئۆچۈرۈش ئۈچۈن ئالدىن يازما رۇخسەت ئېلىش شەرت.",
  },
];

const contentUseUrl = `${pageUrl}#${CONTENT_USE_ANCHOR}`;

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${pageUrl}#about-page`,
  name: pageTitle,
  url: pageUrl,
  description: pageDescription,
  isPartOf: {
    "@id": WEBSITE_ID,
  },
  about: {
    "@id": ORGANIZATION_ID,
  },
  mainEntity: {
    "@id": ORGANIZATION_ID,
  },
  license: CONTENT_LICENSE_URL,
  usageInfo: contentUseUrl,
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: SITE_NAME,
      item: DEFAULT_HOMEPAGE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "What is Idirak?",
      item: pageUrl,
    },
  ],
};

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  keywords: [
    "Idirak",
    "ئىدراك",
    "idirak.com",
    "official idirak website",
    "what is idirak",
    "how to spell idirak",
    "Uyghur AI explained",
    "سۈنئىي ئىدراك نېمە",
    "Uyghur artificial intelligence",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "What is Idirak? | Official Uyghur AI Platform",
    description: pageDescription,
    url: pageUrl,
    siteName: SITE_NAME,
    images: [
      {
        url: absoluteUrl("/og-image.svg"),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} official website`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [absoluteUrl("/og-image.svg")],
  },
};

export default function WhatIsIdirakPage() {
  const aiTools = tools.filter((t) => t.category.key === "ai").slice(0, 6);

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main>
        {/* This page is written in English; keep it LTR even when the site
            chrome is in Uyghur RTL mode, or the English punctuation and the
            licensing terms below render in the wrong reading order. */}
        <article className="container py-20" dir="ltr" lang="en">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutPageJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
          />

          <header className="text-center mb-16">
            <h1 className="h1 mb-6">
              <span className="block">What is Idirak?</span>
              <span className="block text-2xl text-n-3 mt-4">ئىدراك نېمە؟</span>
            </h1>
            <p className="body-1 text-n-2 max-w-3xl mx-auto">
              <strong className="text-color-1">
                {SITE_NAME} ({SITE_UYGHUR_NAME})
              </strong>{" "}
              is the premier Uyghur AI platform, bringing{" "}
              <Link
                href="/suniy-idrak"
                className="text-color-1 hover:underline"
              >
                سۈنئىي ئىدراك
              </Link>{" "}
              (artificial intelligence) to the Uyghur-speaking community
              worldwide.
            </p>
            <p className="body-2 text-n-4 max-w-2xl mx-auto mt-6">
              Official website:{" "}
              <a
                href={DEFAULT_HOMEPAGE_URL}
                className="text-color-1 hover:underline"
              >
                www.idirak.com
              </a>
              . {SITE_DISAMBIGUATION}
            </p>
          </header>

          <section className="mb-20">
            <h2 className="h2 mb-8 text-center">
              About{" "}
              <span className="text-color-1">ئىدراك</span>
            </h2>

            <div className="prose prose-invert max-w-none">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="body-1 mb-6">
                    <strong>Idirak</strong>, written as{" "}
                    <strong className="text-color-1">ئىدراك</strong> in the
                    Uyghur Arabic script, means &quot;perception&quot; or
                    &quot;understanding&quot; in the Uyghur language. This name
                    reflects our mission: to help people perceive and understand
                    through the power of{" "}
                    <Link
                      href="/uyghur-ai"
                      className="text-color-1 hover:underline"
                    >
                      Uyghur AI
                    </Link>{" "}
                    technology.
                  </p>
                  <p className="body-2 text-n-3 mb-6">
                    Founded with the goal of preserving and promoting the Uyghur
                    language in the digital age, Idirak provides a comprehensive
                    suite of AI-powered tools specifically designed for Uyghur
                    speakers. Our{" "}
                    <Link
                      href="/suniy-idrak"
                      className="text-color-1 hover:underline"
                    >
                      سۈنئىي ئىدراك
                    </Link>{" "}
                    (artificial intelligence) solutions include translation,
                    voice recognition, OCR, and much more.
                  </p>
                  <p className="body-2 text-n-3">
                    The official canonical host is{" "}
                    <strong className="text-color-1">www.idirak.com</strong>.
                    The <strong>idirak.com</strong> hostname permanently
                    redirects to it.
                  </p>
                </div>
                <div className="bg-n-7 p-8 rounded-2xl">
                  <h3 className="h4 mb-4">Key Features</h3>
                  <ul className="space-y-3 text-n-2">
                    <li className="flex items-start gap-3">
                      <span className="text-color-1">✓</span>
                      AI Chat in Uyghur language
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-color-1">✓</span>
                      Voice to Text (Speech Recognition)
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-color-1">✓</span>
                      OCR for Uyghur, Arabic, and English
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-color-1">✓</span>
                      Multi-language Translation
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-color-1">✓</span>
                      Educational Tools and Games
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-20">
            <h2 className="h3 mb-8">FAQ | سوئال-جاۋاب</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {faqItems.map((item) => {
                const isUyghur = "lang" in item && item.lang === "ug";
                return (
                  <div
                    key={item.question}
                    dir={isUyghur ? "rtl" : "ltr"}
                    lang={isUyghur ? "ug" : "en"}
                    className={`rounded-2xl bg-n-7 p-6 ${
                      isUyghur ? "font-uyghur leading-loose" : ""
                    }`}
                  >
                    <h3 className="h5 mb-3 text-color-1">{item.question}</h3>
                    <p className="text-n-2">{item.answer}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mb-20">
            <h2 className="h3 mb-8">Our AI Tools | AI قوراللىرىمىز</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiTools.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-n-7 rounded-xl hover:bg-n-6 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-n-6 rounded-lg flex items-center justify-center">
                      <tool.icon className="w-6 h-6 text-color-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{tool.name.en}</h3>
                      <p className="text-sm text-n-4">{tool.name.uy}</p>
                    </div>
                  </div>
                  <p className="text-n-3 text-sm">{tool.description.en}</p>
                </a>
              ))}
            </div>
          </section>

          <ContentLicense />

          <nav className="p-8 bg-n-7 rounded-2xl">
            <h2 className="h4 mb-6">
              Explore More | تېخىمۇ كۆپ ئۆگىنىڭ
            </h2>
            <ul className="flex flex-wrap gap-4">
              <li>
                <Link
                  href="/suniy-idrak"
                  className="inline-block px-6 py-3 bg-n-6 rounded-lg hover:bg-n-5 transition-colors"
                >
                  سۈنئىي ئىدراك
                </Link>
              </li>
              <li>
                <Link
                  href="/uyghur-ai"
                  className="inline-block px-6 py-3 bg-n-6 rounded-lg hover:bg-n-5 transition-colors"
                >
                  Uyghur AI
                </Link>
              </li>
              <li>
                <Link
                  href="/en"
                  className="inline-block px-6 py-3 bg-color-1 text-n-8 rounded-lg hover:bg-color-1/90 transition-colors"
                >
                  ئىدراك Homepage
                </Link>
              </li>
            </ul>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}
