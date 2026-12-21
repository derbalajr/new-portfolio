import sitemap from "@/app/sitemap";
import { GET } from "@/app/llms.txt/route";
import { BANNED } from "@/data/banned";
import { SITE_URL } from "@/data";
import * as en from "@/data/en";
import { caseStudySlugs, projectsByTier } from "@/data/selectors";

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  it("lists both home pages and every case study in both locales", () => {
    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/ar`);
    for (const slug of caseStudySlugs()) {
      expect(urls).toContain(`${SITE_URL}/work/${slug}`);
      expect(urls).toContain(`${SITE_URL}/ar/work/${slug}`);
    }
    expect(caseStudySlugs()).toHaveLength(4);
  });

  it("every entry names its en and ar alternates", () => {
    for (const e of entries) {
      expect(e.alternates?.languages?.en).toBeDefined();
      expect(e.alternates?.languages?.ar).toBeDefined();
    }
    const ar = entries.find((e) => e.url === `${SITE_URL}/ar/work/rahwan`)!;
    expect(ar.alternates?.languages?.en).toBe(`${SITE_URL}/work/rahwan`);
  });
});

describe("llms.txt", () => {
  it("names every lead project, the employer, the CV and each case study page", async () => {
    const text = await (await GET()).text();
    for (const p of projectsByTier("en", "lead")) {
      expect(text).toContain(p.name);
      expect(text).toContain(`${SITE_URL}/work/${p.slug}`);
    }
    expect(text).toContain("The Address Investments");
    expect(text).toContain(`${SITE_URL}${en.talk.cv.link}`);
  });

  it("has no banned strings and no email or WhatsApp links", async () => {
    const text = await (await GET()).text();
    for (const re of BANNED) expect(text).not.toMatch(re);
    expect(text).not.toMatch(/mailto:|wa\.me/);
  });
});
