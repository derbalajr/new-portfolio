import type { Content } from "@/data";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Headline, the drawn doubled rule, the proof line and the two ways in. */
export function Hero({ hero }: { hero: Content["hero"] }) {
  return (
    <section id="top" aria-labelledby="hero-heading" className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-28">
        <h1
          id="hero-heading"
          className="max-w-[14ch] font-display text-[clamp(40px,9vw,120px)] font-extrabold leading-[0.92] tracking-[-0.02em] font-expanded"
        >
          {hero.headline}
        </h1>
        <DoubledRule animate className="mt-6 w-[min(360px,60%)] md:mt-8" />
        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-mute md:text-xl">
          {hero.proofLine}
        </p>
        <div className="mt-10 grid max-w-[640px] gap-3 sm:grid-cols-2">
          <ButtonLink href={hero.cta.primary.link} variant="signal">
            {hero.cta.primary.text}
          </ButtonLink>
          <ButtonLink href={hero.cta.secondary.link} variant="outline">
            {hero.cta.secondary.text}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
