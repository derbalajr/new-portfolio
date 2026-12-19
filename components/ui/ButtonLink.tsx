import type { ReactNode } from "react";

const VARIANTS = {
  signal: "bg-signal text-ground hover:bg-field",
  outline: "border border-line text-field hover:border-field",
} as const;

/** A link styled as a button, with a 44px minimum touch target. */
export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant: keyof typeof VARIANTS;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 px-5 font-mono text-sm uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transition-none ${VARIANTS[variant]}`}
    >
      {children}
    </a>
  );
}
