import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import ArticleIndex from "../article-index";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/articles"),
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
};

export default function ArticlesPage() {
  return <ArticleIndex />;
}
