import type { Content } from "@/data";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { Kicker } from "./parts";

/** Every testimonial, static. */
export function References({
  section,
  testimonials,
}: {
  section: Content["testimonialsSection"];
  testimonials: Content["testimonials"];
}) {
  return (
    <section
      id="references"
      aria-labelledby="references-heading"
      className="scroll-mt-4 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Kicker>{section.kicker}</Kicker>
        <h2
          id="references-heading"
          className="mt-4 font-display text-[clamp(28px,4.4vw,56px)] font-extrabold leading-[1.02] font-expanded"
        >
          {section.heading}
        </h2>
        <DoubledRule className="mt-6 w-24" />
        {section.note ? <p className="mt-6 text-sm text-mute">{section.note}</p> : null}
        <ul className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} className="bg-ground p-6 md:p-10">
              <figure className="flex h-full flex-col gap-6">
                <blockquote className="text-lg leading-relaxed">
                  <p className="quote-marks">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 flex-none items-center justify-center border border-line font-mono text-xs"
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block font-mono text-xs text-mute">{t.title}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
