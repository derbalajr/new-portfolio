import { getContent, type Locale } from "@/data";
import { Nav } from "./site/Nav";
import { Footer } from "./site/Footer";
import { Hero } from "./home/Hero";
import { ProofStrip } from "./home/ProofStrip";
import { Systems } from "./home/Systems";
import { HowIWork } from "./home/HowIWork";
import { Experience } from "./home/Experience";
import { References } from "./home/References";
import { Talk } from "./home/Talk";
import { Reveal } from "./home/Reveal";
import { FOCUS } from "./home/parts";
import "./home/poster.css";

// Lives here rather than in data/ for now; move it to ui copy with the next content pass.
const SKIP: Record<Locale, string> = { en: "Skip to content", ar: "تخطَّ إلى المحتوى" };

export default function Home({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const newTab = c.ui.newTab;
  // Section links point at this page's ids. data's nav.items still carries
  // the old #systems / #work-with-me targets, so only labels are taken there.
  const refs = c.nav.items.find((i) => i.link === "#references");
  const navItems = [
    { name: c.systems.heading, link: "#work" },
    { name: c.howIWork.heading, link: "#how-i-work" },
    { name: refs?.name ?? c.testimonialsSection.kicker, link: "#references" },
  ];
  return (
    <div className="poster text-[17px] leading-[1.55]">
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:bg-ground focus:px-5 focus:font-mono focus:text-sm focus:text-field ${FOCUS}`}
      >
        {SKIP[locale]}
      </a>
      <Nav
        items={navItems}
        cta={{ text: c.nav.cta.text, link: "#contact" }}
        ui={c.ui.nav}
        home={locale === "ar" ? "/ar" : "/"}
      />
      <main id="main">
        <Hero hero={c.hero} />
        <ProofStrip proof={c.proof} />
        <Systems locale={locale} systems={c.systems} ui={c.ui} giantrex={c.talk.giantrexLink} />
        <HowIWork howIWork={c.howIWork} newTab={newTab} />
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
