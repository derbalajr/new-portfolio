import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study/CaseStudyPage";
import { caseStudyMetadata } from "@/components/case-study/metadata";
import { caseStudySlugs, getCaseStudy } from "@/data/selectors";

type Props = { params: Promise<{ slug: string }> };

// Unknown slugs fall through to notFound() below. dynamicParams = false
// would 404 them too, but Next 16 logs an internal NoFallbackError for each.

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return caseStudyMetadata("en", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getCaseStudy("en", slug)) notFound();
  return <CaseStudyPage locale="en" slug={slug} />;
}
