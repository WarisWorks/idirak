import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
import { absoluteUrl } from "@/lib/seo";
import { projectUrl } from "@/lib/project-registry";

export const metadata: Metadata = {
  title: "Uyghur AI - Artificial Intelligence for Uyghur Language | Idirak",
  description:
    "Discover Uyghur AI tools and technology. Idirak provides translation, voice recognition, OCR, and AI chat in the Uyghur language. Leading platform for Uyghur artificial intelligence.",
  keywords: [
    "Uyghur AI",
    "Uyghur artificial intelligence",
    "Uyghur language AI",
    "Idirak AI tools",
    "Uyghur NLP",
    "Uyghur speech recognition",
    "Uyghur OCR",
    "ئىدراك",
    "سۈنئىي ئىدراك",
  ],
  alternates: {
    canonical: absoluteUrl("/uyghur-ai"),
  },
  openGraph: {
    title: "Uyghur AI - Artificial Intelligence for Uyghur Language",
    description:
      "Discover cutting-edge Uyghur AI tools: translation, voice recognition, OCR, and AI chat. The leading platform for Uyghur artificial intelligence.",
    url: absoluteUrl("/uyghur-ai"),
  },
};

export default function UyghurAIPage() {
  const allTools = tools;

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main>
        <article className="container py-20">
          <header className="text-center mb-16">
            <h1 className="h1 mb-6">
              <span className="block">Uyghur AI</span>
              <span className="block text-2xl text-n-3 mt-4">
                Artificial Intelligence for the Uyghur Language
              </span>
            </h1>
            <p className="body-1 text-n-2 max-w-3xl mx-auto">
              <strong>Uyghur AI</strong> represents a breakthrough in bringing
              artificial intelligence to one of the world&apos;s unique languages.{" "}
              <Link
                href="/what-is-idirak"
                className="text-color-1 hover:underline"
              >
                Idirak (ئىدراك)
              </Link>{" "}
              leads this initiative with comprehensive{" "}
              <Link
                href="/suniy-idrak"
                className="text-color-1 hover:underline"
              >
                سۈنئىي ئىدراك
              </Link>{" "}
              tools.
            </p>
          </header>

          <section className="mb-20">
            <h2 className="h2 mb-8">Our Uyghur AI Capabilities</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">Voice Recognition</h3>
                <p className="text-n-3 mb-4">
                  Convert Uyghur speech to text with our advanced ASR (Automatic
                  Speech Recognition) technology. Supports natural conversation
                  and dictation.
                </p>
                <a
                  href={projectUrl("voice")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try Voice to Text →
                </a>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">Translation</h3>
                <p className="text-n-3 mb-4">
                  Translate between Uyghur and 100+ languages using AI-powered
                  neural machine translation. Accurate and context-aware
                  translations.
                </p>
                <a
                  href={projectUrl("terjime")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try Translation →
                </a>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">OCR Scanner</h3>
                <p className="text-n-3 mb-4">
                  Extract text from images containing Uyghur, Arabic, and
                  English. Perfect for digitizing documents and books.
                </p>
                <a
                  href={projectUrl("ocr")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try OCR Scanner →
                </a>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">AI Chat</h3>
                <p className="text-n-3 mb-4">
                  Conversational AI assistant that understands and responds in
                  Uyghur. Get answers, help with tasks, and learn interactively.
                </p>
                <a
                  href={projectUrl("chat")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try AI Chat →
                </a>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">Search</h3>
                <p className="text-n-3 mb-4">
                  AI-powered search engine optimized for Uyghur content. Find
                  answers quickly without searching through multiple sources.
                </p>
                <a
                  href={projectUrl("search")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try AI Search →
                </a>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h5 mb-4 text-color-1">Zaman AI</h3>
                <p className="text-n-3 mb-4">
                  Next-generation AI assistant with advanced capabilities.
                  Experience the future of Uyghur artificial intelligence.
                </p>
                <a
                  href={projectUrl("zaman")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-color-1 hover:underline"
                >
                  Try Zaman AI →
                </a>
              </div>
            </div>
          </section>

          <section className="mb-20 bg-n-7 p-8 rounded-2xl">
            <h2 className="h3 mb-6">Why Uyghur AI Matters</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="body-2 text-n-3 mb-4">
                  The Uyghur language is spoken by millions of people and has a
                  rich literary and cultural heritage. However, it has been
                  underrepresented in digital technology and AI development.
                </p>
                <p className="body-2 text-n-3">
                  <Link href="/what-is-idirak" className="text-color-1 hover:underline">
                    Idirak
                  </Link>{" "}
                  is changing this by building AI tools specifically designed
                  for Uyghur. Our{" "}
                  <Link href="/suniy-idrak" className="text-color-1 hover:underline">
                    سۈنئىي ئىدراك
                  </Link>{" "}
                  technology helps preserve the language while making it
                  accessible in the digital age.
                </p>
              </div>
              <div>
                <h3 className="h5 mb-4">Our Mission</h3>
                <ul className="space-y-3 text-n-2">
                  <li className="flex items-start gap-3">
                    <span className="text-color-1">✓</span>
                    Preserve Uyghur language in digital form
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-color-1">✓</span>
                    Make AI accessible to Uyghur speakers
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-color-1">✓</span>
                    Build world-class NLP tools for Uyghur
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-color-1">✓</span>
                    Support education and learning
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-20">
            <h2 className="h3 mb-8">All Uyghur AI Tools</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTools.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-n-7 rounded-xl hover:bg-n-6 transition-colors group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-n-6 rounded-lg flex items-center justify-center group-hover:bg-n-5">
                      <tool.icon className="w-6 h-6 text-color-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{tool.name.en}</h3>
                      <p className="text-sm text-n-4">{tool.name.uy}</p>
                    </div>
                  </div>
                  <p className="text-n-3 text-sm">{tool.description.en}</p>
                  {tool.isNew && (
                    <span className="inline-block mt-3 px-2 py-1 bg-color-1/20 text-color-1 text-xs rounded">
                      NEW
                    </span>
                  )}
                </a>
              ))}
            </div>
          </section>

          <nav className="p-8 bg-n-7 rounded-2xl">
            <h2 className="h4 mb-6">Learn More</h2>
            <ul className="flex flex-wrap gap-4">
              <li>
                <Link
                  href="/what-is-idirak"
                  className="inline-block px-6 py-3 bg-n-6 rounded-lg hover:bg-n-5 transition-colors"
                >
                  What is Idirak?
                </Link>
              </li>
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
                  href="/en"
                  className="inline-block px-6 py-3 bg-color-1 text-n-8 rounded-lg hover:bg-color-1/90 transition-colors"
                >
                  Idirak Homepage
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
