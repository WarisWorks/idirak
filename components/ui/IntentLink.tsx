"use client";

import Link from "next/link";
import { usePrefetchEnabled } from "./SiteLink";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";

// Delay until the pointer settles. Never warm a third-party tool or every
// card in a long grid. Keyboard users get the same treatment on focus.
export default function IntentLink(props: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const enabled = usePrefetchEnabled();
  const timer = useRef<number | undefined>(undefined);
  function cancel() {
    window.clearTimeout(timer.current);
  }
  useEffect(() => cancel, [props.href, enabled]);
  function warm() {
    cancel();
    if (!enabled || !/^\/(?!\/)/.test(props.href)) return;
    timer.current = window.setTimeout(() => router.prefetch(props.href), 140);
  }
  return <Link {...props} prefetch={false} onMouseEnter={warm} onMouseLeave={cancel} onFocus={warm} onBlur={cancel} />;
}
