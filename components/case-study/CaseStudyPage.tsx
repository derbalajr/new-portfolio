import { notFound } from "next/navigation";
import { GiantrexCredit } from "@/components/brand/GiantrexCredit";
import { Nav } from "@/components/site/Nav";
import { SkipLink } from "@/components/site/SkipLink";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { FOCUS } from "@/components/home/parts";
import "@/components/home/poster.css";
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
    <h2 className="poster-x m-0 text-[clamp(26px,3vw,40px)] !leading-[1.1] text-field">
      {children}
    </h2>
  );
}

/** The fixed case-study template: status → failure → constraints → design → hard parts → results → links. */
export function CaseStudyPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getCaseStudy(locale, slug);
  if (!p) notFound();
  const content = getContent(locale);
  const { ui } = content;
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
  // Same nav as the home page, with its section links pointing back at home.
  const navItems = content.nav.items.map((i) => ({ ...i, link: `${home}${i.link}` }));
  const navCta = { ...content.nav.cta, link: `${home}${content.nav.cta.link}` };
  const navUi = { ...ui.nav, switchHref: caseStudyPath(locale === "ar" ? "en" : "ar", slug) };
  const metaLabel = "text-xs uppercase tracking-[0.14em] text-[#9a9a94]";

  return (
    <div className="poster min-h-screen bg-ground text-[17px] leading-[1.55] text-field">
      <SkipLink locale={locale} />
      <Nav items={navItems} cta={navCta} ui={navUi} home={home} />

      <main id="main" className="mx-auto w-full max-w-5xl px-[clamp(18px,4vw,56px)] pb-24 pt-[76px]">
        <article>
          <div className="border-b border-line pb-10 pt-[clamp(32px,5vw,64px)]">
            <a
              href={home}
              className={`inline-flex min-h-[44px] items-center text-sm text-[#9a9a94] no-underline hover:text-field ${FOCUS}`}
            >
              <span aria-hidden="true" className="dir-flip poster-arrow me-2">←</span>
              {l.home}
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-x-[18px] gap-y-2.5 text-[15px] text-[#c9c9c3]">
              <StatusLabel status={p.status} label={ui.status[p.status]} />
              {p.team ? (
                <span className="border-[1.5px] border-[#c9c9c3] px-2.5 py-0.5 font-semibold text-field">
                  {content.systems.teamTag}
                </span>
              ) : null}
              {p.venture === "Giantrex" ? (
                <GiantrexCredit
                  href={content.talk.giantrexLink}
                  prefix={content.systems.builtWith}
                  newTab={ui.newTab}
                />
              ) : null}
            </div>
            <h1 className="poster-x mt-5 [overflow-wrap:anywhere] text-[clamp(44px,8vw,120px)]">{t(p.name)}</h1>
            <p className="mt-6 max-w-2xl text-lg text-[#c9c9c3]">{t(p.oneLine)}</p>
            {p.image ? (
              <BrowserFrame
                label={p.frameLabel ?? p.name}
                image={p.image}
                sizes="(min-width: 1024px) 960px, calc(100vw - 36px)"
                priority
                className="mt-10"
              />
            ) : null}
            <dl className="mt-10 grid gap-6 font-mono text-sm md:grid-cols-3">
              <div>
                <dt className={metaLabel}>{l.role}</dt>
                <dd className="mt-2">{t(p.role)}</dd>
              </div>
              <div>
                <dt className={metaLabel}>{l.period}</dt>
                <dd className="mt-2">{t(p.period)}</dd>
              </div>
              <div>
                <dt className={metaLabel}>{l.stack}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1" lang="en" dir="ltr">
                    {p.stack.map((s) => (
                      <li key={s}>{t(s)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          {/* No card: the header's hairline sits above it, its own below, like every
              section here. The label is signal, as on the home project block. */}
          {cs.myPart ? (
            <section
              data-testid="my-part"
              aria-labelledby="my-part-heading"
              className="border-b border-line py-12"
            >
              <h2 id="my-part-heading" className="m-0 text-xl font-semibold text-signal">
                {content.systems.myPartLabel}
              </h2>
              <div className="mt-3 grid max-w-3xl gap-3 text-lg leading-relaxed">
                {cs.myPart.map((para) => (
                  <p key={para} className="m-0">
                    {t(para)}
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.failure}</SectionHeading>
            <p className="max-w-3xl text-lg leading-relaxed">{t(cs.failure)}</p>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.constraints}</SectionHeading>
            <ul className="grid max-w-3xl gap-3">
              {cs.constraints.map((c) => (
                <li key={c} className="border-s-2 border-line ps-4 leading-relaxed text-[#9a9a94]">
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
              <figcaption className="mt-4 font-mono text-xs leading-relaxed text-[#9a9a94]">
                {t(cs.howItHolds.diagramCaption)}
              </figcaption>
            </figure>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.hardParts}</SectionHeading>
            <ol className="grid gap-8">
              {cs.hardParts.map((h, n) => (
                <li key={h.problem} className="grid max-w-3xl gap-2">
                  <span className="font-mono text-xs text-[#9a9a94]" aria-hidden="true">
                    <bdi>{String(n + 1).padStart(2, "0")}</bdi>
                  </span>
                  <p className="font-medium">{t(h.problem)}</p>
                  <p className="text-[#9a9a94]">{t(h.fix)}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-5 border-b border-line py-12">
            <SectionHeading>{l.results}</SectionHeading>
            <dl className="grid gap-6 sm:grid-cols-2">
              {cs.results.map((r) => (
                <div key={r.label} className="border-s-2 border-signal ps-4">
                  <dt className="poster-x text-2xl !leading-[1.1]">{t(r.value)}</dt>
                  <dd className="mt-1 text-sm text-[#9a9a94]">{t(r.label)}</dd>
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
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9a9a94]">{l.previous}</span>
            <span className="poster-x !leading-[1.1]">{t(prev.name)}</span>
          </a>
          <a
            href={caseStudyPath(locale, nextSlug)}
            className="grid min-h-[44px] gap-1 border border-line p-5 text-end hover:border-field"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9a9a94]">{l.next}</span>
            <span className="poster-x !leading-[1.1]">{t(next.name)}</span>
          </a>
        </nav>
      </main>
    </div>
  );
}
