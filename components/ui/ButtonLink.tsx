import type { ReactNode } from "react";

const VARIANTS = {
  signal: "bg-signal text-ground hover:bg-field",
  outline: "border border-line text-field hover:border-field",
} as const;

/**
 * A link styled as a button, with a 44px minimum touch target. Long labels
 * (the Arabic CTAs) wrap inside the button rather than overflowing it. A link
 * that opens a new tab always carries rel="noopener noreferrer".
 */
export function ButtonLink({
  href,
  variant,
  children,
  target,
  rel,
  hrefLang,
  className = "",
}: {
  href: string;
  variant: keyof typeof VARIANTS;
  children: ReactNode;
  target?: "_blank";
  rel?: string;
  hrefLang?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
      hrefLang={hrefLang}
      className={`inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 px-5 py-2.5 text-center font-mono text-sm uppercase leading-snug tracking-[0.12em] transition-colors rtl:tracking-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transition-none ${VARIANTS[variant]} ${className}`.trim()}
    >
      {children}
    </a>
  );
}
