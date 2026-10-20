"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";
import { bindLazyPoster, bindViewportVideo } from "@/lib/viewport-video";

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

export default function ViewportVideo({ src, poster, ...props }: ViewportVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) return bindViewportVideo(ref.current, src);
  }, [src]);

  // Not rendered as an attribute: that would download every poster up front.
  useEffect(() => {
    if (ref.current) return bindLazyPoster(ref.current, poster);
  }, [poster]);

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
