"use client";

import { useState } from "react";

interface VideoSkeletonProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
}

export default function VideoSkeleton({
  src,
  className = "",
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
}: VideoSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">
      {/* Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-n-7 animate-pulse rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-n-7 via-n-6 to-n-7 animate-shimmer" />
        </div>
      )}

      {/* Video */}
      <video
        src={src}
        className={`${className} ${isLoaded ? "opacity-100" : "opacity-0"} transition-opacity duration-500`}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        onLoadedData={() => setIsLoaded(true)}
      />
    </div>
  );
}
