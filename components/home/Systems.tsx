import type { Content, Locale } from "@/data";
import { projectsByTier } from "@/data/selectors";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { Kicker } from "./parts";
import { CraftRow, LeadCard, SupportingCard } from "./SystemCard";

const groupHeading = "font-mono text-xs uppercase tracking-[0.16em] text-mute rtl:tracking-normal";

/** The work, in inventory order: lead case studies, supporting cards, craft list. */
export function Systems({
  locale,
  systems,
  ui,
}: {
  locale: Locale;
  systems: Content["systems"];
  ui: Content["ui"];
}) {
  const base = locale === "ar" ? "/ar" : "";
  return (
    <section id="systems" aria-labelledby="systems-heading" className="scroll-mt-4">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Kicker>{systems.kicker}</Kicker>
        <h2
          id="systems-heading"
          className="mt-4 max-w-[22ch] font-display text-[clamp(28px,4.4vw,56px)] font-extrabold leading-[1.02] font-expanded"
        >
          {systems.heading}
        </h2>
        <DoubledRule className="mt-6 w-24" />

        <h3 className={`mt-14 ${groupHeading}`}>{systems.leadHeading}</h3>
        <div className="mt-6 grid gap-6">
          {projectsByTier(locale, "lead").map((p) => (
            <LeadCard key={p.slug} project={p} ui={ui} href={`${base}/work/${p.slug}`} />
          ))}
        </div>

        <h3 className={`mt-20 ${groupHeading}`}>{systems.supportingHeading}</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projectsByTier(locale, "supporting").map((p) => (
            <li key={p.slug}>
              <SupportingCard project={p} ui={ui} />
            </li>
          ))}
        </ul>

        <h3 className={`mt-20 ${groupHeading}`}>{systems.craftHeading}</h3>
        <ul className="mt-4 border-t border-line">
          {projectsByTier(locale, "craft").map((p) => (
            <CraftRow key={p.slug} project={p} ui={ui} />
          ))}
        </ul>
      </div>
    </section>
  );
}
