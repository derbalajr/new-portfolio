import { notFound } from "next/navigation";
import { caseStudySlugs, getCaseStudy } from "@/data/selectors";
import { OG_SIZE, OG_TYPE, caseStudyOg, caseStudyOgAlt } from "@/components/og/card";

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

// One card per case study; its alt names the project it shows (in English,
// like the card, in both locales).
export function generateImageMetadata({ params }: { params: { slug: string } }) {
  return [{ id: "card", alt: caseStudyOgAlt(params.slug), size: OG_SIZE, contentType: OG_TYPE }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // No dynamicParams = false here: the image id segment is not prerendered,
  // so unknown slugs are turned away by hand instead.
  if (!getCaseStudy("en", slug)) notFound();
  return caseStudyOg(slug);
}
