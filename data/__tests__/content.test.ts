import * as en from "@/data/en";
import * as ar from "@/data/ar";
import { allStrings, caseStudySlugs, getCaseStudy, projectsByTier } from "@/data/selectors";
import type { Status } from "@/data/types";

const STATUSES: Status[] = ["holding", "in-progress", "handed-over", "offline"];
const mods = [["en", en], ["ar", ar]] as const;

describe.each(mods)("%s projects", (_, mod) => {
  it("every status is one of the four", () => {
    for (const p of mod.projects) expect(STATUSES).toContain(p.status);
  });

  it("slugs are unique", () => {
    const slugs = mod.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("lead projects are the four case studies, in order", () => {
    const lead = mod.projects.filter((p) => p.tier === "lead");
    expect(lead.map((p) => p.slug)).toEqual(["akaza-travel", "the-address-erp", "rahwan", "delecato"]);
    for (const p of lead) {
      expect(p.caseStudy).toBeDefined();
      expect(p.caseStudy!.hardParts.length).toBeGreaterThanOrEqual(1);
      expect(p.caseStudy!.hardParts.length).toBeLessThanOrEqual(3);
    }
  });

  it("rahwan is offline", () => {
    expect(mod.projects.find((p) => p.slug === "rahwan")!.status).toBe("offline");
  });

  it("every holding project has a link or is private", () => {
    for (const p of mod.projects.filter((p) => p.status === "holding")) {
      expect(p.link !== undefined || p.private === true).toBe(true);
    }
  });

  it("no link is a placeholder", () => {
    for (const p of mod.projects) expect(p.link?.href).not.toBe("#");
  });

  it("no project is marked private now that AKAZA Education is public", () => {
    expect(mod.projects.filter((p) => p.private).map((p) => p.slug)).toEqual([]);
  });

  it("Giantrex-built projects carry the venture explicitly", () => {
    const built = mod.projects.filter((p) => p.venture === "Giantrex").map((p) => p.slug);
    expect(built).toEqual([
      "akaza-travel", "rahwan", "giantrex-erp", "akaza-education", "blue-banana", "klangwelt",
    ]);
  });

  it("has no [DRAFT] placeholders left", () => {
    expect(allStrings(mod).filter((s) => s.includes("[DRAFT]"))).toEqual([]);
  });

  it("the references kicker is not numbered", () => {
    expect(mod.testimonialsSection.kicker).not.toMatch(/\d/);
  });

  it("supporting and craft tiers hold the right projects", () => {
    const slugs = (t: string) => mod.projects.filter((p) => p.tier === t).map((p) => p.slug);
    expect(slugs("supporting")).toEqual(["giantrex-erp", "akaza-education", "aurakore-erp", "blue-banana"]);
    expect(slugs("craft")).toEqual(["tiba", "refaq", "klangwelt", "welhof", "egyptian-customs"]);
  });

  it("ui.status holds the four labels", () => {
    expect(Object.keys(mod.ui.status).sort()).toEqual([...STATUSES].sort());
  });

  it("contact socials carry the full set, without GitLab", () => {
    const names = mod.contact.socials.map((s) => s.name);
    for (const n of ["Email", "WhatsApp", "GitHub", "LinkedIn", "Upwork", "dev.to", "Giantrex"]) expect(names).toContain(n);
    expect(names).not.toContain("GitLab");
  });
});

// Omar dropped these four from the portfolio (2026-12-21). The van-sales
// client stays unnamed: its internal name never reaches public copy.
const REMOVED = ["giantrex-website", "hush", "gas-station", "be-queuing"];

for (const [name, mod] of [["EN", en], ["AR", ar]] as const) {
  it(`removed projects are gone (${name})`, () => {
    const slugs = mod.projects.map((p) => p.slug);
    for (const s of REMOVED) expect(slugs, s).not.toContain(s);
    const text = allStrings(mod).join("\n");
    expect(text).not.toMatch(/hush|van-sales|fuel station|be-queuing|Giantrex website|موقع Giantrex|محطة وقود/i);
  });
}

it("EN and AR list the same slugs in the same order", () => {
  expect(ar.projects.map((p) => p.slug)).toEqual(en.projects.map((p) => p.slug));
});

it("en.ui.status uses the exact labels", () => {
  expect(en.ui.status).toEqual({
    holding: "HOLDING",
    "in-progress": "IN PROGRESS",
    "handed-over": "HANDED OVER",
    offline: "OFFLINE",
  });
});

describe("selectors", () => {
  it("projectsByTier filters by tier, keeping order", () => {
    expect(projectsByTier("en", "lead").map((p) => p.slug)).toEqual(["akaza-travel", "the-address-erp", "rahwan", "delecato"]);
    expect(projectsByTier("ar", "craft")).toHaveLength(5);
  });

  it("caseStudySlugs lists EN lead projects with a case study", () => {
    expect(caseStudySlugs()).toEqual(["akaza-travel", "the-address-erp", "rahwan", "delecato"]);
  });

  it("getCaseStudy returns the project with its case study, or undefined", () => {
    expect(getCaseStudy("ar", "rahwan")?.caseStudy.howItHolds.diagram).toBe("rahwan-custody");
    expect(getCaseStudy("en", "tiba")).toBeUndefined();
    expect(getCaseStudy("en", "nope")).toBeUndefined();
  });
});

describe.each(mods)("%s poster content model", (_, mod) => {
  it("proof has three items", () => {
    expect(mod.proof).toHaveLength(3);
  });

  it("the Address is a team project; the other leads state a must-never", () => {
    const addr = mod.projects.find((p) => p.slug === "the-address-erp")!;
    expect(addr.team?.part).toBeTruthy();
    expect(addr.caseStudy!.myPart?.length).toBeGreaterThan(0);
    expect(addr.mustNever).toBeUndefined();
    for (const slug of ["akaza-travel", "rahwan", "delecato"]) {
      const p = mod.projects.find((p) => p.slug === slug)!;
      expect(p.mustNever).toBeTruthy();
      expect(p.team).toBeUndefined();
      expect(p.caseStudy!.myPart).toBeUndefined();
    }
  });

  it("exactly three featured testimonials: Bilal, Jean, Cheick", () => {
    const names = mod.testimonials.filter((t) => t.featured).map((t) => t.name);
    expect(names).toEqual(["Bilal Hassan", "Jean Pierre", "Cheick Ouedraogo"]);
  });

  it("every role has a summary", () => {
    for (const r of mod.roles) expect(r.summary.trim()).not.toBe("");
  });

  it("how I work has four steps", () => {
    expect(mod.howIWork.steps).toHaveLength(4);
  });
});

it("EN and AR have the same top-level exports", () => {
  expect(Object.keys(ar).sort()).toEqual(Object.keys(en).sort());
});

it("no workWithMe content remains", () => {
  expect("workWithMe" in en).toBe(false);
});

describe("external articles", () => {
  it("have valid dates and https URLs", async () => {
    const { externalArticles } = await import("@/data/writing-external");
    for (const a of externalArticles) {
      expect(Number.isNaN(Date.parse(a.publishedAt))).toBe(false);
      expect(a.url).toMatch(/^https:\/\//);
    }
  });
});

describe("Delecato", () => {
  it("credits Omar with the whole shop, store included, not only its back office", () => {
    const enP = en.projects.find((p) => p.slug === "delecato")!;
    const arP = ar.projects.find((p) => p.slug === "delecato")!;
    expect(enP.name).toBe("Delecato");
    expect(arP.name).toBe("Delecato");
    expect(enP.oneLine).toMatch(/Shopify store/);
    expect(arP.oneLine).toMatch(/واجهة Shopify/);
    expect(enP.caseStudy!.howItHolds.body[0]).toMatch(/^I built the shop itself on Shopify/);
    expect(arP.caseStudy!.howItHolds.body[0]).toMatch(/^بنيتُ المتجر نفسه على Shopify/);
    expect(JSON.stringify(enP)).not.toMatch(/back office/i);
  });
});

describe("AuraKore ERP", () => {
  it("is listed in both languages, linked to the ERP page, as an Upwork contract", () => {
    for (const data of [en, ar]) {
      const p = data.projects.find((x) => x.slug === "aurakore-erp")!;
      expect(p).toBeDefined();
      expect(p.name).toBe("AuraKore ERP");
      expect(p.link).toMatchObject({ href: "https://aurakore.ai/erp", label: "aurakore.ai" });
      expect(p.venture).toBeUndefined();
      expect(p.role).toMatch(/Upwork/);
    }
  });
});
