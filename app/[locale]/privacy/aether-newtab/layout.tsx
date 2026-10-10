import type { Metadata } from "next";
import { absoluteUrl, pageSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aether New Tab Privacy Policy",
  description:
    "Privacy policy for the Aether New Tab browser extension in English, Japanese, and Uyghur.",
  alternates: { canonical: absoluteUrl("/privacy/aether-newtab") },
  ...pageSocialMetadata(
    "Aether New Tab Privacy Policy",
    "Privacy policy for the Aether New Tab browser extension in English, Japanese, and Uyghur.",
    "/privacy/aether-newtab",
  ),
};

export default function AetherPrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
