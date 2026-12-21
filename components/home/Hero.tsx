import Image from "next/image";
import type { Content } from "@/data";
import { DISPLAY, PosterButton } from "./parts";

/**
 * Full-height poster: the claim set in two giant lines with a signal full
 * stop, the masked portrait, then the intro and the two ways in. On wide
 * screens the portrait sits behind the claim; up to 760px it is a block of
 * its own above the claim that takes whatever height the screen has left, so
 * the first screen has no empty band and no text over the face.
 * The accessible h1 is the full headline; the visual lines are hidden from
 * assistive tech.
 */
export function Hero({ hero }: { hero: Content["hero"] }) {
  // The last word gets the second line and the full stop, drawn as a square:
  // "Can’t fail." → ["Can’t", "fail"], "لا مجال للفشل." → ["لا مجال", "للفشل"].
  const words = hero.claim.replace(/[.。]\s*$/, "").split(/\s+/);
  const lines = [words.slice(0, -1).join(" "), words[words.length - 1]].filter(
    Boolean,
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-[clamp(28px,5vw,64px)] pt-[76px] min-[761px]:pt-[96px]"
    >
      <div
        data-testid="hero-portrait"
        className="pointer-events-none relative min-h-[240px] w-full flex-1 min-[761px]:absolute min-[761px]:bottom-0 min-[761px]:end-[clamp(0px,5vw,90px)] min-[761px]:h-[92%] min-[761px]:w-[min(48%,620px)] min-[761px]:flex-none"
      >
        {/* Phones: a portrait-shaped frame, centred, as tall as the space
            left. A full-width frame turned short screens into a strip from
            the scalp to the nose; this one always holds head to beard. */}
        {/* Centred with flex, not a transform: a transform would isolate the
            portrait's blend from the page behind it. */}
        <div className="absolute inset-0 flex justify-center">
          <div
            data-testid="hero-portrait-frame"
            className="relative aspect-[9/10] h-full max-w-full min-[761px]:aspect-auto min-[761px]:w-full"
          >
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              fill
              sizes="(max-width: 760px) 90vw, 620px"
              loading="eager"
              fetchPriority="high"
              className="poster-portrait object-cover object-[50%_6%] min-[761px]:object-[50%_12%]"
            />
          </div>
        </div>
      </div>
      {/* Not full width: as in the mockup, the block centres and shrinks to its content. */}
      <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(18px,4vw,56px)] min-[761px]:w-auto">
        <h1
          id="hero-heading"
          className={`${DISPLAY} poster-hero relative m-0 text-[clamp(88px,18.5vw,330px)] max-[760px]:text-[25vw]`}
        >
          <span className="sr-only">{hero.srHeadline}</span>
          <span aria-hidden="true" className="block">
            {lines.map((line, i) => (
              <span key={line} className="poster-line">
                {/* nowrap: the full stop never drops to a line of its own. */}
                <span className="whitespace-nowrap">
                  {line}
                  {i === lines.length - 1 ? (
                    <span className="poster-dot" />
                  ) : null}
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
            <PosterButton
              href={hero.cta.secondary.link}
              hrefLang={hero.cta.secondary.hrefLang}
            >
              {hero.cta.secondary.text}
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  );
}
