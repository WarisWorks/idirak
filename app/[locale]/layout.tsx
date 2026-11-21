import type { Metadata } from "next";
import { LanguageProvider, Language } from "@/lib/i18n/context";
import { SpriteDefs } from "@/components/ui/SpriteIcon";
import SiteAnalytics from "@/components/ui/SiteAnalytics";
import OffscreenMotion from "@/components/ui/OffscreenMotion";
import GlobalSearch from "@/components/ui/GlobalSearch";
import localFont from "next/font/local";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";
import "../globals.css";
import "../fonts/fallbacks.css";

// Complete, licensed fonts are checked in: builds never fetch Google Fonts.
// The variable file supplies the same three weights as the previous loader.
const codeFont = localFont({
  src: [
    { path: "../fonts/SourceCodePro.ttf", weight: "400", style: "normal" },
    { path: "../fonts/SourceCodePro.ttf", weight: "600", style: "normal" },
    { path: "../fonts/SourceCodePro.ttf", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-code",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Source Code Pro Fallback"],
});
// Only the testimonial monograms use it, well below the fold.
const groteskFont = localFont({
  src: "../fonts/SpaceGrotesk.ttf",
  weight: "300",
  style: "normal",
  display: "swap",
  variable: "--font-grotesk",
  preload: false,
  adjustFontFallback: false,
  fallback: ["Space Grotesk Fallback"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Idirak",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  creator: AUTHOR_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ug_CN",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Idirak Uyghur AI Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@uyghurai",
    creator: "@uyghurai",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl("/og-image.png")],
  },
  verification: {
    google: "-uQIEyp5tWcJQfP1-mtc-9I1CAy6CzVjaA64ALVX0Ik",
    other: {
      "msvalidate.01": "23D71756B4E53D890AC0A0A64C266375",
    },
  },
  other: {
    "theme-color": "#0b1220",
    "application-domain": SITE_DOMAIN,
  },
  icons: {
    icon: [
      { url: "/assets/brainwave-symbol.svg", type: "image/svg+xml" },
    ],
    apple: "/assets/brainwave-symbol.svg",
  },
};

/**
 * Every page is prerendered once per language and served from the CDN. The
 * proxy (proxy.ts) picks the variant: the URL's own language for /ug, /en and
 * the single-language hubs, otherwise the visitor's `lang` cookie. Public URLs
 * never carry this segment — /ug/tools/63 redirects to /tools/63.
 */
const SEGMENT_LANGUAGE: Readonly<Record<string, Language>> = { ug: "uy", en: "en" };

export function generateStaticParams() {
  return Object.keys(SEGMENT_LANGUAGE).map((locale) => ({ locale }));
}

// No `dynamicParams = false` here: it would cascade to every page below, so an
// unknown tool or article id would fail before the page could call
// notFound(), and visitors would get Next's bare 404 instead of the site's.
// The proxy only ever rewrites to "ug" or "en".

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const pageLanguage: Language = SEGMENT_LANGUAGE[locale] ?? "uy";

  return (
    <html
      className={`${codeFont.variable} ${groteskFont.variable}`}
      lang={pageLanguage === "uy" ? "ug" : "en"}
      dir={pageLanguage === "uy" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const stored = localStorage.getItem("idirak-theme");
                const dark = stored
                  ? stored === "dark"
                  : window.matchMedia("(prefers-color-scheme: dark)").matches;
                document.documentElement.classList.toggle("dark", dark);
                document.documentElement.style.colorScheme = dark ? "dark" : "light";
              } catch {
                document.documentElement.classList.add("dark");
                document.documentElement.style.colorScheme = "dark";
              }
            })();`,
          }}
        />
        {/* The Uyghur face (app/globals.css): most pages open on Uyghur text. */}
        <link
          rel="preload"
          href="/fonts/alkatip-basma.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/assets/brainwave-symbol.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/app-icons/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-n-8 font-sans text-n-1 antialiased">
        <SpriteDefs />
        <LanguageProvider initialLanguage={pageLanguage}>
          {children}
          {/*
            Rendered once here rather than in each page's header: the search
            carries the whole tool catalogue, and with the header as its only
            parent Turbopack bundled it twice on some pages — once for the
            page and once for the 404 boundary Next loads alongside it. Here
            both inherit it from the layout.
          */}
          <GlobalSearch />
        </LanguageProvider>
        <OffscreenMotion />
        {/*
          Page view counts only on the Vercel production host, which serves the
          analytics script; the Netlify copy would request it and get a 404.
          VERCEL is set by Vercel at build time.
        */}
        {process.env.VERCEL ? <SiteAnalytics /> : null}
      </body>
    </html>
  );
}
