import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { LanguageProvider, Language } from "@/lib/i18n/context";
import BmcWidget from "@/components/BmcWidget";
import { Source_Code_Pro, Space_Grotesk } from "next/font/google";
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
import "./globals.css";

// Self-hosted at build time and preloaded, instead of the chain of Google Fonts
// @imports at the top of globals.css that held up first paint on every page.
// The weights are the ones the old imports requested.
const codeFont = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-code",
});
// Only the testimonial monograms use it, well below the fold.
const groteskFont = Space_Grotesk({
  subsets: ["latin"],
  weight: "300",
  display: "swap",
  variable: "--font-grotesk",
  preload: false,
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const requestLanguage = requestHeaders.get("x-idirak-language");
  const langCookie = cookieStore.get("lang")?.value;
  const initialLanguage: Language =
    requestLanguage === "en" || requestLanguage === "uy"
      ? requestLanguage
      : langCookie === "en"
        ? "en"
        : "uy";
  // Set by the proxy only on single-language pages (lib/i18n/routes.ts).
  const pageLanguageHeader = requestHeaders.get("x-idirak-page-language");
  const pageLanguage: Language =
    pageLanguageHeader === "en" || pageLanguageHeader === "uy"
      ? pageLanguageHeader
      : initialLanguage;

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
        <LanguageProvider initialLanguage={initialLanguage}>
          {children}
        </LanguageProvider>
        <BmcWidget />
      </body>
    </html>
  );
}
