import { render, screen } from "@testing-library/react";
import { Cv } from "@/components/cv/Cv";
import { BANNED } from "@/data/banned";
import * as en from "@/data/en";
import { projectsByTier } from "@/data/selectors";

describe("<Cv />", () => {
  it("renders the header: mark, name, title line and contacts", () => {
    const { container } = render(<Cv />);
    const header = container.querySelector("header")!;
    expect(header.querySelector("svg")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("OMAR DERBALA");
    expect(header).toHaveTextContent("Senior Software Engineer · CTO & Partner, Giantrex");
    for (const text of [
      "derbalajr@gmail.com",
      "linkedin.com/in/derbalajr",
      "github.com/derbalajr",
      "derbalajr.com",
    ]) {
      expect(header).toHaveTextContent(text);
    }
    expect(container.textContent).not.toMatch(/\+20|201111293179|wa\.me/);
  });

  it("shows the Upwork standing on the freelance role line, once", () => {
    const { container } = render(<Cv />);
    const line = Array.from(container.querySelectorAll(".cv-at")).find((el) =>
      el.textContent?.includes("Upwork"),
    )!;
    expect(line).toHaveTextContent("Upwork — Top Rated, 100% Job Success");
    expect(line.textContent!.match(/Top Rated/g)).toHaveLength(1);
  });

  it("lists every role title", () => {
    render(<Cv />);
    for (const r of en.roles) {
      expect(screen.getAllByText(r.title).length).toBeGreaterThan(0);
    }
  });

  it("lists the four lead systems with their status labels", () => {
    const { container } = render(<Cv />);
    const leads = projectsByTier("en", "lead");
    expect(leads).toHaveLength(4);
    const items = container.querySelectorAll("[data-testid=cv-system]");
    expect(items).toHaveLength(4);
    leads.forEach((p, i) => {
      expect(items[i]).toHaveTextContent(p.name);
      expect(items[i]).toHaveTextContent(p.oneLine);
      expect(items[i]).toHaveTextContent(en.ui.status[p.status]);
    });
    const rahwan = Array.from(items).find((el) => el.textContent?.includes("Rahwan"))!;
    expect(rahwan).toHaveTextContent("OFFLINE");
  });

  it("contains no banned string", () => {
    const { container } = render(<Cv />);
    const text = container.textContent ?? "";
    const html = container.innerHTML;
    for (const re of BANNED) {
      expect(text).not.toMatch(re);
      expect(html).not.toMatch(re);
    }
  });
});

describe("/cv page", () => {
  it("is noindex and left out of the sitemap", async () => {
    const { metadata } = await import("@/app/(en)/cv/page");
    expect(metadata.robots).toMatchObject({ index: false });
    const { default: sitemap } = await import("@/app/sitemap");
    expect(sitemap().some((e) => e.url.includes("/cv"))).toBe(false);
  });
});
