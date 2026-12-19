import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";

describe("StatusLabel", () => {
  it("holding is signal with a filled glyph", () => {
    const { container } = render(<StatusLabel status="holding" label="HOLDING" />);
    const el = container.firstElementChild!;
    expect(el).toHaveClass("text-signal");
    expect(el).toHaveTextContent("● HOLDING");
  });

  it("offline is mute with a hollow glyph, never signal", () => {
    const { container } = render(<StatusLabel status="offline" label="OFFLINE" />);
    const el = container.firstElementChild!;
    expect(el).toHaveClass("text-mute");
    expect(el).not.toHaveClass("text-signal");
    expect(el).toHaveTextContent("○ OFFLINE");
  });

  it.each([
    ["in-progress", "◐ IN PROGRESS", "IN PROGRESS"],
    ["handed-over", "○ HANDED OVER", "HANDED OVER"],
  ] as const)("%s is mute", (status, text, label) => {
    const { container } = render(<StatusLabel status={status} label={label} />);
    const el = container.firstElementChild!;
    expect(el).toHaveClass("text-mute");
    expect(el).not.toHaveClass("text-signal");
    expect(el).toHaveTextContent(text);
  });

  it("is mono uppercase", () => {
    const { container } = render(<StatusLabel status="holding" label="Holding" />);
    expect(container.firstElementChild).toHaveClass("font-mono", "uppercase");
  });
});

describe("DoubledRule", () => {
  it("is hidden from assistive tech", () => {
    const { container } = render(<DoubledRule />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("draws a field line over a signal line", () => {
    const { container } = render(<DoubledRule />);
    const lines = container.firstElementChild!.children;
    expect(lines).toHaveLength(2);
    expect(lines[0]).toHaveClass("bg-field", "h-[3px]");
    expect(lines[1]).toHaveClass("bg-signal", "h-[3px]");
  });

  it("animates only when asked", () => {
    const still = render(<DoubledRule />).container.firstElementChild!;
    expect(still).not.toHaveClass("animate-draw-rule");
    const moving = render(<DoubledRule animate className="x" />).container.firstElementChild!;
    expect(moving).toHaveClass("animate-draw-rule", "x");
  });

  it("motion is switched off under prefers-reduced-motion", () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    render(<DoubledRule animate />);
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
    const css = readFileSync(join(process.cwd(), "app/theme.css"), "utf8");
    const block = css.match(/@media \(prefers-reduced-motion: reduce\)\s*{([^@]*?animation: none[^}]*})/g)?.join("\n") ?? "";
    expect(block).toContain(".animate-draw-rule");
    expect(block).toContain(".animate-pulse-light");
    expect(block).toContain("animation: none");
  });
});

describe("ButtonLink", () => {
  it("renders a link with a 44px minimum target", () => {
    render(<ButtonLink href="/x" variant="signal">Go</ButtonLink>);
    const a = screen.getByRole("link", { name: "Go" });
    expect(a).toHaveAttribute("href", "/x");
    expect(a).toHaveClass("min-h-[44px]", "bg-signal", "text-ground");
  });

  it("outline variant has a border and no signal fill", () => {
    render(<ButtonLink href="/y" variant="outline">Out</ButtonLink>);
    const a = screen.getByRole("link", { name: "Out" });
    expect(a).toHaveClass("min-h-[44px]", "border");
    expect(a).not.toHaveClass("bg-signal");
  });
});
