import type { ReactNode } from "react";

/** Mono section kicker, e.g. `SYSTEMS`. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.16em] text-mute rtl:tracking-normal">{children}</p>
  );
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

/**
 * An inline text link with a 44px touch target. External links open in a new
 * tab with rel="noopener noreferrer" and say so to screen readers.
 */
export function TextLink({
  href,
  children,
  newTab,
  hrefLang,
  className = "",
}: {
  href: string;
  children: ReactNode;
  /** Screen-reader note, e.g. "(opens in new tab)". Set only for external links. */
  newTab?: string;
  hrefLang?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-[44px] items-center gap-1.5 font-mono text-sm text-field underline decoration-line underline-offset-4 transition-colors hover:decoration-field motion-reduce:transition-none ${FOCUS} ${className}`.trim()}
    >
      {children}
      {newTab ? <span className="sr-only"> {newTab}</span> : null}
    </a>
  );
}

export { FOCUS };

/** True for links that leave the site. */
export const isExternal = (href: string) => /^https?:\/\//.test(href);
