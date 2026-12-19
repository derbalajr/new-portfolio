import type { Metadata } from "next";
import { getContent, SITE_URL, type Locale } from "@/data";
import { getCaseStudy } from "@/data/selectors";

/** Absolute URL of a case study in a locale. */
export function caseStudyUrl(locale: Locale, slug: string) {
  return `${SITE_URL}${locale === "ar" ? "/ar" : ""}/work/${slug}`;
}

/** Title, description, canonical and hreflang alternates for one case study. */
export function caseStudyMetadata(locale: Locale, slug: string): Metadata {
  const p = getCaseStudy(locale, slug);
  if (!p) return {};
  const m = getContent(locale).meta;
  const url = caseStudyUrl(locale, slug);
  return {
    title: p.name,
    description: p.oneLine,
    alternates: {
      canonical: url,
      languages: {
        en: caseStudyUrl("en", slug),
        ar: caseStudyUrl("ar", slug),
        "x-default": caseStudyUrl("en", slug),
      },
    },
    openGraph: {
      type: "article",
      locale: m.ogLocale,
      alternateLocale: locale === "en" ? ["ar_EG"] : ["en_US"],
      url,
      title: `${p.name} | Omar Derbala`,
      description: p.oneLine,
      siteName: m.siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} | Omar Derbala`,
      description: p.oneLine,
    },
  };
}
