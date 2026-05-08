import type { Metadata } from "next";
import { cookies } from "next/headers";
import Script from "next/script";
import { LanguageProvider, Language } from "@/lib/i18n/context";
import {
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Idirak",
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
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
    alternateLocale: "en_US",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: absoluteUrl("/og-image.svg"),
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
    images: [absoluteUrl("/og-image.svg")],
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      ug: SITE_URL,
      en: SITE_URL,
      "x-default": SITE_URL,
    },
  },
  verification: {
    google: "-uQIEyp5tWcJQfP1-mtc-9I1CAy6CzVjaA64ALVX0Ik",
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
  // Read language from cookie for initial SSR
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("lang")?.value;
  const initialLanguage: Language = langCookie === "en" ? "en" : "uy";

  return (
    <html
      lang={initialLanguage === "uy" ? "ug" : "en"}
      dir={initialLanguage === "uy" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/assets/brainwave-symbol.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/assets/brainwave-symbol.svg" />
      </head>
      <body className="font-sans bg-n-8 text-n-1 min-h-screen" suppressHydrationWarning>
        <LanguageProvider initialLanguage={initialLanguage}>
          {children}
        </LanguageProvider>
        <Script
          src="https://storage.ko-fi.com/cdn/scripts/overlay-widget.js"
          strategy="lazyOnload"
        />
        <Script id="kofi-widget" strategy="lazyOnload">
          {`kofiWidgetOverlay.draw('uyghurai', {
            'type': 'floating-chat',
            'floating-chat.donateButton.text': 'قوللاڭ',
            'floating-chat.donateButton.background-color': '#00b9fe',
            'floating-chat.donateButton.text-color': '#fff'
          });`}
        </Script>
      </body>
    </html>
  );
}
