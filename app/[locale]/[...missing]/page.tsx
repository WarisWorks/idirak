import { notFound } from "next/navigation";

/**
 * A URL that matches no page still belongs to a language (the proxy rewrites
 * it under app/[locale] like any other), so it lands here and shows the
 * site's own 404 inside the root layout instead of Next's bare default.
 */
export default function MissingPage() {
  notFound();
}
