import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import type { Metadata } from "next";
import { pageSocialMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WorkspaceShell from "@/components/workspace/WorkspaceShell";

export const metadata: Metadata = {
  title: "Workspace — Uyghur AI Command Center",
  description:
    "Launch and organize Idirak chat, translation, OCR, speech, learning, and knowledge tools from one bilingual Uyghur AI workspace.",
  alternates: {
    canonical: "/workspace",
  },
  ...pageSocialMetadata(
    "Idirak Workspace",
    "Launch and organize Idirak chat, translation, OCR, speech, learning, and knowledge tools from one bilingual Uyghur AI workspace.",
    "/workspace",
  ),
};

export default function WorkspacePage() {
  return (
    <>
      <ServiceWorkerRegister />
      <Header />
      <main>
        <WorkspaceShell />
      </main>
      <Footer />
    </>
  );
}
