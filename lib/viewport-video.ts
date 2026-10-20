/** Keep video downloads and decoders limited to visible, foreground previews. */
export function bindViewportVideo(video: HTMLVideoElement, src: string) {
  const autoplay = window.matchMedia(
    "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  let visible = false;
  let disposed = false;

  const release = () => {
    if (!video.hasAttribute("src")) return;
    video.pause();
    video.removeAttribute("src");
    // Pausing alone retains the decoded frames and buffered media.
    video.load();
  };

  const sync = () => {
    if (disposed) return;
    if (!visible || document.hidden) {
      release();
      return;
    }

    if (!video.hasAttribute("src")) video.src = src;
    if (autoplay.matches) {
      void video.play().catch(() => {
        // The poster stays in place when autoplay is denied.
      });
    } else {
      video.pause();
    }
  };

  if (!("IntersectionObserver" in window)) {
    // Older browsers load the source once and rely on the loop attribute.
    video.src = src;
    return release;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      // Fast scrolling can batch entering and leaving in one delivery.
      const entry = entries[entries.length - 1];
      if (disposed || !entry) return;
      const nextVisible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      if (visible === nextVisible) return;
      visible = nextVisible;
      sync();
    },
    { threshold: [0, 0.1] },
  );
  observer.observe(video);
  document.addEventListener("visibilitychange", sync);
  autoplay.addEventListener("change", sync);

  return () => {
    disposed = true;
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    autoplay.removeEventListener("change", sync);
    release();
  };
}

/**
 * Browsers fetch a <video poster> as soon as they parse it, however far down
 * the page the video sits, so the homepage's seven previews (about 200 KB)
 * downloaded ahead of its scripts. The poster is set once the video comes
 * within a screen or so of the viewport instead, like a lazy image.
 */
export function bindLazyPoster(video: HTMLVideoElement, poster: string) {
  if (!("IntersectionObserver" in window)) {
    video.poster = poster;
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      video.poster = poster;
      observer.disconnect();
    },
    { rootMargin: "800px 0px" },
  );
  observer.observe(video);
  return () => observer.disconnect();
}
