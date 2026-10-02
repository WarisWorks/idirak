import type { Metadata } from "next";
import LearnHub from "@/components/learn/LearnHub";
import { learnMetadata } from "@/lib/learn-hub";

// Uyghur half of the learning hub; the English half is /learn-uyghur.
export const metadata: Metadata = learnMetadata("uy");

export default function UyghurcheOginishPage() {
  return <LearnHub language="uy" />;
}
