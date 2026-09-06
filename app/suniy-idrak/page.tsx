import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
import { absoluteUrl } from "@/lib/seo";
import { projectUrl } from "@/lib/project-registry";
import ContentLicense from "@/components/sections/ContentLicense";

export const metadata: Metadata = {
  title: "سۈنئىي ئىدراك | Uyghur Artificial Intelligence - Idirak",
  description:
    "سۈنئىي ئىدراك (Artificial Intelligence) ھەققىدە ئۇيغۇرچە ئۆگىنىڭ. Idirak سۈنئىي ئىدراك قوراللىرى بىلەن تونۇشۇڭ. AI Chat، تەرجىمە، ئاۋاز تونۇش ۋە باشقا قوراللار.",
  keywords: [
    "سۈنئىي ئىدراك",
    "AI ئۇيغۇرچە",
    "artificial intelligence Uyghur",
    "ئىدراك",
    "Uyghur AI tools",
    "ئۇيغۇر تېخنىكىسى",
  ],
  alternates: {
    canonical: absoluteUrl("/suniy-idrak"),
  },
  openGraph: {
    locale: "ug_CN",
    title: "سۈنئىي ئىدراك | Uyghur Artificial Intelligence",
    description:
      "سۈنئىي ئىدراك ھەققىدە ئۇيغۇرچە ئۆگىنىڭ. Idirak AI قوراللىرى بىلەن تونۇشۇڭ.",
    url: absoluteUrl("/suniy-idrak"),
  },
};

export default function SuniyIdrakPage() {
  const aiTools = tools.slice(0, 6);

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main>
        <article className="container py-20" dir="rtl">
          <header className="text-center mb-16">
            <h1 className="h1 mb-6">
              <span className="block text-color-1">سۈنئىي ئىدراك</span>
              <span className="block text-2xl text-n-3 mt-4">
                Artificial Intelligence in Uyghur
              </span>
            </h1>
            <p className="body-1 text-n-2 max-w-3xl mx-auto">
              <strong>سۈنئىي ئىدراك</strong> (Artificial Intelligence) بولسا
              كومپيۇتېر سىستېمىلىرىنىڭ ئادەم ئەقلىگە ئوخشاش ۋەزىپىلەرنى ئورۇنلاش
              ئىقتىدارى.{" "}
              <Link href="/ug" className="text-color-1 hover:underline">
                ئىدراك
              </Link>{" "}
              سۇپىسى بۇ تېخنىكىنى ئۇيغۇر تىلىغا تەمىنلەيدۇ.
            </p>
          </header>

          <section className="mb-20">
            <h2 className="h2 mb-8">سۈنئىي ئىدراك نېمە؟</h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h4 mb-4">تەرىپى</h3>
                <p className="body-2 text-n-3 mb-6">
                  سۈنئىي ئىدراك (AI) بولسا كومپيۇتېر پروگراممىلىرىنىڭ ئۆگىنىش،
                  ئويلاش ۋە قارار چىقىرىشتەك ئادەمنىڭ ئەقلىي پائالىيىتىنى
                  تەقلىدلەش ئىقتىدارى. بۇ تېخنىكا نۇرغۇن ساھەلەردە قوللىنىلىدۇ.
                </p>
                <ul className="space-y-2 text-n-2">
                  <li>• تىل بىلەن مۇئامىلە قىلىش</li>
                  <li>• ئاۋاز تونۇش</li>
                  <li>• رەسىم تەھلىلى</li>
                  <li>• ماشىنا ئۆگىنىش</li>
                </ul>
              </div>

              <div className="bg-n-7 p-8 rounded-2xl">
                <h3 className="h4 mb-4">
                  <Link href="/what-is-idirak" className="hover:text-color-1">
                    ئىدراك
                  </Link>{" "}
                  دا سۈنئىي ئىدراك
                </h3>
                <p className="body-2 text-n-3 mb-6">
                  <Link href="/ug" className="text-color-1 hover:underline">
                    ئىدراك
                  </Link>{" "}
                  سۇپىسى ئۇيغۇر تىلىغا ماس كېلىدىغان سۈنئىي ئىدراك قوراللىرىنى
                  تەمىنلەيدۇ. بۇ قوراللار ئارقىلىق سىز:
                </p>
                <ul className="space-y-2 text-n-2">
                  <li>• AI بىلەن ئۇيغۇرچە پاراڭلىشالايسىز</li>
                  <li>• ئاۋازنى تېكىستقا ئايلاندۇرالايسىز</li>
                  <li>• رەسىمدىن تېكىست ئېلىشالايسىز</li>
                  <li>• كۆپ تىللار ئارا تەرجىمە قىلالايسىز</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-20">
            <h2 className="h3 mb-8">
              <Link href="/ug" className="hover:text-color-1">
                ئىدراك
              </Link>{" "}
              قوراللىرى
            </h2>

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
                      <h3 className="font-semibold">{tool.name.uy}</h3>
                      <p className="text-sm text-n-4">{tool.name.en}</p>
                    </div>
                  </div>
                  <p className="text-n-3 text-sm">{tool.description.uy}</p>
                </a>
              ))}
            </div>
          </section>

          <section className="mb-20 bg-n-7 p-8 rounded-2xl">
            <h2 className="h3 mb-6">سۈنئىي ئىدراكنىڭ كەلگۈسى</h2>
            <p className="body-2 text-n-3 mb-6">
              سۈنئىي ئىدراك تېخنىكىسى تېز سۈرئەتتە تەرەققىي قىلماقتا.{" "}
              <Link
                href="/uyghur-ai"
                className="text-color-1 hover:underline"
              >
                Uyghur AI
              </Link>{" "}
              ساھەسىدىمۇ نۇرغۇن يېڭىلىقلار بولماقتا. ئىدراك سۇپىسى بۇ تەرەققىياتنى
              ئۇيغۇر تىلىغا ئەكىرىشكە تىرىشىۋاتىدۇ.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={projectUrl("chat")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-color-1 text-n-8 rounded-lg hover:bg-color-1/90 transition-colors"
              >
                AI پاراڭنى سىناڭ
              </a>
              <a
                href={projectUrl("voice")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-n-6 rounded-lg hover:bg-n-5 transition-colors"
              >
                ئاۋاز تونۇشنى سىناڭ
              </a>
            </div>
          </section>

          <ContentLicense defaultTab="uy" />

          <nav className="p-8 bg-n-7 rounded-2xl" dir="ltr">
            <h2 className="h4 mb-6">
              تېخىمۇ كۆپ ئۆگىنىڭ | Learn More
            </h2>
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
                  href="/uyghur-ai"
                  className="inline-block px-6 py-3 bg-n-6 rounded-lg hover:bg-n-5 transition-colors"
                >
                  Uyghur AI
                </Link>
              </li>
              <li>
                <Link
                  href="/ug"
                  className="inline-block px-6 py-3 bg-color-1 text-n-8 rounded-lg hover:bg-color-1/90 transition-colors"
                >
                  ئىدراك باش بەت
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
