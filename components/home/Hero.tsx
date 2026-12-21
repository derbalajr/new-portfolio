import Image from "next/image";
import type { Content } from "@/data";
import { DISPLAY, PosterButton } from "./parts";

/**
 * Full-height poster: the claim set in two giant lines with a signal full
 * stop, the masked portrait behind it, then the intro and the two ways in.
 * The accessible h1 is the full headline; the visual lines are hidden from
 * assistive tech.
 */
export function Hero({ hero }: { hero: Content["hero"] }) {
  // "Can’t fail." → ["Can’t", "fail"]; the full stop is drawn as a square.
  const words = hero.claim.replace(/[.。]\s*$/, "").split(/\s+/);
  const lines = [words[0], words.slice(1).join(" ")].filter(Boolean);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-[clamp(32px,5vw,64px)] pt-[96px]"
    >
      <div className="pointer-events-none absolute bottom-0 end-0 h-[64%] w-[88%] opacity-60 min-[761px]:end-[clamp(0px,5vw,90px)] min-[761px]:h-[92%] min-[761px]:w-[min(48%,620px)] min-[761px]:opacity-100">
        <Image
          src={hero.portrait.src}
          alt={hero.portrait.alt}
          fill
          sizes="(max-width: 760px) 88vw, 620px"
          loading="eager"
          fetchPriority="high"
          className="poster-portrait object-cover object-[50%_12%]"
        />
      </div>
      {/* Not full width: as in the mockup, the block centres and shrinks to its content. */}
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)]">
        <h1 id="hero-heading" className={`${DISPLAY} relative m-0 text-[clamp(88px,18.5vw,330px)]`}>
          <span className="sr-only">{hero.srHeadline}</span>
          <span aria-hidden="true" className="block">
            {lines.map((line, i) => (
              <span key={line} className="poster-line">
                <span>
                  {line}
                  {i === lines.length - 1 ? <span className="poster-dot" /> : null}
                </span>
              </span>
            ))}
          </span>
        </h1>
        <div className="relative mt-[clamp(24px,3vw,40px)] flex flex-wrap items-end justify-between gap-7 border-t border-[#262626] pt-6">
          <p className="m-0 max-w-[28em] text-[clamp(18px,1.6vw,24px)] leading-[1.4]">
            <b className="font-bold">{hero.name}</b>
            {hero.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <PosterButton href={hero.cta.primary.link} solid>
              {hero.cta.primary.text} <span aria-hidden="true">↓</span>
            </PosterButton>
            <PosterButton href={hero.cta.secondary.link} hrefLang={hero.cta.secondary.hrefLang}>
              {hero.cta.secondary.text}
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  );
}
