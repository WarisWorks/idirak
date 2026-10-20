import type { Metadata } from "next";
import UyghurAiHub from "@/components/uyghur-ai/UyghurAiHub";
import { hubMetadata } from "@/lib/uyghur-ai-hub";

// Uyghur half of the Uyghur AI hub; the English half is /uyghur-ai.
export const metadata: Metadata = hubMetadata("uy");

export default function SuniyIdrakPage() {
  return <UyghurAiHub language="uy" />;
}
