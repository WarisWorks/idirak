import type { Metadata } from "next";
import LearnHub from "@/components/learn/LearnHub";
import { learnMetadata } from "@/lib/learn-hub";

// English half of the learning hub; the Uyghur half is /uyghurche-oginish.
export const metadata: Metadata = learnMetadata("en");

export default function LearnUyghurPage() {
  return <LearnHub language="en" />;
}
