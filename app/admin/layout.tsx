import type { Metadata, Viewport } from "next";
import "./admin.css";

/**
 * The admin dashboard has its own root layout: it is not a localized public
 * page (proxy.ts leaves /admin alone), it is never indexed, and it loads none
 * of the public site's chrome.
 */
export const metadata: Metadata = {
  title: "Idirak Admin",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#0b0b14",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="admin-body">{children}</body>
    </html>
  );
}
