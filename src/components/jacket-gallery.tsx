"use client";

import Image from "next/image";
import {
  ViewTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Jacket } from "@/data/jackets";

/** Product gallery: tap any photo for a full-screen, swipeable view. */
export function JacketGallery({ jacket }: { jacket: Jacket }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = jacket.shots.length;

  const go = useCallback(
    (i: number) => {
      const t = track.current;
      if (!t) return;
      const next = Math.max(0, Math.min(count - 1, i));
      t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
    },
    [count],
  );

  function open(i: number) {
    dialog.current?.showModal();
    setIndex(i);
    requestAnimationFrame(() => {
      const t = track.current;
      if (t) t.scrollTo({ left: i * t.clientWidth, behavior: "instant" });
    });
  }

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    function onKey(e: KeyboardEvent) {
      if (!d?.open) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  function onScroll() {
    const t = track.current;
    if (t) setIndex(Math.round(t.scrollLeft / t.clientWidth));
  }

  return (
    <>
      {(() => {
        const frame = (i: number) => {
          const shot = jacket.shots[i];
          return (
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`View larger: ${shot.alt}`}
              className="zoomable relative block aspect-[3/4] w-full overflow-hidden bg-paper"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                placeholder="blur"
                preload={i === 0}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes={
                  i === 0
                    ? "(min-width: 768px) 58vw, 100vw"
                    : rest > 2
                      ? "(min-width: 768px) 19vw, 100vw"
                      : "(min-width: 768px) 29vw, 100vw"
                }
                className="object-cover"
              />
            </button>
          );
        };
        const rest = count - 1;
        return (
          <>
            <div
              className="gallery-strip -mx-[var(--gutter)] flex gap-3 overflow-x-auto px-[var(--gutter)] md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0"
              aria-label={`${jacket.name} photos`}
            >
              <ViewTransition
                name={`jacket-${jacket.slug}`}
                share="morph"
                default="none"
              >
                <div className="w-[84%] shrink-0 md:w-auto">{frame(0)}</div>
              </ViewTransition>
              {rest > 0 && (
                <div
                  className={`contents md:grid md:gap-4 ${rest === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
                >
                  {jacket.shots.slice(1).map((shot, j) => (
                    <div key={shot.alt} className="w-[84%] shrink-0 md:w-auto">
                      {frame(j + 1)}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <p className="mt-3 text-sm text-ink-soft md:hidden">
              {count} photos. Swipe for more, tap to enlarge.
            </p>
          </>
        );
      })()}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${jacket.name} photos`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-[var(--gutter)] py-4">
            <p className="text-sm" aria-live="polite">
              <span className="display name-italic text-lg">{jacket.name}</span>
              <span className="ml-3 text-paper/70">
                {index + 1} of {count}
              </span>
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="btn btn-ghost-light min-h-11 px-5"
              autoFocus
            >
              Close
            </button>
          </div>
          <div
            ref={track}
            onScroll={onScroll}
            className="lightbox-track flex min-h-0 flex-1 overflow-x-auto"
          >
            {jacket.shots.map((shot) => (
              <div key={shot.alt} className="relative h-full w-full shrink-0">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="100vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 py-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              className="btn btn-ghost-light min-h-11 px-5"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === count - 1}
              className="btn btn-ghost-light min-h-11 px-5"
            >
              Next
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
