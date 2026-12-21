import type { Content, Role } from "@/data";
import { GiantrexCredit } from "@/components/brand/GiantrexCredit";
import { RV, SectionHead, WRAP } from "./parts";

const isEducation = (r: Role) => /education|التعليم/i.test(r.type);

/**
 * The line after the title. Usually "company · summary"; where one already
 * says what the other does (Upwork, the degree) only the fuller one shows.
 */
function where(r: Role) {
  const lead = r.company.split(/ · | — /)[0];
  if (r.summary.includes(lead)) return r.summary;
  if (r.company.includes(r.summary)) return r.company;
  return `${r.company} · ${r.summary}`;
}

/** Roles, newest first: period, title, where. Education closes the list. */
export function Experience({
  experience,
  roles,
  newTab,
}: {
  experience: Content["experience"];
  roles: Content["roles"];
  newTab: string;
}) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-[72px]">
      <div className={WRAP}>
        <SectionHead id="experience-heading" title={experience.heading} sub={experience.sub} />
        <ul className="m-0 list-none border-t border-[#262626] p-0">
          {roles.map((r) => {
            const edu = isEducation(r);
            return (
              <li
                key={r.title}
                className={`${RV} grid grid-cols-1 items-baseline gap-1 border-b border-[#262626] py-[clamp(20px,2.2vw,30px)] min-[761px]:grid-cols-[minmax(0,200px)_minmax(0,1.1fr)_minmax(0,1fr)] min-[761px]:gap-x-8 min-[761px]:gap-y-2`}
              >
                <span className="text-[15px] tabular-nums text-[#9a9a94]">{r.period}</span>
                <b
                  className={`poster-x text-[clamp(20px,2vw,30px)] !leading-[1.1] tracking-[-0.015em] ${
                    edu ? "text-signal" : ""
                  }`}
                >
                  {r.title}
                </b>
                <span className="text-[#c9c9c3]">
                  {r.company === "Giantrex" && r.url ? (
                    <>
                      <GiantrexCredit href={r.url} newTab={newTab} /> · {r.summary}
                    </>
                  ) : (
                    where(r)
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
