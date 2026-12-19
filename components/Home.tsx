import { getContent, type Locale } from "@/data";

// Temporary: the fail-safe home sections are built in Task 8.
export default function Home({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  return (
    <main className="min-h-screen bg-ground px-5 py-24 text-field md:px-10">
      <h1 className="font-display text-[clamp(36px,8vw,96px)] font-extrabold leading-none">
        {c.hero.headline}
      </h1>
    </main>
  );
}
