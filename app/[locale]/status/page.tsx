import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StatusBoard from "@/components/status/StatusBoard";
import { absoluteUrl, pageSocialMetadata } from "@/lib/seo";

const TITLE = "مۇلازىمەت ھالىتى | Idirak Status";
const DESCRIPTION =
  "ئىدراك قوراللىرىنىڭ ھازىرقى ھالىتى، ھەر بەش مىنۇتتا تەكشۈرۈلىدۇ. Live status of every Idirak tool, checked every five minutes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/status") },
  ...pageSocialMetadata(TITLE, DESCRIPTION, "/status"),
};

export default async function StatusPage({ params }: { params: Promise<{ locale: string }> }) {
  const isUy = (await params).locale !== "en";
  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />
      <main className="container max-w-4xl py-14 lg:py-20" dir={isUy ? "rtl" : "ltr"}>
        <h1 className={isUy ? "font-uyghur text-[2rem] font-semibold leading-snug text-n-1 lg:text-[2.75rem]" : "text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]"}>
          {isUy ? "مۇلازىمەت ھالىتى" : "Service status"}
        </h1>
        <p className={isUy ? "mt-4 max-w-2xl font-uyghur text-lg leading-loose text-n-3" : "mt-4 max-w-2xl text-n-3"}>
          {isUy
            ? "ئىدراكنىڭ ھەربىر قورالى ھازىر ئىشلەۋاتامدۇ يوق — بۇ بەت ھەر بەش مىنۇتتا بىر قېتىم ھەممىسىنى تەكشۈرىدۇ."
            : "Is every Idirak tool working right now? This page checks all of them, at most every five minutes."}
        </p>
        <noscript>
          <p className="mt-6 text-n-3">
            {isUy ? "بۇ بەت JavaScript تەلەپ قىلىدۇ." : "This page needs JavaScript."}{" "}
            <Link href="/api/status" prefetch={false} className="text-color-1 underline">/api/status</Link>
          </p>
        </noscript>
        <div className="mt-10">
          <StatusBoard />
        </div>
      </main>
      <Footer />
    </div>
  );
}
