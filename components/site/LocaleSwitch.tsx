import type { Content } from "@/data";
import { FOCUS } from "@/components/home/parts";

/** Link to the same page in the other language. */
export function LocaleSwitch({ nav }: { nav: Content["ui"]["nav"] }) {
  return (
    <a
      href={nav.switchHref}
      hrefLang={nav.switchLang}
      lang={nav.switchLang}
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm text-mute transition-colors hover:text-field motion-reduce:transition-none ${FOCUS}`}
    >
      {nav.switchLabel}
    </a>
  );
}
