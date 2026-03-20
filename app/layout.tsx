import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LanguageProvider, Language } from "@/lib/i18n/context";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://idirak.com"),
  title: {
    default: "ئىدراك | سۈنئىي ئىدراك AI پلاتفورمىسى – Uyghur AI Platform",
    template: "%s | Idirak",
  },
  description:
    "ئىدراك (Idirak) بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، AI Chat، تەرجىمە، ئاۋاز تونۇش ۋە كۆپ خىل AI قوراللارنى تەمىنلەيدۇ.",
  keywords: [
    "ئىدراك",
    "سۈنئىي ئىدراك",
    "Uyghur AI",
    "Idirak",
    "ئۇيغۇرچە AI",
    "ئۇيغۇر سۈنئىي ئىدراك",
    "AI Chat Uyghur",
  ],
  authors: [{ name: "Uyghur AI" }],
  creator: "Uyghur AI",
  publisher: "Uyghur AI",
  applicationName: "Idirak",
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
    siteName: "Idirak",
    title: "ئىدراك | سۈنئىي ئىدراك AI پلاتفورمىسى",
    description:
      "Idirak بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، تەرجىمە، ئاۋاز تونۇش، AI قوراللىرى ۋە ئۇيغۇرچە تېخنىكا مۇلازىمىتىنى تەمىنلەيدۇ.",
    url: "https://idirak.com/",
    images: [
      {
        url: "/og-image.svg",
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
    title: "ئىدراك | سۈنئىي ئىدراك AI پلاتفورمىسى",
    description:
      "Idirak بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، تەرجىمە، ئاۋاز تونۇش، AI قوراللىرى ۋە ئۇيغۇرچە تېخنىكا مۇلازىمىتىنى تەمىنلەيدۇ.",
    images: ["/og-image.svg"],
  },
  alternates: {
    canonical: "https://idirak.com/",
    languages: {
      ug: "https://idirak.com/",
      "x-default": "https://idirak.com/",
    },
  },
  verification: {
    google: "-uQIEyp5tWcJQfP1-mtc-9I1CAy6CzVjaA64ALVX0Ik",
  },
  other: {
    "theme-color": "#0b1220",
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
      <body className="font-sans bg-n-8 text-n-1 text-base min-h-screen" suppressHydrationWarning>
        <LanguageProvider initialLanguage={initialLanguage}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
