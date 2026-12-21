import type { ReactNode } from "react";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

export { FOCUS };

/** The page column: 1440px max, fluid side padding. */
export const WRAP = "mx-auto w-full max-w-[1440px] px-[clamp(18px,4vw,56px)]";

/** Expanded display type (Arabic display face on /ar), see poster.css. */
export const DISPLAY = "poster-x";

/** True for links that leave the site. */
export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Marks a block for the scroll reveal in Reveal.tsx. */
export const RV = "poster-rv";

/**
 * A link styled as the poster's button: 50px tall, 2px border in the current
 * colour. `solid` fills it with signal. Opens in a new tab when `newTab` (the
 * screen-reader note) is given.
 */
export function PosterButton({
  href,
  children,
  solid = false,
  newTab,
  hrefLang,
  className = "",
}: {
  href: string;
  children: ReactNode;
  solid?: boolean;
  newTab?: string;
  hrefLang?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`poster-btn inline-flex min-h-[50px] max-w-full items-center gap-2.5 border-2 px-6 py-2 text-[15px] font-bold leading-tight no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-signal ${
        solid ? "border-signal bg-signal text-ground" : "border-current"
      } ${className}`.trim()}
    >
      {children}
      {newTab ? <span className="sr-only"> {newTab}</span> : null}
    </a>
  );
}

/** Section head: a giant title and a short line beside it. */
export function SectionHead({
  id,
  title,
  sub,
  subClassName = "text-[#9a9a94]",
}: {
  id: string;
  title: ReactNode;
  sub?: ReactNode;
  subClassName?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 pb-[clamp(36px,4vw,56px)] pt-[clamp(96px,12vw,180px)]">
      <h2 id={id} className={`${DISPLAY} ${RV} m-0 text-[clamp(38px,12.4vw,52px)] min-[578px]:text-[clamp(52px,9vw,150px)]`}>
        {title}
      </h2>
      {sub ? <p className={`${RV} m-0 max-w-[24em] text-[17px] ${subClassName}`}>{sub}</p> : null}
    </div>
  );
}
