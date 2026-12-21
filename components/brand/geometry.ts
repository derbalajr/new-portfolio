// Single source of the OD mark's geometry. The React <Mark> and the brand
// export script (scripts/brand/export.mts) both draw from here, so the site,
// the favicon and the avatars can never drift apart.

export const MARK_VIEWBOX = "0 0 210 120";
export const MARK_WIDTH = 210;
export const MARK_HEIGHT = 120;

export const COLORS = {
  ground: "#0A0A0A",
  field: "#F4F4F1",
  signal: "#FFC81E",
} as const;

export type MarkVariant = "full" | "favicon";
export type MarkStroke = 7 | 10 | 11;

/** Ring centre, shared by the O and (vertically) the D. */
const CX = 56;
const CY = 60;
/** Left edge of the D's outer outline. */
const D_LEFT = 118;
/** Where the D's straight run turns into its bowl. */
const D_BOWL_X = 140;

export const LIGHT = { cx: 202, cy: 108, r: 6 } as const;

/**
 * Stroke width in viewBox units for a mark drawn `px` wide. Strokes get
 * heavier as the mark shrinks so each line still lands on a whole pixel.
 */
export function strokeFor(px: number): MarkStroke {
  if (px >= 160) return 7;
  if (px >= 48) return 10;
  return 11;
}

/**
 * The favicon variant has only one line, so it can afford a heavier stroke
 * than any two-line size without the lines closing up.
 */
export const FAVICON_STROKE = 16;
/**
 * At that stroke the r48 ring and the D would touch, so the favicon draws a
 * smaller O and D and pushes the D's stem right, leaving ~1 px between them
 * at 16 px.
 */
const FAVICON_RING = 40;
const FAVICON_D_INSET = 6;

export interface Rings {
  outer: number;
  inner: number;
}

/**
 * Ring radii for a mark drawn `px` wide. A heavier stroke eats the gap
 * between the two lines, so the inner ring tightens (r34 → r30 → r26, the
 * outer to r46 at the smallest) to keep both lines distinct.
 */
export function ringsFor(px: number): Rings {
  const stroke = strokeFor(px);
  if (stroke === 7) return { outer: 48, inner: 34 };
  if (stroke === 10) return { outer: 48, inner: 30 };
  return { outer: 46, inner: 26 };
}

/**
 * The D outline that pairs with a ring of radius `r`: a straight top and
 * bottom from the D's left edge (pushed in by `inset`) into a half-circle
 * bowl of the same radius as the ring.
 */
export function dPath(r: number, inset = 0): string {
  const left = D_LEFT + inset;
  const top = CY - r;
  const bottom = CY + r;
  return `M${left} ${top} H${D_BOWL_X} A${r} ${r} 0 0 1 ${D_BOWL_X} ${bottom} H${left} Z`;
}

export interface MarkShape {
  stroke: number;
  rings: number[];
  ds: string[];
  light: boolean;
}

/** Everything needed to draw the mark at `px` wide. */
export function markShape(
  px: number,
  variant: MarkVariant = "full",
  light = false,
): MarkShape {
  if (variant === "favicon") {
    return {
      stroke: FAVICON_STROKE,
      rings: [FAVICON_RING],
      ds: [dPath(FAVICON_RING, FAVICON_D_INSET)],
      light: false,
    };
  }
  const { outer, inner } = ringsFor(px);
  return {
    stroke: strokeFor(px),
    rings: [outer, inner],
    ds: [dPath(outer), dPath(inner, outer - inner)],
    light,
  };
}

export const RING_CENTRE = { cx: CX, cy: CY } as const;
