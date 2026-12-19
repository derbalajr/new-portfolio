import { getContent } from "@/data";
import { caseStudySlugs } from "@/data/selectors";
import { OG_SIZE, OG_TYPE, caseStudyOg } from "@/components/og/card";

export const alt = getContent("en").meta.ogAlt;
export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return caseStudyOg(slug);
}
