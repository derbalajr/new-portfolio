import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data";
import { caseStudySlugs } from "@/data/selectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  // Each page is listed once per language, and each copy names both as
  // alternates, so search engines treat them as one page in two languages
  // rather than duplicates.
  const pair = (path: string, priority: number): MetadataRoute.Sitemap => {
    const en = `${SITE_URL}${path}`;
    const ar = `${SITE_URL}/ar${path}`;
    const languages = { en, ar, "x-default": en };
    return [
      { url: en, lastModified, changeFrequency: "monthly", priority, alternates: { languages } },
      { url: ar, lastModified, changeFrequency: "monthly", priority: priority - 0.1, alternates: { languages } },
    ];
  };

  return [
    ...pair("", 1),
    ...caseStudySlugs().flatMap((slug) => pair(`/work/${slug}`, 0.8)),
  ];
}
