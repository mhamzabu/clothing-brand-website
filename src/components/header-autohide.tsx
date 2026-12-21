"use client";

import { useEffect } from "react";

/** Slides the sticky header away while scrolling down, brings it back on scroll up. */
export function HeaderAutohide() {
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    let last = window.scrollY;
    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY;
      const goingDown = y > last + 4;
      const goingUp = y < last - 4;
      const focusInside = header!.contains(document.activeElement);
      if (y < 120 || goingUp || focusInside) header!.dataset.hidden = "false";
      else if (goingDown) header!.dataset.hidden = "true";
      last = y;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
