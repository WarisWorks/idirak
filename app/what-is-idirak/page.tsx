import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";

export const metadata: Metadata = {
  title: "What is Idirak? | ئىدراك نېمە؟ - Uyghur AI Platform",
  description:
    "Learn about Idirak (ئىدراك), the leading Uyghur AI platform offering translation, voice recognition, OCR, and comprehensive AI tools for the Uyghur language community.",
  keywords: [
    "Idirak",
    "ئىدراك",
    "what is idirak",
    "Uyghur AI explained",
    "سۈنئىي ئىدراك نېمە",
    "Uyghur artificial intelligence",
  ],
  alternates: {
    canonical: "https://idirak.com/what-is-idirak",
  },
  openGraph: {
    title: "What is Idirak? | ئىدراك نېمە؟",
    description:
      "Discover Idirak - the comprehensive Uyghur AI platform for translation, voice recognition, and AI tools.",
    url: "https://idirak.com/what-is-idirak",
  },
};

export default function WhatIsIdirakPage() {
  const aiTools = tools.filter((t) => t.category.key === "ai").slice(0, 6);

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main>
        <article className="container py-20">
          <header className="text-center mb-16">
            <h1 className="h1 mb-6">
              <span className="block">What is Idirak?</span>
              <span className="block text-2xl text-n-3 mt-4">ئىدراك نېمە؟</span>
            </h1>
            <p className="body-1 text-n-2 max-w-3xl mx-auto">
              <strong className="text-color-1">Idirak (ئىدراك)</strong> is the
              premier Uyghur AI platform, bringing{" "}
              <Link
                href="/suniy-idrak"
                className="text-color-1 hover:underline"
              >
                سۈنئىي ئىدراك
              </Link>{" "}
              (artificial intelligence) to the Uyghur-speaking community
              worldwide.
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
                  href="/"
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
