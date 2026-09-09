"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";
import { bindViewportVideo } from "@/lib/viewport-video";

type ViewportVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "src" | "poster" | "autoPlay" | "preload" | "controls" | "children"
> & { src: string; poster: string };

export default function ViewportVideo({ src, ...props }: ViewportVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) return bindViewportVideo(ref.current, src);
  }, [src]);

  return <video {...props} ref={ref} preload="none" controls playsInline />;
}
