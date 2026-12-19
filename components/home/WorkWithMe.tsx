import Image from "next/image";
import type { Content } from "@/data";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { Kicker, TextLink } from "./parts";

const h3 =
  "font-display text-2xl font-extrabold leading-tight font-expanded md:text-3xl";
const h4 = "font-mono text-xs uppercase tracking-[0.16em] text-mute rtl:tracking-normal";

/** Two equal ways in: a role (CV, path, stack) or a project (Giantrex, Upwork). */
export function WorkWithMe({
  workWithMe,
  roles,
  skills,
  portrait,
  newTab,
}: {
  workWithMe: Content["workWithMe"];
  roles: Content["roles"];
  skills: Content["skills"];
  portrait: Content["hero"]["portrait"];
  newTab: string;
}) {
  const { role, project } = workWithMe;
  return (
    <section
      id="work-with-me"
      aria-labelledby="work-with-me-heading"
      className="scroll-mt-4 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>{workWithMe.kicker}</Kicker>
            <h2
              id="work-with-me-heading"
              className="mt-4 font-display text-[clamp(28px,4.4vw,56px)] font-extrabold leading-[1.02] font-expanded"
            >
              {workWithMe.heading}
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

        <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-2">
          <article
            id="work-with-me-role"
            aria-labelledby="work-with-me-role-heading"
            className="flex scroll-mt-4 flex-col gap-6 bg-ground p-6 md:p-10"
          >
            <h3 id="work-with-me-role-heading" className={h3}>
              {role.heading}
            </h3>
            <p className="max-w-[52ch] text-lg leading-relaxed text-mute">{role.body}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={role.cv.link} variant="signal" hrefLang={role.cv.hrefLang}>
                {role.cv.text}
              </ButtonLink>
              <ButtonLink href={role.linkedin.link} variant="outline" target="_blank">
                {role.linkedin.text}
                <span className="sr-only"> {newTab}</span>
              </ButtonLink>
            </div>

            <h4 className={`mt-4 ${h4}`}>{role.pathHeading}</h4>
            <ol className="border-t border-line">
              {roles.map((r) => (
                <li
                  key={`${r.company}-${r.period}`}
                  className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
                >
                  <span className="font-mono text-xs leading-6 text-mute" dir="ltr">
                    {r.period}
                  </span>
                  <span className="text-sm leading-6">
                    <span className="font-semibold">{r.title}</span>
                    <span className="text-mute"> · {r.company}</span>
                  </span>
                </li>
              ))}
            </ol>

            <h4 className={`mt-4 ${h4}`}>{role.skillsHeading}</h4>
            <dl className="grid gap-3">
              {skills.map((g) => (
                <div key={g.title} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-mono text-xs leading-6 text-mute">{g.title}</dt>
                  <dd className="text-sm leading-6" dir="ltr">
                    {g.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <article
            id="work-with-me-project"
            aria-labelledby="work-with-me-project-heading"
            className="flex scroll-mt-4 flex-col gap-6 bg-ground p-6 md:p-10"
          >
            <h3 id="work-with-me-project-heading" className={h3}>
              {project.heading}
            </h3>
            <p className="max-w-[52ch] text-lg leading-relaxed text-mute">{project.body}</p>

            <div className="border border-line p-6">
              <h4 className="font-display text-xl font-extrabold font-expanded">Giantrex</h4>
              <p className="mt-2 text-sm text-mute">{project.giantrex.tagline}</p>
              <ul className="mt-5 grid gap-4">
                {project.giantrex.practices.map((p) => (
                  <li key={p.name}>
                    <p className="font-semibold">{p.name}</p>
                    <p className="mt-1 text-sm text-mute">{p.detail}</p>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={project.giantrex.href}
                variant="outline"
                target="_blank"
                className="mt-6"
              >
                {project.giantrex.label}
                <span className="sr-only"> {newTab}</span>
              </ButtonLink>
            </div>

            <TextLink href={project.upwork.href} newTab={newTab}>
              {project.upwork.label} <span aria-hidden="true">↗</span>
            </TextLink>
          </article>
        </div>
      </div>
    </section>
  );
}
