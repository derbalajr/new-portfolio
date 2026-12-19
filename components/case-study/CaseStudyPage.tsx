import { notFound } from "next/navigation";
import { Mark } from "@/components/brand/Mark";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { Diagram } from "@/components/diagrams";
import { getContent, type Locale } from "@/data";
import { caseStudySlugs, getCaseStudy } from "@/data/selectors";
import { T } from "./Bidi";

const prefix = (locale: Locale) => (locale === "ar" ? "/ar" : "");

/** Path of a case study in a locale. */
export function caseStudyPath(locale: Locale, slug: string) {
  return `${prefix(locale)}/work/${slug}`;
}

/** The outbound link a case study shows: the live site, or the write-up, or none. */
function outbound(locale: Locale, slug: string) {
  const p = getCaseStudy(locale, slug)!;
  const ui = getContent(locale).ui;
  if (p.link?.href.startsWith("http")) return { href: p.link.href, label: p.link.label, hrefLang: undefined };
  if (p.article) return { href: p.article.url, label: ui.readArticle, hrefLang: "en" };
  return undefined;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-extrabold tracking-tight text-field [font-stretch:125%] md:text-2xl">
      {children}
    </h2>
  );
}

/** The fixed case-study template: status → failure → constraints → design → hard parts → results → links. */
export function CaseStudyPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getCaseStudy(locale, slug);
  if (!p) notFound();
  const { ui } = getContent(locale);
  const l = ui.caseStudy;
  const cs = p.caseStudy;
  const t = (text: string) => <T text={text} locale={locale} />;

  const slugs = caseStudySlugs();
  const i = slugs.indexOf(slug);
  const nextSlug = slugs[(i + 1) % slugs.length];
  const prevSlug = slugs[(i - 1 + slugs.length) % slugs.length];
  const next = getCaseStudy(locale, nextSlug)!;
  const prev = getCaseStudy(locale, prevSlug)!;
  const link = outbound(locale, slug);
  const home = prefix(locale) || "/";

  return (
    <div className="min-h-screen bg-ground text-field">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6 md:px-8">
        <a href={home} className="inline-flex min-h-[44px] items-center gap-3 text-sm text-mute hover:text-field">
          <Mark size={40} tone="field" />
          <span>{l.home}</span>
        </a>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-24 md:px-8">
        <article>
          <header className="border-b border-line pb-10 pt-8">
            <StatusLabel status={p.status} label={ui.status[p.status]} />
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight [font-stretch:125%] md:text-6xl">
              {t(p.name)}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-mute">{t(p.oneLine)}</p>
            <DoubledRule className="mt-8 w-24" />
            <dl className="mt-8 grid gap-6 font-mono text-sm md:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-mute">{l.role}</dt>
                <dd className="mt-2">{t(p.role)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-mute">{l.period}</dt>
                <dd className="mt-2">{t(p.period)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-mute">{l.stack}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1" lang="en" dir="ltr">
                    {p.stack.map((s) => (
                      <li key={s}>{t(s)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </header>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.failure}</SectionHeading>
            <p className="max-w-3xl text-lg leading-relaxed">{t(cs.failure)}</p>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.constraints}</SectionHeading>
            <ul className="grid max-w-3xl gap-3">
              {cs.constraints.map((c) => (
                <li key={c} className="border-s-2 border-line ps-4 leading-relaxed text-mute">
                  {t(c)}
                </li>
              ))}
            </ul>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.howItHolds}</SectionHeading>
            <div className="grid max-w-3xl gap-4 leading-relaxed">
              {cs.howItHolds.body.map((b) => (
                <p key={b}>{t(b)}</p>
              ))}
            </div>
            <figure className="mt-6 min-w-0 border border-line p-4 md:p-6">
              <Diagram id={cs.howItHolds.diagram} locale={locale} />
              <figcaption className="mt-4 font-mono text-xs leading-relaxed text-mute">
                {t(cs.howItHolds.diagramCaption)}
              </figcaption>
            </figure>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.hardParts}</SectionHeading>
            <ol className="grid gap-8">
              {cs.hardParts.map((h, n) => (
                <li key={h.problem} className="grid max-w-3xl gap-2">
                  <span className="font-mono text-xs text-mute" aria-hidden="true">
                    <bdi>{String(n + 1).padStart(2, "0")}</bdi>
                  </span>
                  <p className="font-medium">{t(h.problem)}</p>
                  <p className="text-mute">{t(h.fix)}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.results}</SectionHeading>
            <dl className="grid gap-6 sm:grid-cols-2">
              {cs.results.map((r) => (
                <div key={r.label} className="border-s-2 border-signal ps-4">
                  <dt className="font-display text-2xl font-extrabold [font-stretch:125%]">{t(r.value)}</dt>
                  <dd className="mt-1 text-sm text-mute">{t(r.label)}</dd>
                </div>
              ))}
            </dl>
          </section>

          {link ? (
            <section className="grid gap-4 border-b border-line py-12">
              <SectionHeading>{l.links}</SectionHeading>
              <p>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  hrefLang={link.hrefLang}
                  className="inline-flex min-h-[44px] items-center border border-field px-5 font-mono text-sm hover:bg-field hover:text-ground"
                >
                  {t(link.label)}
                  <span className="sr-only"> {ui.newTab}</span>
                </a>
              </p>
            </section>
          ) : null}
        </article>

        <nav className="grid gap-4 pt-12 md:grid-cols-2">
          <a
            href={caseStudyPath(locale, prevSlug)}
            className="grid min-h-[44px] gap-1 border border-line p-5 hover:border-field"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-mute">{l.previous}</span>
            <span className="font-display font-extrabold [font-stretch:125%]">{t(prev.name)}</span>
          </a>
          <a
            href={caseStudyPath(locale, nextSlug)}
            className="grid min-h-[44px] gap-1 border border-line p-5 text-end hover:border-field"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-mute">{l.next}</span>
            <span className="font-display font-extrabold [font-stretch:125%]">{t(next.name)}</span>
          </a>
        </nav>
      </main>
    </div>
  );
}
