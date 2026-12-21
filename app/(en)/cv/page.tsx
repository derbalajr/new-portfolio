import type { Metadata } from "next";
import { Cv } from "@/components/cv/Cv";
import "@/components/cv/cv.css";

// The CV as a page, so it is drawn from the site's own data. It exists to be
// printed to public/Omar_Derbala_CV.pdf by scripts/cv/render.mts; the PDF is
// what people get, so this page stays out of search and the sitemap.
export const metadata: Metadata = {
  title: "CV",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

export default function Page() {
  return (
    <main className="cv-page">
      <Cv />
    </main>
  );
}
