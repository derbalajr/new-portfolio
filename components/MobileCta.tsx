"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/data";
import { ButtonLink } from "./ui/ButtonLink";

/**
 * The hero's two ways in, pinned inside the thumb zone. Visible once the hero
 * has scrolled away, hidden again over Work with me — leaving it there would
 * cover the very section it points at. Hidden from `lg` up, where the header
 * CTA takes over. Inert while hidden, so its links leave the tab order.
 */
export default function MobileCta({ cta }: { cta: Content["hero"]["cta"] }) {
  const [heroOut, setHeroOut] = useState(false);
  const [targetIn, setTargetIn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const target = document.getElementById("work-with-me");
    if (!hero || !target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroOut(!entry.isIntersecting);
        else setTargetIn(entry.isIntersecting);
      }
    });

    observer.observe(hero);
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const shown = heroOut && !targetIn;

  return (
    <div
      inert={!shown}
      aria-hidden={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ground pb-[calc(0.75rem_+_env(safe-area-inset-bottom))] ps-[max(1.25rem,env(safe-area-inset-left))] pe-[max(1.25rem,env(safe-area-inset-right))] pt-3 transition-[opacity,transform] duration-300 motion-reduce:transition-none lg:hidden ${
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <ButtonLink href={cta.primary.link} variant="signal" className="px-3 text-xs">
          {cta.primary.text}
        </ButtonLink>
        <ButtonLink href={cta.secondary.link} variant="outline" className="px-3 text-xs">
          {cta.secondary.text}
        </ButtonLink>
      </div>
    </div>
  );
}
