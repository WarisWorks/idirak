"use client";

import dynamic from "next/dynamic";
import { useVisibleMotion } from "@/lib/use-visible-motion";

function StaticName() {
  return (
    <div className="mx-auto flex w-full min-w-0 max-w-full flex-col items-center text-center">
      <h3 className="mt-4 w-full text-3xl font-semibold tracking-tight text-n-1" dir="ltr">
        Idirak
      </h3>
      <p className="mt-1 min-h-7 w-full font-uyghur text-lg text-color-1" dir="rtl">
        ئىدراك
      </p>
    </div>
  );
}

const AnimatedName = dynamic(() => import("./BilingualBlobNameLoop"), {
  ssr: false,
  loading: StaticName,
});

export default function VisibleNameLoop() {
  const { ref, active } = useVisibleMotion();
  return <div ref={ref}>{active ? <AnimatedName /> : <StaticName />}</div>;
}
