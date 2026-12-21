import type { Locale } from "@/data";
import { FOCUS } from "@/components/home/parts";

const SKIP: Record<Locale, string> = { en: "Skip to content", ar: "تخطَّ إلى المحتوى" };

/** First focusable element on every page: jumps past the fixed nav to `<main id="main">`. */
export function SkipLink({ locale }: { locale: Locale }) {
  return (
    <a
      href="#main"
      className={`sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:bg-ground focus:px-5 focus:font-mono focus:text-sm focus:text-field ${FOCUS}`}
    >
      {SKIP[locale]}
    </a>
  );
}
