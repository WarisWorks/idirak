import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NotFoundView from "@/components/ui/NotFoundView";

export const metadata: Metadata = {
  title: "تېپىلمىدى — Page not found",
};

export default function NotFound() {
  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />
      <main>
        <NotFoundView />
      </main>
      <Footer />
    </div>
  );
}
