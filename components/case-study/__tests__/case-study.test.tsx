import { render, screen, within } from "@testing-library/react";
import { getCaseStudy, caseStudySlugs } from "@/data/selectors";
import * as en from "@/data/en";
import * as ar from "@/data/ar";
import { CaseStudyPage } from "@/components/case-study/CaseStudyPage";
import { Bidi } from "@/components/case-study/Bidi";
import { Diagram } from "@/components/diagrams";
import EnPage, { generateStaticParams } from "@/app/(en)/work/[slug]/page";
import ArPage from "@/app/(ar)/ar/work/[slug]/page";
import { generateMetadata } from "@/app/(en)/work/[slug]/page";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("case-study routes", () => {
  it("unknown slugs have no case study and the page calls notFound()", async () => {
    expect(getCaseStudy("en", "nope")).toBeUndefined();
    await expect(EnPage(params("nope"))).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(ArPage(params("nope"))).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("statically generates exactly the four lead slugs", () => {
    // Unknown slugs 404 through notFound() (see below and e2e/smoke.spec.ts),
    // not dynamicParams = false, which makes Next 16 log NoFallbackError.
    expect(generateStaticParams()).toEqual(caseStudySlugs().map((slug) => ({ slug })));
    expect(caseStudySlugs()).toHaveLength(4);
  });

  it("metadata has a canonical and en/ar/x-default alternates", async () => {
    const m = await generateMetadata(params("rahwan"));
    expect(m.alternates?.canonical).toBe("https://www.derbalajr.com/work/rahwan");
    expect(m.alternates?.languages).toEqual({
      en: "https://www.derbalajr.com/work/rahwan",
      ar: "https://www.derbalajr.com/ar/work/rahwan",
      "x-default": "https://www.derbalajr.com/work/rahwan",
    });
  });
});

describe.each(caseStudySlugs())("%s", (slug) => {
  it("renders the template with the diagram and a next link (en)", () => {
    render(<CaseStudyPage locale="en" slug={slug} />);
    expect(screen.getByRole("heading", { name: en.ui.caseStudy.failure })).toBeInTheDocument();
    const cs = getCaseStudy("en", slug)!;
    expect(screen.getByRole("img", { name: cs.caseStudy.howItHolds.diagramCaption })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(en.ui.caseStudy.next) })).toBeInTheDocument();
  });

  it("renders the Arabic headings (ar)", () => {
    render(<CaseStudyPage locale="ar" slug={slug} />);
    expect(screen.getByRole("heading", { name: ar.ui.caseStudy.failure })).toBeInTheDocument();
    const cs = getCaseStudy("ar", slug)!;
    expect(screen.getByRole("img", { name: cs.caseStudy.howItHolds.diagramCaption })).toBeInTheDocument();
  });

  it("every digit run in Arabic text sits inside a <bdi>", () => {
    const { container } = render(<CaseStudyPage locale="ar" slug={slug} />);
    const root = container.cloneNode(true) as HTMLElement;
    root.querySelectorAll("svg").forEach((s) => s.remove());
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const bad: string[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (/\d/.test(n.textContent ?? "") && !n.parentElement?.closest("bdi")) bad.push(n.textContent!);
    }
    expect(bad).toEqual([]);
  });
});

describe("next / previous wrap", () => {
  it("Delecato's next case study is Akaza", () => {
    render(<CaseStudyPage locale="en" slug="delecato" />);
    const next = screen.getByRole("link", { name: new RegExp(en.ui.caseStudy.next) });
    expect(next).toHaveAttribute("href", "/work/akaza-travel");
    expect(within(next).getByText("Akaza Travel")).toBeInTheDocument();
  });

  it("Akaza's previous case study is Delecato, with ar paths in ar", () => {
    render(<CaseStudyPage locale="ar" slug="akaza-travel" />);
    const prev = screen.getByRole("link", { name: new RegExp(ar.ui.caseStudy.previous) });
    expect(prev).toHaveAttribute("href", "/ar/work/delecato");
  });
});

describe("links", () => {
  it("the-address-erp has no outbound link", () => {
    const { container } = render(<CaseStudyPage locale="en" slug="the-address-erp" />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.filter((h) => h?.startsWith("http"))).toEqual([]);
  });

  it("rahwan links its dev.to write-up, never a live site", () => {
    render(<CaseStudyPage locale="en" slug="rahwan" />);
    const a = screen.getByRole("link", { name: new RegExp(en.ui.readArticle) });
    expect(a.getAttribute("href")).toMatch(/^https:\/\/dev\.to\//);
    expect(document.body.textContent).not.toMatch(/live site/i);
  });

  it("links back to the home page of its locale", () => {
    render(<CaseStudyPage locale="ar" slug="rahwan" />);
    expect(screen.getByRole("link", { name: ar.ui.caseStudy.home })).toHaveAttribute("href", "/ar");
  });
});

describe("poster redesign", () => {
  it("the-address-erp shows My part, the Team project tag and a framed screenshot", () => {
    render(<CaseStudyPage locale="en" slug="the-address-erp" />);
    const box = screen.getByTestId("my-part");
    expect(within(box).getByText("My part:")).toBeInTheDocument();
    expect(box.textContent).toContain("seven modules");
    expect(screen.getByText("Team project")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /CRM overview dashboard/ })).toBeInTheDocument();
    // My part comes before "The failure it prevents".
    const failure = screen.getByRole("heading", { name: en.ui.caseStudy.failure });
    expect(box.compareDocumentPosition(failure) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("other case studies have no My part box or Team project tag", () => {
    render(<CaseStudyPage locale="en" slug="akaza-travel" />);
    expect(screen.queryByTestId("my-part")).toBeNull();
    expect(screen.queryByText("Team project")).toBeNull();
  });

  it("rahwan has no 2M figure in either language", () => {
    for (const locale of ["en", "ar"] as const) {
      const { container, unmount } = render(<CaseStudyPage locale={locale} slug="rahwan" />);
      expect(container.textContent).not.toMatch(/2M/);
      unmount();
    }
  });

  it("has the home nav with links back to home sections", () => {
    render(<CaseStudyPage locale="en" slug="rahwan" />);
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: en.nav.cta.text })).toHaveAttribute("href", "/#contact");
    expect(within(header).getAllByRole("link").map((a) => a.getAttribute("href"))).toContain("/#work");
  });

  it("arabic nav points at /ar sections and the English twin", () => {
    render(<CaseStudyPage locale="ar" slug="rahwan" />);
    const header = screen.getByRole("banner");
    const hrefs = within(header).getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["/ar#work", "/ar#contact", "/work/rahwan"]));
  });

  it("shows the Giantrex credit for venture projects only", () => {
    const { container, unmount } = render(<CaseStudyPage locale="en" slug="akaza-travel" />);
    expect(container.querySelector(".gx-credit")).not.toBeNull();
    unmount();
    const r = render(<CaseStudyPage locale="en" slug="the-address-erp" />);
    expect(r.container.querySelector(".gx-credit")).toBeNull();
  });
});

describe("Bidi", () => {
  it("isolates Latin and number runs", () => {
    const { container } = render(<p><Bidi text="يسمح Stripe بتحصيل 15 دقيقة" /></p>);
    expect([...container.querySelectorAll("bdi")].map((b) => b.textContent)).toEqual(["Stripe", "15"]);
    expect(container.textContent).toBe("يسمح Stripe بتحصيل 15 دقيقة");
  });
});

describe("Diagram", () => {
  it("sits in a focusable, labelled region that scrolls on narrow screens", () => {
    render(<Diagram id="akaza-saga" locale="en" />);
    const caption = getCaseStudy("en", "akaza-travel")!.caseStudy.howItHolds.diagramCaption;
    const region = screen.getByRole("region", { name: caption });
    expect(region).toHaveAttribute("tabIndex", "0");
    expect(region).toHaveClass("overflow-x-auto");
    expect(region.querySelector("svg")).toHaveClass("min-w-[880px]");
  });

  it("mirrors the flow in Arabic", () => {
    const enSvg = render(<Diagram id="rahwan-custody" locale="en" />).container.innerHTML;
    const arSvg = render(<Diagram id="rahwan-custody" locale="ar" />).container.innerHTML;
    expect(arSvg).not.toBe(enSvg);
  });
});

describe("final review fixes", () => {
  it("starts with a skip link to <main id=main>, localized", () => {
    for (const [locale, label] of [
      ["en", "Skip to content"],
      ["ar", "تخطَّ إلى المحتوى"],
    ] as const) {
      const { container, unmount } = render(<CaseStudyPage locale={locale} slug="akaza-travel" />);
      const first = container.querySelector("a, button")!;
      expect(first).toHaveAttribute("href", "#main");
      expect(first).toHaveTextContent(label);
      expect(document.getElementById("main")?.tagName).toBe("MAIN");
      unmount();
    }
  });

  it("mirrors the back arrow in RTL (dir-flip)", () => {
    render(<CaseStudyPage locale="ar" slug="rahwan" />);
    const back = screen.getByRole("link", { name: ar.ui.caseStudy.home });
    expect(back.querySelector('[aria-hidden="true"]')).toHaveClass("dir-flip");
  });

  it("loads the first-viewport screenshot eagerly at its real size", () => {
    render(<CaseStudyPage locale="en" slug="the-address-erp" />);
    const img = screen.getByRole("img", { name: /CRM overview dashboard/ });
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("fetchpriority", "high");
    expect(img).toHaveAttribute("width", "1600");
    expect(img).toHaveAttribute("height", "913");
    expect(img.className).not.toMatch(/aspect-/);
  });
});
