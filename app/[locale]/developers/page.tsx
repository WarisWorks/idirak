import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InstallCommand from "@/components/ui/InstallCommand";
import { API_LICENSE } from "@/lib/api/public-json";
import { CONTENT_USE_ANCHOR } from "@/lib/content-license";
import { NPM_DOWNLOAD_SNAPSHOT, NPM_PACKAGES_ANCHOR, OPEN_SOURCE_PACKAGES } from "@/lib/open-source-packages";
import { absoluteUrl, pageSocialMetadata } from "@/lib/seo";

const TITLE = "Idirak Developer APIs and npm Packages | ئاچقۇچىلار ئۈچۈن";
const DESCRIPTION =
  "Build with open-source Uyghur npm packages, Idirak's free Open Data API, and embeddable widgets. Get install commands, licenses, and source links.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/developers") },
  ...pageSocialMetadata(TITLE, DESCRIPTION, "/developers"),
};

const ENDPOINTS = [
  {
    path: "/api/v1/tools",
    en: "Every active tool: names and descriptions in Uyghur and English, category, live address, and its Uyghur and English pages on idirak.com.",
    uy: "بارلىق قوراللار: ئۇيغۇرچە ۋە ئىنگلىزچە نامى، چۈشەندۈرۈشى، تۈرى ۋە ئادرېسى.",
  },
  {
    path: "/api/v1/glossary",
    en: "The Uyghur AI glossary: English term, recommended Uyghur term, a one-sentence Uyghur explanation, and its section.",
    uy: "ئۇيغۇرچە AI ئاتالغۇلار لۇغىتى: ئىنگلىزچە ئاتالغۇ، ئۇيغۇرچە قارشىلىقى ۋە چۈشەندۈرۈشى.",
  },
  {
    path: "/api/v1/word-of-the-day",
    en: "Today's word (Tokyo calendar, the same for everyone). Add ?date=YYYY-MM-DD for another day.",
    uy: "بۈگۈنكى ئاتالغۇ. باشقا كۈن ئۈچۈن ?date=YYYY-MM-DD قوشۇڭ.",
  },
  {
    path: "/api/v1/news",
    en: "Every Uyghur IT news post, newest first: title, summary, category, date, sources and link (no body).",
    uy: "بارلىق ئۇچۇر تېخنىكىسى خەۋەرلىرى: ماۋزۇ، قىسقىچە مەزمۇن، تۈر، چېسلا ۋە مەنبەلەر.",
  },
  {
    path: "/api/status",
    en: "Live status of every tool, checked at most every five minutes.",
    uy: "ھەربىر قورالنىڭ ھازىرقى ھالىتى، ھەر بەش مىنۇتتا تەكشۈرۈلىدۇ.",
  },
] as const;

const FETCH_EXAMPLE = `const response = await fetch("https://www.idirak.com/api/v1/word-of-the-day");
const { date, word } = await response.json();
console.log(word.uy, word.en, word.definition);`;

const CURL_EXAMPLE = `curl https://www.idirak.com/api/v1/glossary`;

const WIDGET_SNIPPET = `<div data-idirak-word></div>
<script src="https://www.idirak.com/embed/word.js" async></script>`;

const NETWORK_SNIPPET = `<script src="https://www.idirak.com/embed/network.js" defer></script>`;

const formattedDownloads = NPM_DOWNLOAD_SNAPSHOT.downloads.toLocaleString("en-US");
const downloadsDate = new Date(NPM_DOWNLOAD_SNAPSHOT.through).toLocaleDateString("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

function Code({ children }: { children: string }) {
  return (
    <pre dir="ltr" tabIndex={0} className="mt-3 overflow-x-auto rounded-xl border border-n-1/10 bg-[#080b12] p-4 text-left font-mono text-xs leading-6 text-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1 sm:text-[0.82rem]">
      <code>{children}</code>
    </pre>
  );
}

export default async function DevelopersPage({ params }: { params: Promise<{ locale: string }> }) {
  const isUy = (await params).locale !== "en";
  const prose = isUy ? "font-uyghur text-lg leading-loose text-n-3" : "text-n-3 leading-8";
  const heading = isUy ? "font-uyghur text-2xl font-semibold text-n-1" : "text-2xl font-semibold text-n-1";

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />
      <main className="container max-w-4xl py-14 lg:py-20" dir={isUy ? "rtl" : "ltr"}>
        <h1 className={isUy ? "font-uyghur text-[2rem] font-semibold leading-snug text-n-1 lg:text-[2.75rem]" : "text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]"}>
          {isUy ? "ئاچقۇچىلار ئۈچۈن" : "For developers"}
        </h1>
        <p className={`mt-4 max-w-3xl ${prose}`}>
          {isUy
            ? "ئىدراكنىڭ ئوچۇق سانلىق مەلۇماتلىرىنى ئۆز ئەپ ۋە تور بەتلىرىڭىزدە ئىشلىتىڭ. ھەممىسى ھەقسىز، ئاچقۇچ (API key) ياكى تىزىملىتىش كېرەك ئەمەس، ھەر قانداق تور بەتتىن چاقىرغىلى بولىدۇ."
            : "Use Idirak's open data in your own apps and sites. It is free, needs no API key or sign-up, and can be called from any website (CORS is open)."}
        </p>
        <p className={`mt-4 ${prose}`}>
          <a href={`#${NPM_PACKAGES_ANCHOR}`} className="font-semibold text-color-1 underline underline-offset-4">
            {isUy ? "ئوچۇق مەنبەلىك npm بوغچىلىرىنى كۆرۈش" : "Browse open-source npm packages"}
          </a>
        </p>

        <section className="mt-12" aria-labelledby="endpoints">
          <h2 id="endpoints" className={heading}>{isUy ? "ئۇلىنىش نۇقتىلىرى" : "Endpoints"}</h2>
          <ul className="mt-5 space-y-3">
            {ENDPOINTS.map((endpoint) => (
              <li key={endpoint.path} className="rounded-2xl border border-n-1/10 bg-n-7/40 p-5">
                <a href={absoluteUrl(endpoint.path)} dir="ltr" className="inline-block font-mono text-sm font-semibold text-color-1 hover:underline">
                  GET {endpoint.path}
                </a>
                <p className={`mt-2 ${isUy ? "font-uyghur leading-loose text-n-3" : "text-sm leading-7 text-n-3"}`}>
                  {isUy ? endpoint.uy : endpoint.en}
                </p>
              </li>
            ))}
          </ul>
          <p className={`mt-4 text-sm ${isUy ? "font-uyghur" : ""} text-n-4`}>
            {isUy
              ? "جاۋابلار JSON شەكلىدە، CDN دا ساقلىنىدۇ؛ ھەر جاۋابتا ئىجازەت ئۇچۇرى (license) بار."
              : "Responses are JSON, cached at the CDN, and each one names its licence in a license field."}
          </p>
          <Code>{CURL_EXAMPLE}</Code>
          <Code>{FETCH_EXAMPLE}</Code>
        </section>

        <section className="mt-14 scroll-mt-28" aria-labelledby="npm-packages-heading" id={NPM_PACKAGES_ANCHOR}>
          <h2 id="npm-packages-heading" className={heading}>{isUy ? "ئوچۇق مەنبەلىك npm بوغچىلىرى" : "Open-source npm packages"}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {OPEN_SOURCE_PACKAGES.map((pkg) => (
              <li key={pkg.name} className="flex min-w-0 flex-col rounded-2xl border border-n-1/10 bg-n-7/40 p-4 sm:p-5">
                <h3 className="font-mono text-sm font-semibold text-n-1 [overflow-wrap:anywhere]">
                  <bdi lang="en" dir="ltr">{pkg.name}</bdi>
                </h3>
                <p className={`mb-1 mt-2 flex-1 text-sm leading-7 text-n-3 ${isUy ? "font-uyghur" : ""}`}>
                  {isUy ? pkg.summary.ug : pkg.summary.en}
                </p>
                <InstallCommand command={pkg.installCommand ?? `npm install ${pkg.name}`} packageName={pkg.name} isUy={isUy} />
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <a href={`https://www.npmjs.com/package/${pkg.name}`} className="font-semibold text-color-1 underline underline-offset-4" aria-label={`${pkg.name} npm`}>npm</a>
                  <a href={pkg.source} className="font-semibold text-color-1 underline underline-offset-4" aria-label={`${pkg.name} GitHub`}>GitHub</a>
                  <bdi dir="ltr" lang="en" className="text-xs text-n-4">{pkg.license}</bdi>
                </div>
              </li>
            ))}
          </ul>
          <p className={`mt-4 text-sm leading-7 text-n-3 ${isUy ? "font-uyghur" : ""}`}>
            <a href="https://github.com/npm/registry/blob/main/docs/download-counts.md" className="underline underline-offset-4">
              <bdi dir="ltr">{formattedDownloads}</bdi>{" "}
              {isUy ? "قېتىم npm دىن چۈشۈرۈلدى" : "npm downloads"}
            </a>{" "}
            {isUy ? (
              <>
                (<time dir="ltr" dateTime={NPM_DOWNLOAD_SNAPSHOT.through}>{NPM_DOWNLOAD_SNAPSHOT.through} UTC</time> غىچە)
              </>
            ) : (
              <>through <time dateTime={NPM_DOWNLOAD_SNAPSHOT.through}>{downloadsDate} (UTC)</time></>
            )}
          </p>
        </section>

        <section className="mt-14" aria-labelledby="widget">
          <h2 id="widget" className={heading}>{isUy ? "بۈگۈنكى ئاتالغۇ ۋىدجېتى" : "Word of the day widget"}</h2>
          <p className={`mt-3 ${prose}`}>
            {isUy
              ? "تۆۋەندىكى ئىككى قۇرنى تور بېتىڭىزگە قويسىڭىز، بۈگۈنكى ئۇيغۇرچە تېخنىكا ئاتالغۇسى كۆرۈنىدۇ. data-lang=\"en\" ئىنگلىزچە بەلگە، data-theme=\"dark\" قاراڭغۇ ھالەت."
              : "Paste these two lines into any page to show today's Uyghur tech word. Add data-lang=\"en\" for English labels and data-theme=\"light\" or \"dark\" to fix the colours."}
          </p>
          <Code>{WIDGET_SNIPPET}</Code>
          <p className={`mt-6 text-sm font-semibold ${isUy ? "font-uyghur" : ""} text-n-2`}>
            {isUy ? "شۇ ۋىدجېت مۇشۇ يەردە:" : "Here it is, live:"}
          </p>
          <div className="mt-3" data-idirak-word="" data-lang={isUy ? "ug" : "en"} />
          <Script src="/embed/word.js" strategy="afterInteractive" />
        </section>

        <section className="mt-14" aria-labelledby="network">
          <h2 id="network" className={heading}>{isUy ? "ئىدراك ئائىلىسى بالدىقى" : "Idirak network bar"}</h2>
          <p className={`mt-3 ${prose}`}>
            {isUy
              ? "ئىدراكتىكى ھەر بىر ئەپ بۇ بىر قۇرنى بېتىگە قوشسا، بەتنىڭ ئاخىرىدا ئىنچىكە بىر بالداق كۆرۈنىدۇ: ئەپنىڭ ئىدراكتىكى تونۇشتۇرۇش بېتى، مۇناسىۋەتلىك ئۈچ ئەپ ۋە بارلىق ئەپلەر تىزىملىكىگە ئۇلانما. ئەپ ئادرېسىدىن ئۆزلۈكىدىن تونۇلىدۇ؛ data-tool=\"101\" بىلەن ئېنىق بەلگىلىگىلى، data-lang=\"en\" بىلەن ئىنگلىزچە قىلغىلى بولىدۇ."
              : "Every Idirak app adds this one line to its pages. It draws a thin bar at the end of the page linking to the app's page on Idirak, three related apps and the full catalogue. The app is recognised from its address; data-tool=\"101\" names it explicitly and data-lang=\"en\" switches the labels to English."}
          </p>
          <Code>{NETWORK_SNIPPET}</Code>
        </section>

        <section className="mt-14" aria-labelledby="terms">
          <h2 id="terms" className={heading}>{isUy ? "ئىشلىتىش شەرتلىرى" : "Terms"}</h2>
          <p className={`mt-3 ${prose}`}>
            {isUy ? (
              <>
                مەزمۇنلار <a href={API_LICENSE.url} dir="ltr" className="text-color-1 underline">{API_LICENSE.name}</a> ئىجازىتى بىلەن: Idirak نىڭ نامىنى كۆرسىتىپ ۋە www.idirak.com غا ئۇلانما بېرىپ، سودا مەقسىتى بولمىغان ئىشلارغا ھەقسىز ئىشلىتىڭ.{" "}
                <Link href={`/what-is-idirak#${CONTENT_USE_ANCHOR}`} className="text-color-1 underline">تولۇق شەرتلەر</Link>
              </>
            ) : (
              <>
                Content is licensed{" "}
                <a href={API_LICENSE.url} className="text-color-1 underline">{API_LICENSE.name}</a>: free for
                non-commercial use with credit to Idirak and a link to www.idirak.com. Please cache responses
                rather than calling on every page view.{" "}
                <Link href={`/what-is-idirak#${CONTENT_USE_ANCHOR}`} className="text-color-1 underline">Full terms</Link>
              </>
            )}
          </p>
          <p className={`mt-4 ${prose}`}>
            {isUy
              ? "يۇقىرىدىكى ئىجازەت ئىدراكنىڭ ئوچۇق سانلىق مەلۇمات API سىغا ماس كېلىدۇ. ھەر بىر npm بوغچىسىنىڭ ئىجازىتى ئۆز كود ئامبىرىدا كۆرسىتىلگەن."
              : "The terms above apply to the Idirak Open Data API. Each npm package lists its own license in its source repository."}{" "}
            <Link href="/ug#community" className="text-color-1 underline">{isUy ? "بىزگە يېزىش" : "Write to us"}</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
