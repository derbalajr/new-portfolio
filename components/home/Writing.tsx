import Image from "next/image";
import type { Content, Locale } from "@/data";
import { metaLine, type Article } from "@/lib/writing";
import { FOCUS, RV, SectionHead, WRAP } from "./parts";

/** The Giantrex API's featured images are 1200×630; the real ratio wins once loaded. */
const IMG_W = 1200;
const IMG_H = 630;

/** "Giantrex" and "DEV" as bidi islands, so they keep their place in Arabic runs. */
function isolateBrand(text: string) {
  return text.split(/\b(Giantrex|DEV)\b/).map((part, i) =>
    part === "Giantrex" || part === "DEV" ? <bdi key={i}>{part}</bdi> : part,
  );
}

function ArticleRow({
  article,
  locale,
  newTab,
  index,
}: {
  article: Article;
  locale: Locale;
  newTab: string;
  index: number;
}) {
  const id = `writing-${index}`;
  // A post with no translation keeps its English text on /ar: mark it so
  // screen readers switch voice and the line reads left to right.
  const foreign = article.lang !== locale ? { lang: article.lang, dir: "ltr" as const } : {};
  const [source, minutes, month] = metaLine(locale, article.source, article.readingTime, article.publishedAt);

  return (
    <li className={`${RV} border-b border-[#262626]`}>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        hrefLang={article.lang}
        aria-labelledby={`${id}-title ${id}-tab`}
        className={`poster-post grid grid-cols-1 items-center gap-y-6 py-[clamp(24px,3vw,44px)] no-underline min-[761px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[761px]:gap-x-[clamp(32px,4vw,64px)] ${FOCUS}`}
      >
        {article.image ? (
          <Image
            src={article.image}
            alt=""
            width={IMG_W}
            height={IMG_H}
            loading="lazy"
            sizes="(min-width: 761px) 40vw, 100vw"
            className="poster-post-img block h-auto w-full"
          />
        ) : null}
        <div className={`min-w-0 ${article.image ? "" : "min-[761px]:col-span-2"}`}>
          <h3
            id={`${id}-title`}
            {...foreign}
            className="poster-x poster-post-title m-0 text-[clamp(26px,3.4vw,56px)] !leading-[1.04] tracking-[-0.02em] [overflow-wrap:anywhere]"
          >
            {article.title}
          </h3>
          {article.excerpt ? (
            <p
              {...foreign}
              className="m-0 mt-[18px] max-w-[38em] text-[17px] text-[#c9c9c3] line-clamp-3"
            >
              {article.excerpt}
            </p>
          ) : null}
          <p className="m-0 mt-5 flex flex-wrap items-center gap-x-2 font-mono text-[13px] text-[#9a9a94]">
            <span>
              {isolateBrand(source)} · {minutes} · {month}
            </span>
            <span aria-hidden="true" className="dir-flip poster-arrow poster-post-arrow text-[17px] text-signal">
              ↗
            </span>
          </p>
          <span id={`${id}-tab`} className="sr-only">
            {newTab}
          </span>
        </div>
      </a>
    </li>
  );
}

/** Omar's articles on the Giantrex blog and DEV. Not rendered when there are none. */
export function Writing({
  locale,
  writing,
  articles,
  newTab,
}: {
  locale: Locale;
  writing: Content["writing"];
  articles: Article[];
  newTab: string;
}) {
  if (articles.length === 0) return null;
  return (
    <section id="writing" aria-labelledby="writing-heading" className="scroll-mt-[72px]">
      <div className={WRAP}>
        <SectionHead id="writing-heading" title={writing.heading} sub={isolateBrand(writing.sub)} />
        <ul className="m-0 list-none border-t border-[#262626] p-0">
          {articles.map((a, i) => (
            <ArticleRow key={a.url} article={a} locale={locale} newTab={newTab} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
