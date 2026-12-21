import type { Content, Locale, Project } from "@/data";
import { projectsByTier } from "@/data/selectors";
import { GiantrexCredit } from "@/components/brand/GiantrexCredit";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { DISPLAY, FOCUS, RV, SectionHead, WRAP, isExternal } from "./parts";

type Systems = Content["systems"];
type Ui = Content["ui"];

/** "HOLDING" → "Holding". Status labels stay English in both locales. */
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

function Status({ project, ui }: { project: Project; ui: Ui }) {
  const holding = project.status === "holding";
  return (
    <span lang="en" className="inline-flex items-center gap-2 font-bold text-field">
      <i
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full ${
          holding ? "bg-signal" : "border-2 border-[#9a9a94] bg-transparent"
        }`}
      />
      {sentence(ui.status[project.status])}
    </span>
  );
}

/** One lead system: name and facts on top, the whole screenshot below. */
function ProjectBlock({
  project,
  systems,
  ui,
  href,
  giantrex,
}: {
  project: Project;
  systems: Systems;
  ui: Ui;
  href: string;
  giantrex: string;
}) {
  const isGiantrex = project.venture === "Giantrex";
  // The credit names Giantrex, so the role drops its own " · Giantrex".
  const role = isGiantrex ? project.role.replace(/\s*·\s*Giantrex$/, "") : project.role;
  const long = project.name.length > 14;
  const line = project.team
    ? { label: systems.myPartLabel, text: project.team.part }
    : project.mustNever
      ? { label: systems.mustNeverLabel, text: project.mustNever }
      : undefined;

  return (
    <article
      data-testid="lead-card"
      data-slug={project.slug}
      className="poster-case pb-[clamp(88px,11vw,160px)] first-of-type:pt-[clamp(16px,3vw,40px)]"
    >
      <div className={WRAP}>
        <div
          className={`${RV} mb-[clamp(28px,3.4vw,48px)] grid grid-cols-1 items-end gap-x-14 gap-y-6 min-[861px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]`}
        >
          <h3
            className={`${DISPLAY} m-0 [overflow-wrap:anywhere] ${
              long ? "text-[clamp(40px,5.4vw,92px)]" : "text-[clamp(54px,8.4vw,140px)]"
            }`}
          >
            <a href={href} className={`no-underline ${FOCUS}`}>
              {project.name}
            </a>
          </h3>
          <div>
            {line ? (
              <p className="m-0 mb-[18px] text-[clamp(19px,1.6vw,24px)] font-semibold leading-[1.3]">
                <span className="text-signal">{line.label}</span> {line.text}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5 text-[15px] text-[#c9c9c3]">
              <Status project={project} ui={ui} />
              {project.team ? (
                <span className="border-[1.5px] border-[#c9c9c3] px-2.5 py-0.5 font-semibold text-field">
                  {systems.teamTag}
                </span>
              ) : null}
              <span>
                {role} · {project.period}
              </span>
              {isGiantrex ? (
                <GiantrexCredit href={giantrex} prefix={systems.builtWith} newTab={ui.newTab} />
              ) : null}
            </div>
            <a
              href={href}
              className={`poster-go poster-x mt-[22px] inline-flex gap-2.5 border-b-[3px] border-signal pb-1 !leading-normal no-underline ${FOCUS}`}
            >
              {systems.readCase}
              <span className="sr-only"> — {project.name}</span> <span aria-hidden="true" className="poster-go-arrow poster-arrow">→</span>
            </a>
          </div>
        </div>
        {project.image ? (
          <a href={href} tabIndex={-1} aria-hidden="true" className={`${RV} block no-underline`}>
            <BrowserFrame
              label={project.frameLabel ?? project.name}
              image={project.image}
              className="poster-frame"
            />
          </a>
        ) : null}
      </div>
    </article>
  );
}

/** Names with no Arabic letters: kept whole on one line where they fit. */
const LATIN_ONLY = /^[^\u0600-\u06ff]+$/;

/** A run of names split by slashes; linked where the project has a public URL. */
function NameRun({ projects, newTab }: { projects: Project[]; newTab: string }) {
  return (
    <ul className="poster-x m-0 list-none p-0 text-[clamp(28px,4.2vw,64px)] !leading-[1.08] tracking-[-0.02em] text-[#666661]">
      {projects.map((p, i) => (
        <li key={p.slug} data-testid={`project-${p.slug}`} className="inline">
          {/* One unit per name: the name, then its slash glued on with a
              no-break space, so no line starts with "/". A Latin-only name is
              an inline-block, so it moves to the next line whole rather than
              splitting ("Blue / Banana…"); only a name longer than the whole
              line would wrap, inside its own box, never past the edge. */}
          <span
            data-testid="name-run-unit"
            className={LATIN_ONLY.test(p.name) ? "inline-block max-w-full" : undefined}
          >
            {/* Each name is its own bidi island, so on /ar Latin names keep
                their order and the slashes stay between them. */}
            <bdi data-testid="name-run-item">
              {p.link && isExternal(p.link.href) ? (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`poster-name-link text-[#c9c9c3] ${FOCUS}`}
                >
                  {p.name}
                  <span
                    aria-hidden="true"
                    // inline-block keeps the underline off the arrow. A
                    // Latin name reads LTR inside its bdi even on /ar, so
                    // only an Arabic name gets the mirrored arrow.
                    className={`${
                      LATIN_ONLY.test(p.name) ? "" : "dir-flip"
                    } poster-arrow ms-[0.12em] inline-block align-[0.35em] text-[0.5em] text-signal`}
                  >
                    ↗
                  </span>
                  <span className="sr-only"> {newTab}</span>
                </a>
              ) : (
                p.name
              )}
            </bdi>
            {i < projects.length - 1 ? (
              <span aria-hidden="true" data-testid="name-run-sep" className="text-[#2e2e2c]">
                {"\u00a0/"}
              </span>
            ) : null}
          </span>
          {/* The break between names. */}
          {i < projects.length - 1 ? " " : null}
        </li>
      ))}
    </ul>
  );
}

/** The work: four lead systems, then everything else in two runs of names. */
export function Systems({
  locale,
  systems,
  ui,
  giantrex,
}: {
  locale: Locale;
  systems: Systems;
  ui: Ui;
  giantrex: string;
}) {
  const base = locale === "ar" ? "/ar" : "";
  const rest = [...projectsByTier(locale, "supporting"), ...projectsByTier(locale, "craft")];
  const withGiantrex = rest.filter((p) => p.venture === "Giantrex");
  const other = rest.filter((p) => p.venture !== "Giantrex");
  const groupHead = "m-0 mb-[18px] text-[15px] font-semibold text-[#9a9a94]";

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-[72px]">
      <div className={WRAP}>
        <SectionHead id="work-heading" title={systems.heading} sub={systems.sub} />
      </div>

      {projectsByTier(locale, "lead").map((p) => (
        <ProjectBlock
          key={p.slug}
          project={p}
          systems={systems}
          ui={ui}
          href={`${base}/work/${p.slug}`}
          giantrex={giantrex}
        />
      ))}

      <div className={`${WRAP} ${RV} pt-[clamp(64px,8vw,120px)]`}>
        <h3 className={groupHead}>
          <GiantrexCredit href={giantrex} prefix={systems.builtWith} newTab={ui.newTab} />
        </h3>
        <NameRun projects={withGiantrex} newTab={ui.newTab} />
        <h3 className={`${groupHead} mt-[clamp(40px,5vw,64px)]`}>{systems.alsoBuilt}</h3>
        <NameRun projects={other} newTab={ui.newTab} />
      </div>
    </section>
  );
}
