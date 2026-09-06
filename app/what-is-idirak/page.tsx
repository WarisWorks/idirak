import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Copyright, Layers, Quote, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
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
];

const CONTENT_LICENSE_URL = "https://creativecommons.org/licenses/by-nc/4.0/";
const PERMISSION_EMAIL = "uyghur@nate.com";
const contentUseUrl = `${pageUrl}#content-use`;

const usageConditions = [
  {
    title: `Credit ${SITE_NAME}`,
    detail: "Name Idirak as the author of the original material.",
  },
  {
    title: "Link back to the source",
    detail: "Point to www.idirak.com or to the page the resource came from.",
  },
  {
    title: "Say what you changed",
    detail: "Clearly indicate if you modified the original material.",
  },
  {
    title: "Do not imply endorsement",
    detail: `Never suggest that ${SITE_NAME} officially endorses or sponsors your project.`,
  },
  {
    title: "Follow the resource's own license",
    detail: "Any license shown with a specific resource takes precedence over this page.",
  },
];

const permissionRequired = [
  "Commercial use of any kind",
  "Resale of assets, on their own or inside a paid product",
  "Redistribution of complete asset collections or archives",
  `Removal or alteration of ${SITE_NAME} branding and watermarks`,
];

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
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-2xl bg-n-7 p-6">
                  <h3 className="h5 mb-3 text-color-1">{item.question}</h3>
                  <p className="text-n-2">{item.answer}</p>
                </div>
              ))}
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

          <section id="content-use" className="mb-20 scroll-mt-28">
            <header className="mb-10">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-n-6 bg-n-7/50 px-4 py-2 text-sm text-n-3 backdrop-blur-sm">
                <Copyright className="h-4 w-4 text-color-1" aria-hidden="true" />
                Licensing
              </span>
              <h2 className="h3">
                <span className="block">Content Use and Attribution</span>
                <span
                  dir="rtl"
                  lang="ug"
                  className="mt-3 block text-left font-uyghur text-xl leading-loose text-n-3"
                >
                  مەزمۇن ئىشلىتىش ۋە مەنبە كۆرسىتىش
                </span>
              </h2>
            </header>

            <p className="body-2 mb-4 max-w-3xl text-n-2">
              Many {SITE_NAME} projects and resources are available free of charge.
              However,{" "}
              <strong className="text-n-1">
                free access does not mean the content is copyright-free or in the
                public domain
              </strong>
              .
            </p>
            <p className="body-2 mb-10 max-w-3xl text-n-3">
              Unless otherwise stated, you may share or adapt original {SITE_NAME}{" "}
              images, 3D models, written content, and other resources for personal,
              educational, and non-commercial projects.
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-n-6 bg-n-7/50 p-6">
                <h3 className="h6 mb-5 flex items-center gap-3 text-n-1">
                  <BadgeCheck
                    className="h-5 w-5 flex-shrink-0 text-color-1"
                    aria-hidden="true"
                  />
                  You may use it, provided that you
                </h3>
                <ul className="space-y-4">
                  {usageConditions.map((condition) => (
                    <li key={condition.title} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-color-1"
                      />
                      <span>
                        <span className="block font-semibold text-n-1">
                          {condition.title}
                        </span>
                        <span className="block text-sm text-n-4">
                          {condition.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-n-6 bg-n-7/50 p-6">
                <h3 className="h6 mb-5 flex items-center gap-3 text-n-1">
                  <ShieldAlert
                    className="h-5 w-5 flex-shrink-0 text-color-1"
                    aria-hidden="true"
                  />
                  Requires prior written permission
                </h3>
                <ul className="space-y-3 text-n-2">
                  {permissionRequired.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-n-4"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-n-4">
                  Ask first — write to{" "}
                  <a
                    href={`mailto:${PERMISSION_EMAIL}`}
                    className="text-color-1 hover:underline"
                  >
                    {PERMISSION_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-n-6 bg-n-7/50 p-6">
                <h3 className="h6 mb-4 flex items-center gap-3 text-n-1">
                  <Quote
                    className="h-5 w-5 flex-shrink-0 text-color-1"
                    aria-hidden="true"
                  />
                  Attribution example
                </h3>
                <p className="rounded-xl border border-n-6 bg-n-8 p-4 font-code text-sm leading-relaxed text-n-2">
                  Image / 3D model by {SITE_NAME} —{" "}
                  <a
                    href={DEFAULT_HOMEPAGE_URL}
                    className="text-color-1 hover:underline"
                  >
                    www.idirak.com
                  </a>
                  . Modified from the original.
                </p>
                <p className="mt-4 text-sm text-n-4">
                  Original {SITE_NAME} content is released under{" "}
                  <a
                    href={CONTENT_LICENSE_URL}
                    rel="license noopener noreferrer"
                    target="_blank"
                    className="text-color-1 hover:underline"
                  >
                    CC BY-NC 4.0
                  </a>{" "}
                  unless a different license is shown with the resource.
                </p>
              </div>

              <div className="rounded-2xl border border-n-6 bg-n-7/50 p-6">
                <h3 className="h6 mb-4 flex items-center gap-3 text-n-1">
                  <Layers
                    className="h-5 w-5 flex-shrink-0 text-color-1"
                    aria-hidden="true"
                  />
                  Third-party and AI-assisted material
                </h3>
                <p className="text-n-3">
                  Some materials include third-party assets or content produced with
                  external platforms and AI services. Those parts may carry their own
                  separate terms and licenses. {SITE_NAME} can only grant permission for
                  content it owns or has the right to license.
                </p>
              </div>
            </div>
          </section>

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
