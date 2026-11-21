"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/**
 * Cookie-free page view counts (Vercel Web Analytics). The query string is
 * dropped before anything is sent: search pages put the visitor's search
 * words there, and those are not ours to keep.
 */
function withoutQuery(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url);
  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={withoutQuery} />;
}
