import { getContent } from "./index";
import type { CaseStudy, Locale, Project, Tier } from "./types";

/** Recursively collect every string found in objects/arrays. */
export function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).flatMap(allStrings);
  }
  return [];
}

/** A locale's projects in one tier, in content order. */
export function projectsByTier(locale: Locale, tier: Tier): Project[] {
  return getContent(locale).projects.filter((p) => p.tier === tier);
}

/** Slugs that get a case-study page: the English lead projects with a case study. */
export function caseStudySlugs(): string[] {
  return projectsByTier("en", "lead")
    .filter((p) => p.caseStudy)
    .map((p) => p.slug);
}

export function getCaseStudy(
  locale: Locale,
  slug: string,
): (Project & { caseStudy: CaseStudy }) | undefined {
  const p = getContent(locale).projects.find((p) => p.slug === slug);
  return p?.caseStudy ? { ...p, caseStudy: p.caseStudy } : undefined;
}
