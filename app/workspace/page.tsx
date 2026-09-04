import type { Metadata } from "next";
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
  openGraph: {
    title: "Idirak Workspace",
    description:
      "One intelligent starting point for the Idirak Uyghur AI ecosystem.",
    url: "/workspace",
  },
};

export default function WorkspacePage() {
  return (
    <>
      <Header />
      <main>
        <WorkspaceShell />
      </main>
      <Footer />
    </>
  );
}
