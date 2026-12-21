import { getContent, type Locale } from "@/data";
import { Nav } from "./site/Nav";
import { Footer } from "./site/Footer";
import { Hero } from "./home/Hero";
import { ProofStrip } from "./home/ProofStrip";
import { Systems } from "./home/Systems";
import { HowIWork } from "./home/HowIWork";
import { Experience } from "./home/Experience";
import { Writing } from "./home/Writing";
import type { Article } from "@/lib/writing";
import { References } from "./home/References";
import { Talk } from "./home/Talk";
import { Reveal } from "./home/Reveal";
import { SkipLink } from "./site/SkipLink";
import "./home/poster.css";

/** `articles`: Omar's Giantrex blog posts, fetched by the page (see lib/writing.ts). */
export default function Home({ locale, articles = [] }: { locale: Locale; articles?: Article[] }) {
  const c = getContent(locale);
  const newTab = c.ui.newTab;
  return (
    <div className="poster text-[17px] leading-[1.55]">
      <SkipLink locale={locale} />
      <Nav
        items={c.nav.items}
        cta={c.nav.cta}
        ui={c.ui.nav}
        home={locale === "ar" ? "/ar" : "/"}
      />
      <main id="main">
        <Hero hero={c.hero} />
        <ProofStrip proof={c.proof} />
        <Systems locale={locale} systems={c.systems} ui={c.ui} giantrex={c.talk.giantrexLink} />
        <HowIWork howIWork={c.howIWork} newTab={newTab} />
        <Writing locale={locale} writing={c.writing} articles={articles} newTab={newTab} />
        <Experience experience={c.experience} roles={c.roles} newTab={newTab} />
        <References
          locale={locale}
          section={c.testimonialsSection}
          testimonials={c.testimonials}
        />
        <Talk talk={c.talk} newTab={newTab} />
      </main>
      <Footer contact={c.contact} footer={c.footer} newTab={newTab} />
      <Reveal />
    </div>
  );
}
