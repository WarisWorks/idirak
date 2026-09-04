import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aether New Tab Privacy Policy",
  description:
    "Privacy policy for the Aether New Tab browser extension in English, Japanese, and Uyghur.",
  alternates: { canonical: absoluteUrl("/privacy/aether-newtab") },
  openGraph: {
    title: "Aether New Tab Privacy Policy",
    description:
      "How the Aether New Tab extension handles local data, permissions, and third-party services.",
    url: absoluteUrl("/privacy/aether-newtab"),
  },
};

export default function AetherPrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
