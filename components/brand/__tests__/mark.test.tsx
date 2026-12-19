import { render } from "@testing-library/react";
import { Mark } from "@/components/brand/Mark";
import { MARK_VIEWBOX, markShape, strokeFor } from "@/components/brand/geometry";

it("strokeFor scales up as size shrinks", () => {
  expect([strokeFor(300), strokeFor(56), strokeFor(30)]).toEqual([7, 10, 11]);
});

it("strokeFor thresholds sit at 160 and 48", () => {
  expect([strokeFor(160), strokeFor(159), strokeFor(48), strokeFor(47)]).toEqual([7, 10, 10, 11]);
});

it("uses the shared viewBox", () => {
  const { container } = render(<Mark size={200} tone="field" />);
  expect(container.firstElementChild).toHaveAttribute("viewBox", MARK_VIEWBOX);
  expect(MARK_VIEWBOX).toBe("0 0 210 120");
});

it("full mark has two rings, two D paths and the signal light", () => {
  const { container } = render(<Mark size={200} tone="field" light />);
  expect(container.querySelectorAll("circle[stroke]").length).toBe(2);
  expect(container.querySelectorAll("path").length).toBe(2);
  expect(container.querySelector('circle[fill="#FFC81E"]')).not.toBeNull();
});

it("light is off by default", () => {
  const { container } = render(<Mark size={200} tone="field" />);
  expect(container.querySelector('circle[fill="#FFC81E"]')).toBeNull();
});

it("tone sets the stroke colour", () => {
  const field = render(<Mark size={200} tone="field" />).container;
  const ground = render(<Mark size={200} tone="ground" />).container;
  expect(field.querySelector("circle")).toHaveAttribute("stroke", "#F4F4F1");
  expect(ground.querySelector("circle")).toHaveAttribute("stroke", "#0A0A0A");
});

it("favicon variant is single-line with no light", () => {
  const { container } = render(<Mark size={16} tone="field" variant="favicon" light />);
  expect(container.querySelectorAll("circle").length).toBe(1);
  expect(container.querySelectorAll("path").length).toBe(1);
});

it("decorative unless titled", () => {
  expect(render(<Mark size={40} tone="field" />).container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  expect(render(<Mark size={40} tone="field" title="Omar Derbala" />).getByRole("img")).toBeInTheDocument();
});

it("large mark draws the spec geometry verbatim", () => {
  const { container } = render(<Mark size={300} tone="field" light />);
  const rs = [...container.querySelectorAll("circle[stroke]")].map((c) => c.getAttribute("r"));
  const ds = [...container.querySelectorAll("path")].map((p) => p.getAttribute("d"));
  expect(rs).toEqual(["48", "34"]);
  expect(ds).toEqual([
    "M118 12 H140 A48 48 0 0 1 140 108 H118 Z",
    "M132 26 H140 A34 34 0 0 1 140 94 H132 Z",
  ]);
  const light = container.querySelector('circle[fill="#FFC81E"]');
  expect([light?.getAttribute("cx"), light?.getAttribute("cy"), light?.getAttribute("r")]).toEqual(["202", "108", "6"]);
});

it("small marks tighten the inner ring so both lines stay distinct", () => {
  const radii = (size: number) =>
    [...render(<Mark size={size} tone="field" />).container.querySelectorAll("circle[stroke]")].map((c) =>
      c.getAttribute("r"),
    );
  expect(radii(56)).toEqual(["48", "30"]);
  expect(radii(30)).toEqual(["46", "26"]);
});

it("favicon O and D keep a clear gap at their heavier stroke", () => {
  const shape = markShape(16, "favicon");
  const ringRight = 56 + shape.rings[0] + shape.stroke / 2;
  const dLeft = Number(/^M(\d+)/.exec(shape.ds[0])![1]) - shape.stroke / 2;
  // ≥ 12 units is ~1 px at 16 px wide.
  expect(dLeft - ringRight).toBeGreaterThanOrEqual(12);
});
