import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "@/components/Home";
import { getContent } from "@/data";

const LEAD = ["akaza-travel", "the-address-erp", "rahwan", "delecato"];

describe("Home (en)", () => {
  it("has one h1 with the headline", () => {
    render(<Home locale="en" />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Systems that can't fail.");
  });

  it("renders both hero CTAs with their hrefs", () => {
    render(<Home locale="en" />);
    const hero = document.getElementById("top")!;
    expect(
      within(hero).getByRole("link", { name: "Hiring? CV & case studies" }),
    ).toHaveAttribute("href", "#work-with-me-role");
    expect(
      within(hero).getByRole("link", { name: "Have a project? Start one" }),
    ).toHaveAttribute("href", "#work-with-me-project");
  });

  it("has every section id", () => {
    render(<Home locale="en" />);
    for (const id of [
      "systems",
      "how-i-work",
      "work-with-me",
      "work-with-me-role",
      "work-with-me-project",
      "references",
    ]) {
      expect(document.getElementById(id), id).not.toBeNull();
    }
  });

  it("lists lead cards in order, each linking to its case study", () => {
    render(<Home locale="en" />);
    const cards = screen.getAllByTestId("lead-card");
    expect(cards.map((c) => c.dataset.slug)).toEqual(LEAD);
    cards.forEach((card, i) => {
      const hrefs = within(card)
        .getAllByRole("link")
        .map((a) => a.getAttribute("href"));
      expect(hrefs).toContain(`/work/${LEAD[i]}`);
    });
  });

  it("marks Rahwan offline, not holding", () => {
    render(<Home locale="en" />);
    const rahwan = screen
      .getAllByTestId("lead-card")
      .find((c) => c.dataset.slug === "rahwan")!;
    expect(rahwan).toHaveTextContent("○ OFFLINE");
    expect(rahwan).not.toHaveTextContent("HOLDING");
  });

  it("uses signal text only on holding labels", () => {
    const { container } = render(<Home locale="en" />);
    const signalText = container.querySelectorAll(".text-signal");
    expect(signalText.length).toBeGreaterThan(0);
    signalText.forEach((el) => expect(el).toHaveTextContent("● HOLDING"));
  });

  it("renders no project link for projects without one", () => {
    render(<Home locale="en" />);
    const blue = screen.getByTestId("project-blue-banana");
    expect(within(blue).queryByRole("link")).toBeNull();
    const giantrex = screen.getByTestId("project-giantrex-erp");
    expect(
      within(giantrex).getByRole("link", { name: /erp\.giantrex\.net/ }),
    ).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("offers the CV in English and links the mo3gza repo", () => {
    render(<Home locale="en" />);
    const role = document.getElementById("work-with-me-role")!;
    const cv = within(role).getByRole("link", { name: /Download CV/ });
    expect(cv).toHaveAttribute("hrefLang", "en");
    expect(cv).toHaveAttribute("href", "/Omar_Derbala_Senior_Software_Engineer.pdf");
    const how = document.getElementById("how-i-work")!;
    expect(
      within(how).getByRole("link", { name: /github\.com\/derbalajr\/mo3gza/ }),
    ).toHaveAttribute("href", "https://github.com/derbalajr/mo3gza");
  });

  it("shows every testimonial and every contact", () => {
    render(<Home locale="en" />);
    const c = getContent("en");
    const refs = document.getElementById("references")!;
    for (const t of c.testimonials) expect(refs).toHaveTextContent(t.name);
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
    const sw = screen.getAllByRole("link", { name: "العربية" })[0];
    expect(sw).toHaveAttribute("href", "/ar");
    expect(sw).toHaveAttribute("hrefLang", "ar");
  });
});

describe("Home (ar)", () => {
  it("prefixes lead case-study links with /ar", () => {
    render(<Home locale="ar" />);
    const cards = screen.getAllByTestId("lead-card");
    cards.forEach((card, i) => {
      const hrefs = within(card)
        .getAllByRole("link")
        .map((a) => a.getAttribute("href"));
      expect(hrefs).toContain(`/ar/work/${LEAD[i]}`);
    });
  });

  it("has one h1", () => {
    render(<Home locale="ar" />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});

describe("Home accessibility fixes", () => {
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

  it("renders quotes without literal quote marks", () => {
    render(<Home locale="en" />);
    const quotes = document.querySelectorAll("#references blockquote p");
    expect(quotes.length).toBeGreaterThan(0);
    quotes.forEach((q) => {
      expect(q.textContent).not.toMatch(/[“”«»]/);
      expect(q).toHaveClass("quote-marks");
    });
  });

  it("Escape closes the menu and returns focus to the toggle", () => {
    render(<Home locale="en" />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(toggle);
  });
});
