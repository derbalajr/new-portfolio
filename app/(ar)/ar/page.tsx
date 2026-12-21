import Home from "@/components/Home";
import { getArticles } from "@/lib/writing";

// The Writing section reads the Giantrex blog; the page is rebuilt at most
// once a day (lib/writing.ts falls back to a snapshot, so it never fails).
export const revalidate = 86400;

export default async function Page() {
  const articles = await getArticles("ar");
  return <Home locale="ar" articles={articles} />;
}
