import { getContent, SITE_URL } from "@/data";
import { projectsByTier } from "@/data/selectors";
import { getArticles } from "@/lib/writing";

// llms.txt (llmstxt.org): a plain-markdown summary for language models and
// AI answer engines. Not a ranking signal any engine has confirmed, so it is
// kept cheap: generated from the same data as the page, so it can't drift.
export const dynamic = "force-static";
// The Giantrex blog posts are re-read once a day, as on the home page.
export const revalidate = 86400;

export async function GET() {
  const c = getContent("en");
  const hero = c.hero;
  const giantrexHref = c.talk.giantrexLink;

  const projects = c.projects
    .map((p) => {
      const link = p.link?.href.startsWith("http") ? ` — ${p.link.href}` : "";
      const article = p.article ? `\n\nWrite-up: [${p.article.title}](${p.article.url})` : "";
      return `### ${p.name}${link}\n${p.oneLine} ${p.role}, ${p.period}.${p.stack.length ? `\n\nStack: ${p.stack.join(", ")}.` : ""}${article}`;
    })
    .join("\n\n");

  // The four lead projects each have a written case study on the site.
  const caseStudies = projectsByTier("en", "lead")
    .filter((p) => p.caseStudy)
    .map((p) => `- [${p.name}](${SITE_URL}/work/${p.slug}): ${p.oneLine}`)
    .join("\n");

  const roles = c.roles
    .map((r) => `- **${r.title}**, ${r.company} (${r.period}). ${r.description}`)
    .join("\n");

  const posts = (await getArticles("en")).map(
    (a) => `- [${a.title}](${a.url}), on the Giantrex blog: ${a.excerpt}`,
  );
  const writing = [
    ...posts,
    ...c.projects
      .filter((p) => p.article)
      .map((p) => `- [${p.article!.title}](${p.article!.url}), about ${p.name}`),
  ].join("\n");

  const skills = c.skills
    .map((g) => `- ${g.title}: ${g.items.join(", ")}`)
    .join("\n");

  // Email is listed on its own line; the phone number behind WhatsApp is never
  // printed here, so neither link appears among the profiles.
  const profiles = c.contact.socials
    .filter((s) => !s.url.startsWith("mailto:") && !s.url.includes("wa.me"))
    .map((s) => `${s.name} ${s.url}`)
    .join(" · ");

  const body = `# Omar Derbala

> ${c.meta.personDescription}

${hero.name}${hero.intro}

- Website: ${SITE_URL} (English), ${SITE_URL}/ar (Arabic)
- Company: Giantrex — ${giantrexHref} (CTO & Partner)
- Location: Cairo, Egypt (GMT+3), works remotely
- Email: ${c.contact.email}
- Profiles: ${profiles}
- Upwork: Top Rated, 100% Job Success
- CV: ${SITE_URL}${c.talk.cv.link}

## Giantrex

Software, AI and XR simulations.

## Case studies

Each opens on the failure the system prevents, then shows how it holds.

${caseStudies}

## Selected work

${projects}

## Experience

${roles}

## Skills

${skills}

## Writing

${writing}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
