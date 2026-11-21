import { redirect } from "next/navigation";
import { wordOfTheDay, wordPath } from "@/lib/glossary-words";

// Decided per request: the answer changes at midnight Tokyo time.
export const dynamic = "force-dynamic";

/** idirak.com/word always opens today's word, so the address can be shared or bookmarked. */
export default function TodaysWordPage() {
  redirect(wordPath(wordOfTheDay()));
}
