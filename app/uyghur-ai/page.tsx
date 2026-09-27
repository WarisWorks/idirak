import type { Metadata } from "next";
import UyghurAiHub from "@/components/uyghur-ai/UyghurAiHub";
import { hubMetadata } from "@/lib/uyghur-ai-hub";

// English half of the Uyghur AI hub; the Uyghur half is /suniy-idrak.
export const metadata: Metadata = hubMetadata("en");

export default function UyghurAIPage() {
  return <UyghurAiHub language="en" />;
}
