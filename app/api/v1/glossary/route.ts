import { publicJson } from "@/lib/api/public-json";
import { glossaryAnchorPath, glossaryWords, wordPath } from "@/lib/glossary-words";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** The Uyghur AI glossary: English term, recommended Uyghur term, explanation. */
export function GET() {
  const words = glossaryWords.map((word) => ({
    ...word,
    url: absoluteUrl(glossaryAnchorPath(word)),
    shareUrl: absoluteUrl(wordPath(word)),
  }));
  return publicJson({ count: words.length, words });
}
