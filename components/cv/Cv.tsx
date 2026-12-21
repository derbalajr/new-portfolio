import { Mark } from "@/components/brand/Mark";
import { SITE_URL } from "@/data";
import * as en from "@/data/en";
import { projectsByTier } from "@/data/selectors";

const TITLE_LINE = "Senior Software Engineer · CTO & Partner, Giantrex";

const GLYPH = { holding: "●", "in-progress": "◐", "handed-over": "○", offline: "○" } as const;

/** "https://www.linkedin.com/in/derbalajr/" → "linkedin.com/in/derbalajr" */
function bare(url: string) {
  return url.replace(/^(mailto:|https?:\/\/)(www\.)?/, "").replace(/\/$/, "");
}

function social(name: string) {
  const s = en.contact.socials.find((s) => s.name === name);
  if (!s) throw new Error(`No ${name} link in data/en.ts contact.socials`);
  return s.url;
}

/**
 * The CV, drawn from the same data as the site, so the two cannot disagree.
 * Black ink on white for print; the mark's light is the only signal colour.
 * Styles live in components/cv/cv.css, imported by app/(en)/cv/page.tsx.
 */
export function Cv() {
  const contacts = [
    { href: `mailto:${en.contact.email}`, text: en.contact.email },
    { href: social("LinkedIn"), text: bare(social("LinkedIn")) },
    { href: social("GitHub"), text: bare(social("GitHub")) },
    { href: SITE_URL, text: bare(SITE_URL) },
  ];
  const jobs = en.roles.filter((r) => r.type !== "Education");
  const education = en.roles.filter((r) => r.type === "Education");
  const leads = projectsByTier("en", "lead");
  const upwork = en.roles.find((r) => r.company.startsWith("Upwork"))!.summary;
  // One text node, so PDF text extraction keeps every space.
  const summary = [
    "I build the part that has to be right.",
    // The hero intro without its leading name and title.
    en.hero.intro.replace(/^[^.]*\.\s*/, ""),
    `CTO and partner at Giantrex, senior software engineer on a multi-tenant ERP/CRM used by ${en.proof[0].value} employees, and ${upwork} on Upwork.`,
    en.talk.body,
  ].join(" ");

  return (
    <article className="cv" lang="en">
      <header className="cv-header">
        <div className="cv-id">
          <Mark size={72} tone="ground" light />
          <div>
            <h1 className="cv-name">OMAR DERBALA</h1>
            <p className="cv-title">{TITLE_LINE}</p>
          </div>
        </div>
        <div className="cv-rule" aria-hidden="true">
          <span />
          <span />
        </div>
        <p className="cv-contacts">
          {contacts.map((c, i) => (
            <span key={c.href}>
              {i > 0 ? <span aria-hidden="true"> · </span> : null}
              <a href={c.href}>{c.text}</a>
            </span>
          ))}
          <br />
          {en.footer.right}
        </p>
      </header>

      <section className="cv-section">
        <h2>Summary</h2>
        <p className="cv-summary">{summary}</p>
      </section>

      <section className="cv-section">
        <h2>Experience</h2>
        {jobs.map((r) => (
          <div key={`${r.company}-${r.title}`} className="cv-entry">
            <div className="cv-entry-head">
              <h3>
                {r.title} <span className="cv-at">· {r.company}</span>
              </h3>
              <span className="cv-meta">{r.period}</span>
            </div>
            <p className="cv-meta">{r.type}</p>
            <p>{r.description}</p>
            {r.stack.length ? <p className="cv-stack">{r.stack.join(" · ")}</p> : null}
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h2>Lead systems</h2>
        {leads.map((p) => (
          <div key={p.slug} className="cv-entry" data-testid="cv-system">
            <div className="cv-entry-head">
              <h3>
                <a href={`${SITE_URL}/work/${p.slug}`}>{p.name}</a>
              </h3>
              <span className="cv-status">
                <span aria-hidden="true">{GLYPH[p.status]}</span> {en.ui.status[p.status]}
              </span>
            </div>
            <p>{p.oneLine}</p>
            <p className="cv-meta">
              {p.role} · {p.period} · {bare(`${SITE_URL}/work/${p.slug}`)}
            </p>
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h2>Skills</h2>
        <dl className="cv-skills">
          {en.skills.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>{g.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section">
        <h2>Education</h2>
        {education.map((r) => (
          <div key={r.title} className="cv-entry">
            <div className="cv-entry-head">
              <h3>{r.title}</h3>
              <span className="cv-meta">{r.period}</span>
            </div>
            <p>
              {r.company}. {r.description}
            </p>
          </div>
        ))}
      </section>
    </article>
  );
}
