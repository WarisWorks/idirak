"use client";

import Script from "next/script";

export default function BmcWidget() {
  return (
    <>
      <Script
        src="https://storage.ko-fi.com/cdn/scripts/overlay-widget.js"
        strategy="afterInteractive"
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
