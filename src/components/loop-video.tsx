"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A muted looping video that plays only while on screen, stays still under
 * reduced motion, and carries a visible pause control.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) userPaused.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }

  return (
    <div className={`relative shrink-0 ${className ?? ""}`}>
      <video
        ref={ref}
        className="size-full bg-paper-deep object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <button
        type="button"
        onClick={toggle}
        className="video-toggle absolute right-3 bottom-3 min-h-11 px-4 text-sm"
        aria-label={paused ? `Play: ${label}` : `Pause: ${label}`}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
