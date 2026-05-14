"use client";

import Script from "next/script";

export default function BmcWidget() {
  return (
    <>
      <Script
        src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js"
        data-name="BMC-Widget"
        data-cfasync="false"
        data-id="uyghurai"
        data-description="Support me on Buy me a coffee!"
        data-message="قوللىغانلىرىڭىزغا رەھمەت! Thanks for your support!"
        data-color="#00b9fe"
        data-position="Right"
        data-x_margin="18"
        data-y_margin="18"
        strategy="afterInteractive"
      />
    </>
  );
}
