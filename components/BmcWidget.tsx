"use client";

import Script from "next/script";

export default function BmcWidget() {
  return (
    <>
      <Script
        src="https://storage.ko-fi.com/cdn/scripts/overlay-widget.js"
        // A floating donate button is never the reason someone opened the
        // page, so it waits for idle time instead of competing with hydration.
        strategy="lazyOnload"
        onLoad={() => {
          // @ts-expect-error Ko-fi widget global
          if (typeof kofiWidgetOverlay !== "undefined") {
            // @ts-expect-error Ko-fi widget global
            kofiWidgetOverlay.draw("uyghurAI", {
              type: "floating-chat",
              "floating-chat.donateButton.text": "Support",
              "floating-chat.donateButton.background-color": "#00b9fe",
              "floating-chat.donateButton.text-color": "#fff",
            });
          }
        }}
      />
    </>
  );
}
