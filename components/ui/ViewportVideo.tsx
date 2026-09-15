"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";
import { bindViewportVideo } from "@/lib/viewport-video";

type ViewportVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  | "src"
  | "poster"
  | "autoPlay"
  | "preload"
  | "controls"
  | "disablePictureInPicture"
  | "disableRemotePlayback"
  | "children"
> & { src: string; poster: string };

export default function ViewportVideo({ src, ...props }: ViewportVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) return bindViewportVideo(ref.current, src);
  }, [src]);

  // Previews are decorative loops, so no native control chrome is exposed.
  return (
    <video
      {...props}
      ref={ref}
      preload="none"
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
    />
  );
}
