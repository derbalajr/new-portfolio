"use client";

import { useEffect } from "react";

/**
 * Scroll reveal for every `.poster-rv` block. The server HTML shows all
 * content; this only marks the document (`html.poster-js`) once it runs, and
 * not at all under prefers-reduced-motion. Blocks already on screen are
 * revealed before the mark goes on, so nothing above the fold blinks out.
 */
export function Reveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(".poster-rv"));
    const fold = window.innerHeight;
    const pending = blocks.filter((el) => {
      if (el.getBoundingClientRect().top < fold) {
        el.classList.add("is-in");
        return false;
      }
      return true;
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    root.classList.add("poster-js");

    return () => {
      io.disconnect();
      root.classList.remove("poster-js");
    };
  }, []);

  return null;
}
