# Fail-safe — brand guide

The idea: **systems that can't fail.** Every path has a second line. The
doubled stroke is the redundant path; one signal colour marks what is verified
and holding. Everything else is black and white.

Source of truth for the geometry: `components/brand/geometry.ts` (the site,
favicons and avatars all draw from it). Regenerate the files below with
`npm run brand:export`.

## Tokens

| Token | Hex | Use |
|---|---|---|
| ground | `#0A0A0A` | Primary background, and ink on light surfaces |
| field | `#F4F4F1` | Light surfaces, and text on ground |
| signal | `#FFC81E` | Only: a verified/holding state, the second line of the doubled rule, the primary CTA, the mark's light |
| graphite | `#55554F` | Secondary text on field (at least 4.5:1) |
| mute | `#B8B8B2` | Secondary text on ground |
| line | `#3A3A36` | Hairlines and borders on ground |

Type: **Archivo** expanded (`font-stretch: 125%`, 700–800) for headlines,
the wordmark and signage labels; Archivo normal width (400–500) for body;
**JetBrains Mono** (400–500) for data, status labels and metadata. Arabic:
**Noto Kufi Arabic** for headings, **IBM Plex Sans Arabic** for body.

## Mark

The OD monogram in a doubled stroke: the O as two concentric rings, the D as
two nested outlines, and a signal light at bottom right. viewBox `0 0 210 120`.

| Variant | File |
|---|---|
| Full mark, ground stroke (for field or white) | `public/brand/mark.svg` |
| Inverse, field stroke (for ground) | `public/brand/mark-inverse.svg` |
| Mark + wordmark `OMAR DERBALA` | `public/brand/mark-wordmark.svg`, `public/brand/mark-wordmark.png` |
| Avatar on ground, 1024² | `public/brand/avatar-ground.png` |
| Avatar on signal, 1024² | `public/brand/avatar-signal.png` |
| Favicon set (single ring) | `public/favicon.ico`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `public/apple-touch-icon.png` |

**Clear space:** twice the ring gap on every side. The ring gap is the
distance between the two ring lines (14 units at full size, r48 to r34), so
keep 28 units of the 210-unit width clear: about 13 % of the mark's width.

**Minimum sizes:**

- Full doubled mark: 48 px wide or more. Stroke steps up as it shrinks
  (7 → 10 → 11 units) so both lines stay distinct.
- 24–48 px: full mark only where it must appear; prefer the favicon variant.
- Below 24 px: the single-ring favicon variant, always.

Don't recolour the strokes beyond field or ground, don't put the signal light
anywhere but bottom right, don't outline, shadow or animate the mark (the
light's slow pulse on the site is the one exception, off under reduced motion).

## Status labels

Every project card carries one, and it must be true today. Labels stay in
English in both locales, set in JetBrains Mono uppercase.

| Label | Colour | Meaning |
|---|---|---|
| `● HOLDING` | signal | In production today and verified, whoever operates it |
| `◐ IN PROGRESS` | mute | Being built, on a test deploy, or pre-launch |
| `○ HANDED OVER` | mute | Delivered to a client who now runs it |
| `○ OFFLINE` | mute | Was in production, not running now |

Rahwan is `○ OFFLINE`. This supersedes older notes and specs that call it
`○ HANDED OVER`.

## Signal-use rule

Signal is earned, not decorative. Use it only for `HOLDING`, the second line
of the doubled rule, the primary CTA and the mark's light. Never as text on
field (it fails contrast), never for backgrounds, illustrations or emphasis.
In print (the CV) everything is black ink on white; the mark's light is the
only signal.

The **doubled rule** (a field line over a signal line, 3 px each, 3 px gap)
is the identity's one decorative device: under the hero headline and as
section dividers.

## Voice

Plain, specific, first person. State the invariant, then the proof. No
adjectives about yourself.

| Don't | Do |
|---|---|
| Passionate full-stack developer. | I build the part that has to be right. |
| I write clean, scalable code. | Every pound has an owner at every moment. |
| Building scalable digital solutions. | I build the floor your business stands on. |

Every claim traces to the project inventory; numbers only where verified.
Never publish employer hostnames, colleagues' names, commission rates or
screenshots of employer code or UI. No emoji.
