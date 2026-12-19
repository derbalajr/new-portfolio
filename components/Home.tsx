import { getContent, type Locale } from "@/data";
import { Nav } from "./site/Nav";
import { Footer } from "./site/Footer";
import { Hero } from "./home/Hero";
import { ProofStrip } from "./home/ProofStrip";
import { Systems } from "./home/Systems";
import { HowIWork } from "./home/HowIWork";
import { WorkWithMe } from "./home/WorkWithMe";
import { References } from "./home/References";
import MobileCta from "./MobileCta";
import { FOCUS } from "./home/parts";

// Lives here rather than in data/ for now; move it to ui copy with the next content pass.
const SKIP: Record<Locale, string> = { en: "Skip to content", ar: "تخطَّ إلى المحتوى" };

export default function Home({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const newTab = c.ui.newTab;
  return (
    <>
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:bg-ground focus:px-5 focus:font-mono focus:text-sm focus:text-field ${FOCUS}`}
      >
        {SKIP[locale]}
      </a>
      <Nav nav={c.nav} ui={c.ui.nav} home={locale === "ar" ? "/ar" : "/"} />
      <main id="main">
        <Hero hero={c.hero} />
        <ProofStrip proof={c.proof} />
        <Systems locale={locale} systems={c.systems} ui={c.ui} />
        <HowIWork howIWork={c.howIWork} newTab={newTab} />
        <WorkWithMe
          workWithMe={c.workWithMe}
          roles={c.roles}
          skills={c.skills}
          portrait={c.hero.portrait}
          newTab={newTab}
        />
        <References section={c.testimonialsSection} testimonials={c.testimonials} />
      </main>
      <Footer contact={c.contact} footer={c.footer} newTab={newTab} />
      <MobileCta cta={c.hero.cta} />
    </>
  );
}
