"use client";

import { useEffect } from "react";

/**
 * Marks the fixed header `data-scrolled` once the page has scrolled past the
 * hero (#top), or past the first 40px on pages without one. poster.css then
 * swaps the difference blend for a ground-coloured, blurred bar so the nav
 * stays readable over content. The swap is a fade, and an instant switch under
 * reduced motion (poster.css). Renders nothing.
 */
export function NavScrollState({ targetId }: { targetId: string }) {
  useEffect(() => {
    const header = document.getElementById(targetId);
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.getElementById("top");
      const limit = hero ? hero.offsetHeight - header.offsetHeight : 40;
      const scrolled = window.scrollY > Math.max(limit, 0);
      if (scrolled) header.setAttribute("data-scrolled", "");
      else header.removeAttribute("data-scrolled");
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetId]);
  return null;
}
