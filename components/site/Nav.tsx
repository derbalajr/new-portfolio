import type { Content } from "@/data";
import { Mark } from "@/components/brand/Mark";
import { FOCUS, WRAP } from "@/components/home/parts";
import { NavScrollState } from "./NavScrollState";

/**
 * Fixed header. Over the hero it inverts whatever it sits on
 * (mix-blend-mode: difference); once the page scrolls past the hero it turns
 * into a translucent ground bar with a backdrop blur (NavScrollState +
 * .poster-nav in poster.css).
 * mark and name, section links, language switch, "Let’s talk". Below 821px
 * the section links drop out; the language switch and the button stay.
 * Under 400px the name is screen-reader only, beside the mark.
 */
export function Nav({
  items,
  cta,
  ui,
  home,
}: {
  items: { name: string; link: string }[];
  cta: { text: string; link: string };
  ui: Content["ui"]["nav"];
  home: string;
}) {
  const link = `inline-flex min-h-[44px] items-center no-underline decoration-2 underline-offset-[6px] hover:underline ${FOCUS}`;
  return (
    <header
      id="site-header"
      className="poster-nav fixed inset-x-0 top-0 z-20 text-white mix-blend-difference ps-[env(safe-area-inset-left)] pe-[env(safe-area-inset-right)]"
    >
      <NavScrollState targetId="site-header" />
      <div className={`${WRAP} flex h-[76px] items-center gap-4 min-[821px]:gap-7`}>
        <a
          href={home}
          className={`poster-x inline-flex min-h-[44px] items-center gap-2.5 text-[15px] !leading-none no-underline ${FOCUS}`}
        >
          <Mark size={40} tone="field" />
          {/* Under 400px the mark stands alone, so the bar stays one line. */}
          <span className="whitespace-nowrap max-[399px]:sr-only">{ui.brand}</span>
        </a>
        <nav aria-label={ui.siteMenu} className="ms-auto text-[15px] font-medium">
          <ul className="m-0 flex list-none items-center gap-7 p-0">
            {items.map((item) => (
              <li key={item.link} className="hidden min-[821px]:block">
                <a href={item.link} className={`${link} whitespace-nowrap`}>
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={ui.switchHref}
                hrefLang={ui.switchLang}
                lang={ui.switchLang}
                className={`${link} whitespace-nowrap`}
              >
                {ui.switchLabel}
              </a>
            </li>
          </ul>
        </nav>
        <a
          href={cta.link}
          className={`poster-btn inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-2 border-current px-4 text-[15px] font-bold no-underline min-[821px]:min-h-[50px] min-[821px]:px-6 ${FOCUS}`}
        >
          {cta.text}
        </a>
      </div>
    </header>
  );
}
