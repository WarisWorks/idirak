import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ماقالىلەر | Articles - Idirak",
  description:
    "تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ئۇيغۇرچە ماقالىلەر. Uyghur articles about technology, cloud computing, AWS, Azure and artificial intelligence.",
  keywords: [
    "ئۇيغۇرچە ماقالە",
    "Uyghur articles",
    "AWS ئۇيغۇرچە",
    "Azure ئۇيغۇرچە",
    "بۇلۇت ھىسابلاش",
    "cloud computing Uyghur",
    "تېخنىكا ماقالە",
    "سۈنئىي ئىدراك",
  ],
  openGraph: {
    title: "ماقالىلەر | Articles - Idirak",
    description:
      "تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ئۇيغۇرچە ماقالىلەر",
    url: "https://idirak.com/articles",
    siteName: "Idirak",
    locale: "ug",
    type: "website",
  },
};

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
