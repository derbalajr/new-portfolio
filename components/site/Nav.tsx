"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Content } from "@/data";
import { Mark } from "@/components/brand/Mark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FOCUS } from "@/components/home/parts";
import { LocaleSwitch } from "./LocaleSwitch";

/**
 * Site header: mark, section links, language switch, CTA. Below `lg` the
 * section links fold into a disclosure menu.
 */
export function Nav({
  nav,
  ui,
  home,
}: {
  nav: Content["nav"];
  ui: Content["ui"]["nav"];
  home: string;
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = `inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.14em] text-mute rtl:tracking-normal transition-colors hover:text-field motion-reduce:transition-none ${FOCUS}`;

  return (
    <header className="relative z-20 border-b border-line">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 md:px-10">
        <a
          href={home}
          className={`inline-flex min-h-[44px] items-center gap-3 ${FOCUS}`}
        >
          <Mark size={48} tone="field" light />
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.04em] font-expanded">
            {ui.brand}
          </span>
        </a>

        <nav aria-label={ui.siteMenu} className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.items.map((item) => (
              <li key={item.link}>
                <a href={item.link} className={linkClass}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitch nav={ui} />
          <ButtonLink href={nav.cta.link} variant="outline" className="hidden lg:inline-flex">
            {nav.cta.text}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? ui.closeMenu : ui.openMenu}
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex h-11 w-11 items-center justify-center border border-line text-field lg:hidden ${FOCUS}`}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label={ui.siteMenu}
        hidden={!open}
        className="border-t border-line bg-ground lg:hidden"
      >
        <ul className="flex flex-col px-5 py-2 md:px-10">
          {nav.items.map((item) => (
            <li key={item.link} className="border-b border-line last:border-b-0">
              <a href={item.link} onClick={() => setOpen(false)} className={`${linkClass} w-full`}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
