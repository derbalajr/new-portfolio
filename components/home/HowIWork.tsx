import type { Content } from "@/data";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { Kicker, TextLink } from "./parts";

/** The loop: spec, plan, test first, review — and the public plugin that runs it. */
export function HowIWork({
  howIWork,
  newTab,
}: {
  howIWork: Content["howIWork"];
  newTab: string;
}) {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="scroll-mt-4 border-t border-line"
    >
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <Kicker>{howIWork.kicker}</Kicker>
          <h2
            id="how-i-work-heading"
            className="mt-4 max-w-[18ch] font-display text-[clamp(28px,4.4vw,56px)] font-extrabold leading-[1.02] font-expanded"
          >
            {howIWork.heading}
          </h2>
          <DoubledRule className="mt-6 w-24" />
        </div>
        <div className="flex flex-col gap-5">
          {howIWork.steps.map((step) => (
            <p key={step.name} className="max-w-[60ch] text-lg leading-relaxed text-mute">
              <strong className="text-field">{step.name}.</strong> {step.body}
            </p>
          ))}
          <TextLink href={howIWork.link.href} newTab={newTab} hrefLang="en">
            <span dir="ltr">{howIWork.link.label}</span> <span aria-hidden="true">↗</span>
          </TextLink>
        </div>
      </div>
    </section>
  );
}
