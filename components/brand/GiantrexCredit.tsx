import Image from "next/image";
import "./giantrex-credit.css";

/**
 * The Giantrex credit: optional lead-in ("Built with"), the shaking mark, the
 * shining name and an arrow that appears on hover. Opens giantrex.net in a
 * new tab. Styles and motion in ./giantrex-credit.css, ported from the
 * mockup's giantrex-credit.html; reduced motion stops both animations.
 */
export function GiantrexCredit({
  href,
  prefix,
  newTab,
  className = "",
}: {
  href: string;
  /** Lead-in text, e.g. "Built with". Omit for the bare name. */
  prefix?: string;
  /** Screen-reader note, e.g. "(opens in new tab)". */
  newTab: string;
  className?: string;
}) {
  const name = prefix ? `${prefix} Giantrex` : "Giantrex";
  return (
    <a
      className={`gx-credit lg ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} ${newTab}`}
    >
      {prefix ? <span>{prefix} </span> : null}
      <Image
        className="gx-credit-mark"
        src="/brand/giantrex-mark.png"
        alt=""
        width={18}
        height={12}
        unoptimized
      />
      <span className="gx-credit-name" lang="en">
        Giantrex
      </span>
      <svg
        className="gx-credit-arrow"
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </svg>
    </a>
  );
}
