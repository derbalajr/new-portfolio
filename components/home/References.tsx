import type { Content, Locale } from "@/data";
import { RV, SectionHead, WRAP } from "./parts";

/** The featured testimonials, verbatim, each under a big signal quote mark. */
export function References({
  locale,
  section,
  testimonials,
}: {
  locale: Locale;
  section: Content["testimonialsSection"];
  testimonials: Content["testimonials"];
}) {
  const featured = testimonials.filter((t) => t.featured);
  const mark = locale === "ar" ? "«" : "“";
  return (
    <section id="references" aria-labelledby="references-heading" className="scroll-mt-[72px]">
      <div className={WRAP}>
        <SectionHead
          id="references-heading"
          title={section.heading}
          sub={section.note || undefined}
        />
        <div className="grid gap-[clamp(56px,7vw,100px)] pb-[clamp(40px,6vw,80px)]">
          {featured.map((t) => (
            <figure
              key={t.name}
              className={`${RV} m-0 grid grid-cols-1 min-[701px]:grid-cols-[minmax(0,120px)_minmax(0,1fr)] min-[701px]:gap-6`}
            >
              <span
                aria-hidden="true"
                className="text-[clamp(90px,10vw,180px)] font-black leading-[0.7] text-signal"
              >
                {mark}
              </span>
              <div>
                <blockquote className="m-0">
                  <p className="m-0 mb-6 text-[clamp(26px,3.2vw,48px)] font-semibold leading-[1.14] tracking-[-0.015em]">
                    {t.quote}
                  </p>
                </blockquote>
                <figcaption className="text-base text-[#9a9a94]">
                  <b className="text-field">{t.name}</b> · {t.title}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
