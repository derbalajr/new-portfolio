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

  it("the three internal systems are private", () => {
    const priv = mod.projects.filter((p) => p.private).map((p) => p.slug);
    expect(priv).toEqual(["hush", "akaza-education", "be-queuing"]);
  });

  it("Giantrex-built projects carry the venture explicitly", () => {
    const built = mod.projects.filter((p) => p.venture === "Giantrex").map((p) => p.slug);
    expect(built).toEqual([
      "akaza-travel", "rahwan", "giantrex-erp", "akaza-education", "blue-banana", "giantrex-website", "klangwelt",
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
    expect(slugs("supporting")).toEqual(["hush", "giantrex-erp", "akaza-education", "blue-banana", "gas-station", "be-queuing"]);
    expect(slugs("craft")).toEqual(["tiba", "giantrex-website", "refaq", "klangwelt", "welhof", "egyptian-customs"]);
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

it("anonymised clients stay anonymous (EN)", () => {
  const hush = en.projects.find((p) => p.slug === "hush")!;
  const gas = en.projects.find((p) => p.slug === "gas-station")!;
  expect(hush.name).not.toMatch(/hush/i);
  expect(hush.name).toMatch(/van-sales|field sales/i);
  expect(gas.name).toMatch(/fuel station|gas station/i);
});

it("anonymised clients stay anonymous (AR)", () => {
  for (const slug of ["hush", "gas-station"]) {
    expect(ar.projects.find((p) => p.slug === slug)!.name).not.toMatch(/hush/i);
  }
});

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
    expect(projectsByTier("ar", "craft")).toHaveLength(6);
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
