import Image from "next/image";
import type { Content, Project } from "@/data";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { FOCUS, TextLink, isExternal } from "./parts";

type Ui = Content["ui"];

/** A project's own link, if it has a real one. Draft "#" links render nothing. */
function ProjectLink({ project, ui }: { project: Project; ui: Ui }) {
  const link = project.link;
  if (!link || link.href === "#" || link.href.startsWith("/work/")) return null;
  return (
    <TextLink href={link.href} newTab={isExternal(link.href) ? ui.newTab : undefined}>
      {link.label} <span aria-hidden="true">↗</span>
    </TextLink>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-mute" dir="ltr">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

/**
 * The Address has no screenshots, so its card carries a plate in the identity
 * instead: three tenants held by one doubled core.
 */
function AddressPlate() {
  return (
    <svg
      viewBox="0 0 400 225"
      aria-hidden="true"
      className="h-full w-full bg-ground"
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="none" stroke="#F4F4F1" strokeWidth="3">
        {[60, 170, 280].map((x) => (
          <rect key={x} x={x} y="34" width="60" height="40" />
        ))}
        {[90, 200, 310].map((x) => (
          <path key={x} d={`M${x} 74 V128`} stroke="#3A3A36" />
        ))}
        <rect x="70" y="128" width="260" height="56" />
        <rect x="79" y="137" width="242" height="38" stroke="#FFC81E" />
      </g>
      <g fill="#B8B8B2" fontFamily="var(--ff-mono)" fontSize="11" letterSpacing="1.5">
        <text x="90" y="58" textAnchor="middle">T1</text>
        <text x="200" y="58" textAnchor="middle">T2</text>
        <text x="310" y="58" textAnchor="middle">T3</text>
        <text x="200" y="160" textAnchor="middle" fill="#F4F4F1">ONE CODEBASE</text>
      </g>
    </svg>
  );
}

/** Lead system: large card with a screenshot or plate, linking to its case study. */
export function LeadCard({
  project,
  ui,
  href,
}: {
  project: Project;
  ui: Ui;
  href: string;
}) {
  return (
    <article
      data-testid="lead-card"
      data-slug={project.slug}
      className="group relative grid border border-line bg-ground md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
    >
      <div className="relative aspect-video overflow-hidden border-b border-line md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-e">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 720px) 55vw, 100vw"
            className="object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
            style={{ objectPosition: project.image.fit }}
          />
        ) : (
          <AddressPlate />
        )}
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <StatusLabel status={project.status} label={ui.status[project.status]} />
        <h4 className="font-display text-2xl font-extrabold leading-tight font-expanded md:text-3xl">
          <a
            href={href}
            className={`after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-line hover:underline-offset-8 ${FOCUS}`}
          >
            {project.name}
          </a>
        </h4>
        <p className="text-base leading-relaxed text-mute">{project.oneLine}</p>
        <p className="font-mono text-xs leading-relaxed text-mute">
          {project.role} · <span dir="ltr">{project.period}</span>
        </p>
        <Stack items={project.stack} />
        <div className="relative z-10 mt-auto flex flex-wrap gap-x-6">
          <ProjectLink project={project} ui={ui} />
          {project.article ? (
            <TextLink href={project.article.url} newTab={ui.newTab} hrefLang="en">
              {ui.readArticle} <span aria-hidden="true">↗</span>
            </TextLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Supporting system: compact card. */
export function SupportingCard({ project, ui }: { project: Project; ui: Ui }) {
  return (
    <article
      data-testid={`project-${project.slug}`}
      className="flex h-full flex-col gap-4 border border-line p-6"
    >
      <StatusLabel status={project.status} label={ui.status[project.status]} />
      <h4 className="font-display text-lg font-bold leading-snug font-expanded">{project.name}</h4>
      <p className="text-sm leading-relaxed text-mute">{project.oneLine}</p>
      <Stack items={project.stack} />
      <div className="mt-auto">
        <ProjectLink project={project} ui={ui} />
      </div>
    </article>
  );
}

/** Craft: one dense row. */
export function CraftRow({ project, ui }: { project: Project; ui: Ui }) {
  return (
    <li
      data-testid={`project-${project.slug}`}
      className="grid gap-x-6 gap-y-1 border-b border-line py-4 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] md:items-center"
    >
      <h4 className="font-display text-base font-bold">{project.name}</h4>
      <p className="text-sm leading-relaxed text-mute">{project.oneLine}</p>
      <div className="flex flex-wrap items-center gap-x-5">
        <StatusLabel status={project.status} label={ui.status[project.status]} />
        <ProjectLink project={project} ui={ui} />
      </div>
    </li>
  );
}
