import { render, screen, within } from "@testing-library/react";
import Home from "@/components/Home";
import { getContent } from "@/data";

const LEAD = ["akaza-travel", "the-address-erp", "rahwan", "delecato"];
const IDS = ["top", "work", "how-i-work", "experience", "references", "contact"];

const lead = (slug: string) =>
  screen.getAllByTestId("lead-card").find((c) => c.dataset.slug === slug)!;

describe("Home (en)", () => {
  const c = getContent("en");

  it("has one h1 whose accessible name is the full headline", () => {
    render(<Home locale="en" />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: c.hero.srHeadline })).toBe(h1s[0]);
  });

  it("renders both hero CTAs with their hrefs", () => {
    render(<Home locale="en" />);
    const hero = document.getElementById("top")!;
    expect(within(hero).getByRole("link", { name: "See the work" })).toHaveAttribute(
      "href",
      "#work",
    );
    const cv = within(hero).getByRole("link", { name: "Download CV" });
    expect(cv).toHaveAttribute("href", c.hero.cta.secondary.link);
    expect(cv).toHaveAttribute("hrefLang", "en");
  });

  it("has every section id and no work-with-me section", () => {
    render(<Home locale="en" />);
    for (const id of IDS) expect(document.getElementById(id), id).not.toBeNull();
    expect(document.querySelector('[id^="work-with-me"]')).toBeNull();
    expect(document.querySelector('a[href^="#work-with-me"]')).toBeNull();
  });

  it("points the nav at this page's sections and Let’s talk at #contact", () => {
    render(<Home locale="en" />);
    const header = screen.getByRole("banner");
    const hrefs = within(header)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["#work", "#how-i-work", "#references", "#contact"]));
    expect(within(header).getByRole("link", { name: "Let’s talk" })).toHaveAttribute("href", "#contact");
  });

  it("reads the nav from data, which uses the new section ids", () => {
    expect(c.nav.items.map((i) => i.link)).toEqual(["#work", "#how-i-work", "#references"]);
    expect(c.nav.cta.link).toBe("#contact");
  });

  it("lists lead blocks in order, each with a name link and a case-study link", () => {
    render(<Home locale="en" />);
    const cards = screen.getAllByTestId("lead-card");
    expect(cards.map((card) => card.dataset.slug)).toEqual(LEAD);
    cards.forEach((card, i) => {
      const href = `/work/${LEAD[i]}`;
      const focusable = within(card)
        .getAllByRole("link")
        .filter((a) => a.getAttribute("href") === href);
      // Name + "Read the case study"; the screenshot link is hidden and untabbable.
      expect(focusable).toHaveLength(2);
      expect(within(card).getByRole("link", { name: /^Read the case study/ })).toHaveAttribute(
        "href",
        href,
      );
      const frame = card.querySelector(`a[aria-hidden="true"][href="${href}"]`)!;
      expect(frame).toHaveAttribute("tabindex", "-1");
    });
  });

  it("shows screenshots whole, never cropped", () => {
    render(<Home locale="en" />);
    for (const card of screen.getAllByTestId("lead-card")) {
      const img = card.querySelector("img:not(.gx-credit-mark)")!;
      expect(img).toHaveClass("w-full", "h-auto");
      expect(img.className).not.toMatch(/object-cover|aspect-/);
      // The real pixel size from the data, not one forced ratio.
      const p = c.projects.find((x) => x.slug === card.dataset.slug)!;
      expect(img).toHaveAttribute("width", String(p.image!.width));
      expect(img).toHaveAttribute("height", String(p.image!.height));
      // Home frames stay lazy; only the case-study hero frame is eager.
      expect(img).toHaveAttribute("loading", "lazy");
    }
  });

  it("marks Rahwan offline, not holding", () => {
    render(<Home locale="en" />);
    expect(lead("rahwan")).toHaveTextContent("Offline");
    expect(lead("rahwan")).not.toHaveTextContent("Holding");
    expect(lead("akaza-travel")).toHaveTextContent("Holding");
  });

  it("frames The Address as a team project with my part, not a must-never", () => {
    render(<Home locale="en" />);
    const address = lead("the-address-erp");
    expect(address).toHaveTextContent("Team project");
    expect(address).toHaveTextContent("My part:");
    expect(address).not.toHaveTextContent("Must never:");
    expect(lead("delecato")).toHaveTextContent("Must never:");
  });

  it("credits Giantrex on Akaza and Rahwan only", () => {
    render(<Home locale="en" />);
    const hasGiantrex = (slug: string) =>
      !!lead(slug).querySelector('a[href^="https://giantrex.net"]');
    expect(hasGiantrex("akaza-travel")).toBe(true);
    expect(hasGiantrex("rahwan")).toBe(true);
    expect(hasGiantrex("delecato")).toBe(false);
    expect(hasGiantrex("the-address-erp")).toBe(false);
  });

  it("groups the other projects under Built with Giantrex and Also built", () => {
    render(<Home locale="en" />);
    const work = document.getElementById("work")!;
    expect(
      within(work).getAllByRole("heading", { level: 3, name: /Built with Giantrex/ }),
    ).toHaveLength(1);
    expect(within(work).getByRole("heading", { level: 3, name: "Also built" })).toBeInTheDocument();
    // Linked when public, plain text when private.
    const erp = screen.getByTestId("project-giantrex-erp");
    expect(within(erp).getByRole("link")).toHaveAttribute("href", "https://erp.giantrex.net/");
    expect(within(screen.getByTestId("project-blue-banana")).queryByRole("link")).toBeNull();
    expect(within(screen.getByTestId("project-akaza-education")).getByRole("link")).toHaveAttribute(
      "href",
      "https://www.akaza-education.de/en",
    );
    expect(within(screen.getByTestId("project-klangwelt")).getByRole("link")).toHaveAttribute(
      "href",
      "https://klangwelt-tas.de",
    );
  });

  it("links AKAZA Education's Arabic site on /ar", () => {
    render(<Home locale="ar" />);
    expect(within(screen.getByTestId("project-akaza-education")).getByRole("link")).toHaveAttribute(
      "href",
      "https://www.akaza-education.de/ar",
    );
  });

  it("links Tiba, and marks linked names as links: signal arrow and new-tab note", () => {
    render(<Home locale="en" />);
    const tiba = within(screen.getByTestId("project-tiba")).getByRole("link", {
      name: /^Tiba International Trading\s*\(opens in new tab\)$/,
    });
    expect(tiba).toHaveAttribute("href", "https://www.tibagrosshandel.com/en");
    expect(tiba).toHaveAttribute("target", "_blank");
    for (const slug of ["tiba", "giantrex-erp"]) {
      const a = within(screen.getByTestId(`project-${slug}`)).getByRole("link");
      expect(a).toHaveClass("poster-name-link");
      expect(a.querySelector('[aria-hidden="true"]')).toHaveTextContent("↗");
    }
  });

  it("shows the three featured quotes, verbatim", () => {
    render(<Home locale="en" />);
    const refs = document.getElementById("references")!;
    const quotes = refs.querySelectorAll("blockquote");
    const featured = c.testimonials.filter((t) => t.featured);
    expect(quotes).toHaveLength(3);
    quotes.forEach((q, i) => expect(q).toHaveTextContent(featured[i].quote));
  });

  it("asks no Hiring? or Have a project? questions", () => {
    const { container } = render(<Home locale="en" />);
    expect(container).not.toHaveTextContent("Hiring?");
    expect(container).not.toHaveTextContent("Have a project?");
  });

  it("offers four ways to talk, the CV in English, and links mo3gza", () => {
    render(<Home locale="en" />);
    const contact = document.getElementById("contact")!;
    expect(within(contact).getByRole("link", { name: c.talk.email.text })).toHaveAttribute(
      "href",
      c.talk.email.link,
    );
    const cv = within(contact).getByRole("link", { name: /Download CV/ });
    expect(cv).toHaveAttribute("hrefLang", "en");
    expect(cv).toHaveAttribute("href", c.talk.cv.link);
    expect(within(contact).getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      c.talk.linkedin.link,
    );
    expect(within(contact).getByRole("link", { name: /Upwork/ })).toHaveAttribute(
      "href",
      c.talk.upwork.link,
    );
    const how = document.getElementById("how-i-work")!;
    expect(within(how).getByRole("link", { name: /mo3gza/ })).toHaveAttribute(
      "href",
      "https://github.com/derbalajr/mo3gza",
    );
  });

  it("lists every role, Giantrex as a credit", () => {
    render(<Home locale="en" />);
    const xp = document.getElementById("experience")!;
    for (const r of c.roles) expect(xp).toHaveTextContent(r.title);
    expect(xp.querySelector('a[href="https://giantrex.net/"]')).not.toBeNull();
  });

  it("shows every contact in the footer", () => {
    render(<Home locale="en" />);
    const footer = screen.getByRole("contentinfo");
    for (const s of c.contact.socials) {
      expect(within(footer).getByRole("link", { name: new RegExp(s.name) })).toHaveAttribute(
        "href",
        s.url,
      );
    }
  });

  it("switches to Arabic", () => {
    render(<Home locale="en" />);
    const sw = screen.getByRole("link", { name: "العربية" });
    expect(sw).toHaveAttribute("href", "/ar");
    expect(sw).toHaveAttribute("hrefLang", "ar");
  });
});

describe("Home (ar)", () => {
  it("isolates each name in the Also built runs, separators outside", () => {
    render(<Home locale="ar" />);
    const items = getContent("ar").projects.filter((p) => p.tier !== "lead");
    for (const p of items) {
      const li = screen.getByTestId(`project-${p.slug}`);
      const bdi = li.querySelector("bdi")!;
      expect(bdi, p.slug).not.toBeNull();
      expect(bdi.textContent).toContain(p.name);
      expect(bdi.textContent).not.toContain("/");
    }
  });

  it("keeps Latin names whole and glues each slash to the name before it", () => {
    render(<Home locale="ar" />);
    const items = getContent("ar").projects.filter((p) => p.tier !== "lead");
    for (const p of items) {
      const unit = screen.getByTestId(`project-${p.slug}`).querySelector('[data-testid="name-run-unit"]')!;
      const latin = !/[\u0600-\u06ff]/.test(p.name);
      expect(unit.classList.contains("inline-block"), p.slug).toBe(latin);
    }
    for (const sep of screen.getAllByTestId("name-run-sep")) {
      // Inside the name's unit, after a no-break space: no line starts with "/".
      expect(sep.textContent).toBe("\u00a0/");
      expect(sep.parentElement?.dataset.testid).toBe("name-run-unit");
    }
  });

  it("links Tiba's Arabic page", () => {
    render(<Home locale="ar" />);
    expect(within(screen.getByTestId("project-tiba")).getByRole("link")).toHaveAttribute(
      "href",
      "https://www.tibagrosshandel.com/ar",
    );
    // Latin name: its arrow points along LTR, not mirrored.
    const arrow = (slug: string) =>
      screen.getByTestId(`project-${slug}`).querySelector('a [aria-hidden="true"]')!;
    expect(arrow("tiba")).not.toHaveClass("dir-flip");
    expect(arrow("egyptian-customs")).toHaveClass("dir-flip");
  });

  it("has one h1 named by the Arabic headline", () => {
    render(<Home locale="ar" />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: getContent("ar").hero.srHeadline }),
    ).toBeInTheDocument();
  });

  it("has the same section ids", () => {
    render(<Home locale="ar" />);
    for (const id of IDS) expect(document.getElementById(id), id).not.toBeNull();
  });

  it("prefixes lead case-study links with /ar", () => {
    render(<Home locale="ar" />);
    screen.getAllByTestId("lead-card").forEach((card, i) => {
      const hrefs = within(card)
        .getAllByRole("link")
        .map((a) => a.getAttribute("href"));
      expect(hrefs).toContain(`/ar/work/${LEAD[i]}`);
    });
  });
});

describe("Home accessibility", () => {
  it("starts with a skip link to #main", () => {
    const { container } = render(<Home locale="en" />);
    const first = container.querySelector("a, button")!;
    expect(first).toHaveAttribute("href", "#main");
    expect(first).toHaveTextContent("Skip to content");
    expect(document.getElementById("main")?.tagName).toBe("MAIN");
  });

  it("localizes the skip link", () => {
    const { container } = render(<Home locale="ar" />);
    expect(container.querySelector("a")).toHaveTextContent("تخطَّ إلى المحتوى");
  });

  it("keeps quote marks out of the quote text", () => {
    render(<Home locale="en" />);
    document.querySelectorAll("#references blockquote p").forEach((q) => {
      expect(q.textContent).not.toMatch(/[“”«»]/);
    });
  });

  it("hides the visual headline lines from assistive tech", () => {
    render(<Home locale="en" />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.querySelector('[aria-hidden="true"]')).toHaveTextContent("Can’t");
  });
});

describe("Let’s talk", () => {
  it("says what Omar takes on, not a list of channels", () => {
    render(<Home locale="en" />);
    const section = document.getElementById("contact")!;
    expect(section).toHaveTextContent(
      "I take on senior roles and builds where the money or the operations can’t break. Tell me what you’re working on.",
    );
    expect(section.textContent).not.toMatch(/Open to|milestone|Product builds/);
  });

  it("says it in Arabic on /ar", () => {
    render(<Home locale="ar" />);
    const section = document.getElementById("contact")!;
    expect(section).toHaveTextContent(
      "أعمل في أدوار هندسية عليا وأبني أنظمة لا يحتمل فيها المال أو التشغيل أي خطأ. أخبرني بما تعمل عليه.",
    );
    expect(section.textContent).not.toMatch(/متاح|على مراحل/);
  });
});

it("lists AuraKore ERP under Also built, linked", () => {
  render(<Home locale="en" />);
  const row = screen.getByTestId("project-aurakore-erp");
  expect(within(row).getByRole("link")).toHaveAttribute("href", "https://aurakore.ai/erp");
});
