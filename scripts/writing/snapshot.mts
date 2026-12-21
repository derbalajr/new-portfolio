// Refreshes data/writing-snapshot.json from the live Giantrex API: the
// fallback the home page's Writing section uses when the API is unavailable,
// and the fixed data e2e runs with (WRITING_SOURCE=snapshot).
//
//   npm run writing:snapshot
//
// Keeps only Omar's posts and only the fields the site reads.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { AUTHOR_ID, fetchRawPosts, parsePosts, type RawPost } from "../../lib/writing";

const OUT = fileURLToPath(new URL("../../data/writing-snapshot.json", import.meta.url));

const pick = (p: RawPost): RawPost => ({
  id: p.id,
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt,
  published_at: p.published_at,
  reading_time: p.reading_time,
  featured_image: p.featured_image,
  featured_image_alt: p.featured_image_alt,
  author: { id: p.author.id, name: p.author.name },
  categories: (p.categories ?? []).map((c) => ({ name: c.name, slug: c.slug })),
  division: p.division,
  translated_locales: p.translated_locales,
  fallback: p.fallback,
});

const out: Record<"en" | "ar", RawPost[]> = { en: [], ar: [] };
for (const locale of ["en", "ar"] as const) {
  const raw = (await fetchRawPosts(locale)) as RawPost[];
  out[locale] = raw.filter((p) => p?.author?.id === AUTHOR_ID).map(pick);
  const shown = parsePosts(out[locale], locale);
  console.log(`${locale}: ${out[locale].length} post(s), ${shown.length} shown`);
}

writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${OUT}`);
