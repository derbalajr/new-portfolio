import { render, screen, within } from "@testing-library/react";
import Home from "@/components/Home";
import { Writing } from "@/components/home/Writing";
import { getContent } from "@/data";
import type { Article } from "@/lib/writing";

const en: Article = {
  slug: "chatbot-losing-customers",
  title: "Your chatbot is quietly losing you customers. Here's how.",
  excerpt: "One message, three bots.",
  publishedAt: "2026-12-17T14:42:00.000000Z",
  readingTime: 6,
  image: "https://api.giantrex.net/storage/146/a.png",
  lang: "en",
  url: "https://giantrex.net/software/blog/chatbot-losing-customers",
  source: "giantrex",
};
const dev: Article = {
  slug: "cash-on-delivery-is-a-ledger-problem",
  title: "Cash on delivery is a ledger problem",
  excerpt: "Cash at the door.",
  publishedAt: "2026-10-24T15:47:34Z",
  readingTime: 5,
  image: null,
  lang: "en",
  url: "https://dev.to/derbalajr/cash-on-delivery-is-a-ledger-problem-3oec",
  source: "devto",
};
const ar: Article = {
  ...en,
  title: "الشات بوت في شركتك يُفقدك عملاءك دون أن تشعر",
  excerpt: "رسالة واحدة.",
  lang: "ar",
  url: "https://giantrex.net/ar/software/blog/chatbot-losing-customers",
};

const renderWriting = (locale: "en" | "ar", articles: Article[]) => {
  const c = getContent(locale);
  return render(<Writing locale={locale} writing={c.writing} articles={articles} newTab={c.ui.newTab} />);
};

describe("Writing", () => {
  it("renders the section, heading and lede", () => {
    renderWriting("en", [en]);
    const section = document.getElementById("writing")!;
    expect(within(section).getByRole("heading", { level: 2, name: "Writing" })).toBeInTheDocument();
    expect(section).toHaveTextContent("Notes from building software, published on the Giantrex blog and on DEV.");
  });

  it("makes the whole row one new-tab link named by the title", () => {
    renderWriting("en", [en]);
    const link = screen.getByRole("link", { name: `${en.title} (opens in new tab)` });
    expect(link).toHaveAttribute("href", en.url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link).toHaveTextContent("Giantrex blog · 6 min read · Dec 2026");
    expect(within(link).getByRole("heading", { level: 3 })).toHaveTextContent(en.title);
    expect(link.querySelector("img")).toHaveAttribute("loading", "lazy");
  });

  it("links the Arabic page on /ar with the Arabic new-tab note", () => {
    renderWriting("ar", [ar]);
    const link = screen.getByRole("link", { name: `${ar.title} (يفتح في علامة تبويب جديدة)` });
    expect(link).toHaveAttribute("href", ar.url);
    expect(link).toHaveTextContent("مدونة Giantrex · 6 دقائق قراءة · ديسمبر 2026");
    expect(screen.getByRole("heading", { level: 2, name: "مقالات" })).toBeInTheDocument();
    // Giantrex is a bidi island in the Arabic lede.
    expect(document.querySelector("#writing p bdi")).toHaveTextContent("Giantrex");
  });

  it("names DEV in a DEV article's meta line, as a bidi island on /ar", () => {
    renderWriting("ar", [dev]);
    const link = screen.getByRole("link", { name: `${dev.title} (يفتح في علامة تبويب جديدة)` });
    expect(link).toHaveAttribute("href", dev.url);
    expect(link).toHaveTextContent("DEV · 5 دقائق قراءة · أكتوبر 2026");
    expect(within(link).getByRole("heading", { level: 3 })).toHaveAttribute("lang", "en");
    expect([...link.querySelectorAll("bdi")].map((b) => b.textContent)).toContain("DEV");
  });

  it("marks an English fallback title and excerpt on /ar", () => {
    renderWriting("ar", [{ ...en }]);
    const h3 = screen.getByRole("heading", { level: 3 });
    expect(h3).toHaveAttribute("lang", "en");
    expect(h3).toHaveAttribute("dir", "ltr");
    const excerpt = screen.getByText(en.excerpt);
    expect(excerpt).toHaveAttribute("lang", "en");
    expect(excerpt).toHaveAttribute("dir", "ltr");
  });

  it("sets no lang on titles in the page's own language", () => {
    renderWriting("en", [en]);
    expect(screen.getByRole("heading", { level: 3 })).not.toHaveAttribute("lang");
  });

  it("renders a row without an image when there is none", () => {
    renderWriting("en", [{ ...en, image: null }]);
    expect(screen.getByRole("link").querySelector("img")).toBeNull();
  });

  it("renders nothing with no articles", () => {
    const { container } = renderWriting("en", []);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Home with articles", () => {
  it("places Writing after How I work and before Experience", () => {
    render(<Home locale="en" articles={[en]} />);
    const ids = Array.from(document.querySelectorAll("main > section[id]")).map((s) => s.id);
    const at = (id: string) => ids.indexOf(id);
    expect(at("writing")).toBe(at("how-i-work") + 1);
    expect(at("experience")).toBe(at("writing") + 1);
  });

  it("has no Writing section or link to it without articles", () => {
    render(<Home locale="en" />);
    expect(document.getElementById("writing")).toBeNull();
    expect(document.querySelector('a[href="#writing"]')).toBeNull();
  });
});
