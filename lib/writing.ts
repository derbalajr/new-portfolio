// Omar's articles on the Giantrex blog, for the home page's Writing section.
//
// Read from the public Giantrex API at build / revalidation time (once a day),
// with a committed snapshot (data/writing-snapshot.json, refreshed by
// `npm run writing:snapshot`) for when the API is down, slow or returns
// something unexpected. Nothing here throws: the home page must render.

import { getContent, type Locale } from "@/data";
import { BANNED } from "@/data/banned";
import snapshot from "@/data/writing-snapshot.json";
import { externalArticles } from "@/data/writing-external";

export const API = "https://api.giantrex.net/v2/posts";
export const DIVISIONS = ["software", "gamedev"] as const;
/** Omar's author id on the Giantrex blog. */
export const AUTHOR_ID = 3;
export const MAX_ARTICLES = 6;
const REVALIDATE = 86400;
const TIMEOUT_MS = 5000;
const MAX_PAGES = 2;
const IMAGE_HOST = "api.giantrex.net";
const IMAGE_PATH = "/storage/";

/** The fields of an API post this site reads (the API sends many more). */
export type RawPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  published_at: string;
  reading_time: number;
  featured_image: string | null;
  featured_image_alt: string | null;
  author: { id: number; name: string };
  categories: { name: string; slug: string }[];
  division: string;
  translated_locales: string[];
  fallback: boolean;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. */
  publishedAt: string;
  readingTime: number;
  /** Absolute URL on the API's storage, or null when there is none. */
  image: string | null;
  /** The language the title and excerpt are written in. */
  lang: Locale;
  url: string;
  /** Where it is published: the meta line names it. */
  source: ArticleSource;
};

export type ArticleSource = "giantrex" | "devto";

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const SAFE_SEGMENT = /^[a-z0-9][a-z0-9-]*$/i;

/** The image URL if it is an https file under the API's /storage/, else null. */
function safeImage(raw: string): string | null {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && u.hostname === IMAGE_HOST && u.pathname.startsWith(IMAGE_PATH)
      ? u.toString()
      : null;
  } catch {
    return null;
  }
}

/** One API item → an Article, or null when it is not Omar's or not usable. */
function toArticle(item: unknown, locale: Locale): Article | null {
  if (!isObj(item)) return null;
  const author = isObj(item.author) ? item.author : null;
  if (!author || author.id !== AUTHOR_ID) return null;
  const slug = str(item.slug);
  const title = str(item.title);
  const division = str(item.division);
  if (!SAFE_SEGMENT.test(slug) || !title || !SAFE_SEGMENT.test(division)) return null;
  const published = str(item.published_at);
  if (Number.isNaN(Date.parse(published))) return null;

  const locales = Array.isArray(item.translated_locales) ? item.translated_locales : [];
  // On /ar, a post with no Arabic version comes back in English: say so, and
  // link the English page.
  const lang: Locale =
    locale === "ar" && item.fallback !== true && locales.includes("ar") ? "ar" : "en";
  const image = str(item.featured_image);
  const minutes = Number(item.reading_time);

  return {
    slug,
    title,
    excerpt: str(item.excerpt),
    publishedAt: published,
    readingTime: Number.isFinite(minutes) && minutes >= 1 ? Math.round(minutes) : 1,
    image: safeImage(image),
    lang,
    source: "giantrex",
    url: `https://giantrex.net/${lang === "ar" ? "ar/" : ""}${division}/blog/${slug}`,
  };
}

/**
 * Raw API items → the articles to show: Omar's only, usable, clear of the
 * banned strings, newest first, at most six.
 */
export function parsePosts(items: unknown[], locale: Locale): Article[] {
  const seen = new Set<string>();
  return items
    .map((item) => toArticle(item, locale))
    .filter((a): a is Article => {
      if (!a || seen.has(a.url)) return false;
      seen.add(a.url);
      const hit = BANNED.find((re) => re.test(a.title) || re.test(a.excerpt));
      if (hit) {
        console.warn(`[writing] dropped "${a.slug}": matches banned ${hit}`);
        return false;
      }
      return true;
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_ARTICLES);
}

type Fetch = typeof fetch;

/** Every raw item of one division, following `links.next`. Throws on any failure. */
async function fetchDivision(
  fetchFn: Fetch,
  division: string,
  locale: Locale,
  signal: AbortSignal,
): Promise<unknown[]> {
  const first = new URL(API);
  first.searchParams.set("division", division);
  if (locale === "ar") first.searchParams.set("locale", "ar");
  const out: unknown[] = [];
  let url: string | null = first.toString();
  for (let n = 0; url && n < MAX_PAGES; n++) {
    const res = await fetchFn(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE },
      signal,
    } as RequestInit);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    const body: unknown = await res.json();
    if (!isObj(body) || !Array.isArray(body.data)) throw new Error(`${url}: no data array`);
    out.push(...body.data);
    const next = isObj(body.links) ? str(body.links.next) : "";
    // Only follow pages on the same API.
    url = next.startsWith(`${API}?`) ? next : null;
  }
  return out;
}

/** All raw items for a locale across divisions. Throws on any failure. */
export async function fetchRawPosts(locale: Locale, fetchFn: Fetch = fetch): Promise<unknown[]> {
  // One deadline for the whole read, however many pages it takes.
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  const pages = await Promise.all(DIVISIONS.map((d) => fetchDivision(fetchFn, d, locale, signal)));
  return pages.flat();
}

const fromSnapshot = (locale: Locale) => parsePosts(snapshot[locale] as unknown[], locale);

/** The hand-added articles from other sites, as Articles (always English). */
const external = (): Article[] =>
  externalArticles
    .filter((a) => !BANNED.some((re) => re.test(a.title) || re.test(a.excerpt)))
    .map((a) => ({ ...a, image: null, lang: "en" as const }));

/** Giantrex posts plus the external ones (a cross-post shows once, as the Giantrex one), newest first, at most six. */
const mergeExternal = (giantrex: Article[]): Article[] =>
  [...giantrex, ...external().filter((x) => !giantrex.some((g) => g.slug === x.slug))]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_ARTICLES);

/**
 * The articles for a locale: the Giantrex posts plus the hand-added external
 * ones. Reads the API unless WRITING_SOURCE=snapshot (e2e, offline builds);
 * falls back to the snapshot on any failure. `external: false` reads the
 * Giantrex posts alone (tests of the API path).
 */
export async function getArticles(
  locale: Locale,
  {
    fetch: fetchFn = fetch,
    source = process.env.WRITING_SOURCE === "snapshot" ? "snapshot" : "api",
    external = true,
  }: { fetch?: Fetch; source?: "api" | "snapshot"; external?: boolean } = {},
): Promise<Article[]> {
  const withExternal = external ? mergeExternal : (list: Article[]) => list;
  if (source === "snapshot") return withExternal(fromSnapshot(locale));
  try {
    const raw = await fetchRawPosts(locale, fetchFn);
    const articles = parsePosts(raw, locale);
    const mine = raw.filter((i) => isObj(i) && isObj(i.author) && i.author.id === AUTHOR_ID).length;
    if (mine > 0 && articles.length === 0) {
      // The API answered but its shape drifted: say so rather than hide the section quietly.
      console.warn(`[writing] the API returned ${mine} post(s) by Omar but none could be read`);
    }
    return withExternal(articles);
  } catch (err) {
    console.warn(`[writing] Giantrex API unavailable, using the snapshot: ${String(err)}`);
    return withExternal(fromSnapshot(locale));
  }
}

/** "Giantrex blog · 6 min read · Dec 2026", as its three parts. */
export function metaLine(
  locale: Locale,
  source: ArticleSource,
  minutes: number,
  iso: string,
): [string, string, string] {
  const date = new Date(iso);
  const where = getContent(locale).writing.sources[source];
  if (locale === "ar") {
    // The Arabic pages write numbers in Western digits ("فبراير 2026").
    const month = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
    const rule = new Intl.PluralRules("ar").select(minutes);
    const read =
      rule === "one"
        ? "دقيقة قراءة"
        : rule === "two"
          ? "دقيقتا قراءة"
          : rule === "few"
            ? `${minutes} دقائق قراءة`
            : `${minutes} دقيقة قراءة`;
    return [where, read, month];
  }
  const month = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
  return [where, `${minutes} min read`, month];
}
