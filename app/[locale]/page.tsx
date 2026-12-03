import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedHomePage from "@/components/home/LocalizedHomePage";
import {
  TWITTER_SITE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  absoluteUrl,
  localizedHomeUrl,
} from "@/lib/seo";

const locales = ["en", "ug"] as const;
type Locale = (typeof locales)[number];

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const url = localizedHomeUrl(locale);
  const title =
    locale === "en"
      ? "Idirak | Uyghur AI Platform"
      : "Uyghur AI Platform | ئىدراك | ئۇيغۇرچە سۈنئىي ئىدراك سۇپىسى | Idirak";
  const description =
    locale === "en"
      ? SITE_DESCRIPTION
      : "Free Uyghur AI tools. ئىدراك — ئۇيغۇر تىلى ئۈچۈن AI پاراڭ، تەرجىمە، ئاۋاز تونۇش، OCR، مائارىپ ۋە باشقا ھەقسىز سۈنئىي ئىدراك قوراللىرى سۇپىسى.";

  return {
    title: { absolute: title },
    description,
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
    alternates: {
      canonical: url,
      languages: {
        en: localizedHomeUrl("en"),
        ug: localizedHomeUrl("ug"),
        "x-default": localizedHomeUrl("ug"),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: locale === "en" ? "en_US" : "ug_CN",
      alternateLocale: [locale === "en" ? "ug_CN" : "en_US"],
      images: [
        {
          url: absoluteUrl("/og-image.png"),
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      site: TWITTER_SITE,
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <LocalizedHomePage locale={locale} />;
}
