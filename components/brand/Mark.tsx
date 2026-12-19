import {
  COLORS,
  LIGHT,
  MARK_HEIGHT,
  MARK_VIEWBOX,
  MARK_WIDTH,
  RING_CENTRE,
  markShape,
  type MarkVariant,
} from "./geometry";

export interface MarkProps {
  /** Rendered width in CSS px. Also picks stroke weight and ring spacing. */
  size: number;
  /** Stroke colour. */
  tone: "field" | "ground";
  variant?: MarkVariant;
  /** Draw the signal light. Ignored by the favicon variant. */
  light?: boolean;
  /** Accessible name. Without one the mark is decorative. */
  title?: string;
}

/** The OD doubled-stroke mark. Geometry lives in ./geometry. */
export function Mark({ size, tone, variant = "full", light = false, title }: MarkProps) {
  const shape = markShape(size, variant, light);
  const stroke = COLORS[tone];
  const a11y = title ? { role: "img" } : { "aria-hidden": true as const };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={MARK_VIEWBOX}
      width={size}
      height={(size * MARK_HEIGHT) / MARK_WIDTH}
      fill="none"
      {...a11y}
    >
      {title ? <title>{title}</title> : null}
      {shape.rings.map((r) => (
        <circle
          key={`o${r}`}
          cx={RING_CENTRE.cx}
          cy={RING_CENTRE.cy}
          r={r}
          stroke={stroke}
          strokeWidth={shape.stroke}
        />
      ))}
      {shape.ds.map((d) => (
        <path key={d} d={d} stroke={stroke} strokeWidth={shape.stroke} strokeLinejoin="miter" />
      ))}
      {shape.light ? <circle cx={LIGHT.cx} cy={LIGHT.cy} r={LIGHT.r} fill={COLORS.signal} /> : null}
    </svg>
  );
}
