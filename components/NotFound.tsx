import { getContent, type Locale } from "@/data";
import { Mark } from "./brand/Mark";
import { ButtonLink } from "./ui/ButtonLink";
import { DoubledRule } from "./ui/DoubledRule";

export default function NotFound({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const t = c.ui.notFound;

  return (
    <main className="flex min-h-[100svh] items-center bg-ground px-5 text-field md:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <Mark size={96} tone="field" />
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-mute">404</p>
        <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(32px,7vw,72px)] font-extrabold leading-[1.02] font-expanded">
          {t.title}
        </h1>
        <DoubledRule className="mt-6 w-24" />
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mute">{t.body}</p>
        <ButtonLink href={locale === "ar" ? "/ar" : "/"} variant="outline" className="mt-8">
          {t.cta}
        </ButtonLink>
      </div>
    </main>
  );
}
