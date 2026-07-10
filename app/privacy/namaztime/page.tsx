import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NamazPrivacy from "./NamazPrivacy";

export const metadata: Metadata = {
  title: "Uyghur Prayer Times Privacy Policy",
  description:
    "Privacy policy for the Uyghur Prayer Times Chrome extension, available in Uyghur and English.",
  alternates: { canonical: "https://idirak.com/privacy/namaztime" },
};

export default function NamazPrivacyPage() {
  return (
    <div className="overflow-hidden pt-[4.75rem] lg:pt-[5.25rem]">
      <Header />
      <main>
        <NamazPrivacy />
      </main>
      <Footer />
    </div>
  );
}
