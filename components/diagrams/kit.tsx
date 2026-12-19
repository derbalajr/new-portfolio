import { COLORS } from "@/components/brand/geometry";
import type { Locale } from "@/data/types";

// The diagrams' shared drawing kit. Every coordinate is written for a
// left-to-right reading; `mirror` flips x for Arabic so the flow runs from the
// reading edge. Text is never mirrored: labels are English mono in both
// locales, centred on their (mirrored) anchor.

export const W = 960;

export type Pt = [number, number];

export function mirrorFor(locale: Locale) {
  return (x: number) => (locale === "ar" ? W - x : x);
}

const LINE = "#3A3A36";
const MUTE = "#B8B8B2";

type Tone = "field" | "signal" | "mute";
const STROKE: Record<Tone, string> = { field: COLORS.field, signal: COLORS.signal, mute: MUTE };

/** A node: two nested outlines, the identity's doubled stroke. */
export function Node({
  cx,
  cy,
  w,
  h = 56,
  label,
  sub,
  tone = "field",
  m,
}: {
  cx: number;
  cy: number;
  w: number;
  h?: number;
  label: string;
  sub?: string;
  tone?: Tone;
  m: (x: number) => number;
}) {
  const x = m(cx) - w / 2;
  const y = cy - h / 2;
  const stroke = STROKE[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={COLORS.ground} stroke={stroke} strokeWidth={2} />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} fill="none" stroke={stroke} strokeWidth={1} />
      <text
        x={m(cx)}
        y={sub ? cy - 3 : cy + 4}
        textAnchor="middle"
        fill={tone === "signal" ? COLORS.signal : COLORS.field}
        fontSize={14}
        fontWeight={500}
      >
        {label}
      </text>
      {sub ? (
        <text x={m(cx)} y={cy + 13} textAnchor="middle" fill={MUTE} fontSize={12}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

/** A polyline with an arrowhead at its last point, and an optional label. */
export function Arrow({
  points,
  m,
  label,
  labelAt,
  tone = "field",
  dashed = false,
  both = false,
}: {
  points: Pt[];
  m: (x: number) => number;
  label?: string;
  labelAt?: Pt;
  tone?: Tone;
  dashed?: boolean;
  both?: boolean;
}) {
  const pts = points.map(([x, y]) => [m(x), y] as Pt);
  const stroke = tone === "field" ? MUTE : STROKE[tone];
  const head = (a: Pt, b: Pt) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const s = 8;
    const p1: Pt = [b[0] - s * Math.cos(ang - 0.45), b[1] - s * Math.sin(ang - 0.45)];
    const p2: Pt = [b[0] - s * Math.cos(ang + 0.45), b[1] - s * Math.sin(ang + 0.45)];
    return `${b[0]},${b[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`;
  };
  const n = pts.length;
  return (
    <g>
      <polyline
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <polygon points={head(pts[n - 2], pts[n - 1])} fill={stroke} />
      {both ? <polygon points={head(pts[1], pts[0])} fill={stroke} /> : null}
      {label && labelAt ? (
        <text x={m(labelAt[0])} y={labelAt[1]} textAnchor="middle" fill={MUTE} fontSize={12}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** A mono caption line placed on the canvas. */
export function Note({
  x,
  y,
  m,
  children,
  tone = "mute",
}: {
  x: number;
  y: number;
  m: (x: number) => number;
  children: string;
  tone?: Tone;
}) {
  return (
    <text x={m(x)} y={y} textAnchor="middle" fill={STROKE[tone]} fontSize={12}>
      {children}
    </text>
  );
}

export { LINE };
