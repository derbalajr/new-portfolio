import Image from "next/image";
import type { Content } from "@/data";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { Kicker } from "./parts";

/**
 * Interim "Let's talk" block, reading the new `talk` content. Task 2 of the
 * poster redesign replaces this component.
 */
export function WorkWithMe({
  talk,
  portrait,
  newTab,
}: {
  talk: Content["talk"];
  portrait: Content["hero"]["portrait"];
  newTab: string;
}) {
  return (
    <section
      id="work-with-me"
      aria-labelledby="work-with-me-heading"
      className="scroll-mt-4 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>{talk.heading}</Kicker>
            <h2
              id="work-with-me-heading"
              className="mt-4 font-display text-[clamp(28px,4.4vw,56px)] font-extrabold leading-[1.02] font-expanded"
            >
              {talk.heading}
            </h2>
            <DoubledRule className="mt-6 w-24" />
          </div>
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            sizes="160px"
            className="h-auto w-32 border border-line contrast-125 grayscale md:w-40"
          />
        </div>
        <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-mute">{talk.body}</p>
        <div id="work-with-me-role" className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={talk.email.link} variant="signal">
            {talk.email.text}
          </ButtonLink>
          <ButtonLink href={talk.cv.link} variant="outline" hrefLang={talk.cv.hrefLang}>
            {talk.cv.text}
          </ButtonLink>
          <ButtonLink href={talk.linkedin.link} variant="outline" target="_blank">
            {talk.linkedin.text}
            <span className="sr-only"> {newTab}</span>
          </ButtonLink>
          <ButtonLink href={talk.upwork.link} variant="outline" target="_blank">
            {talk.upwork.text}
            <span className="sr-only"> {newTab}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
