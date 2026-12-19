// Regenerates every brand file from the <Mark> component, so the component is
// the one source of the mark's geometry. Re-run after any change to it:
//
//   npm run brand:export
//
// Writes public/brand/* (SVGs + avatars) and the PWA/favicon set in public/.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Resvg } from "@resvg/resvg-js";
import * as fontkit from "fontkit";
import { Mark, type MarkProps } from "@/components/brand/Mark";
import { COLORS, MARK_HEIGHT, MARK_WIDTH } from "@/components/brand/geometry";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PUBLIC = join(ROOT, "public");
const BRAND = join(PUBLIC, "brand");

const markSvg = (props: MarkProps) => renderToStaticMarkup(createElement(Mark, props));

const RATIO = MARK_HEIGHT / MARK_WIDTH;

interface TileOptions {
  /** Square canvas edge in px. */
  canvas: number;
  background: string;
  /** Width of the mark on the canvas, as a fraction of the canvas. */
  fill: number;
  tone: MarkProps["tone"];
  light?: boolean;
  variant?: MarkProps["variant"];
  /**
   * Width the mark is *seen* at, which picks stroke and ring spacing. Defaults
   * to its width on the canvas; avatars pass their typical display size.
   */
  seenAt?: number;
}

/** The mark centred on a filled square, ready to rasterise. */
function tile({ canvas, background, fill, tone, light = false, variant = "full", seenAt }: TileOptions): string {
  const width = canvas * fill;
  const geometryPx = seenAt ?? width;
  const scale = width / geometryPx;
  const x = (canvas - width) / 2;
  const y = (canvas - width * RATIO) / 2;
  const mark = markSvg({ size: geometryPx, tone, light, variant });
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas}" height="${canvas}" viewBox="0 0 ${canvas} ${canvas}">` +
    `<rect width="${canvas}" height="${canvas}" fill="${background}"/>` +
    `<g transform="translate(${x} ${y}) scale(${scale})">${mark}</g>` +
    `</svg>`
  );
}

// Archivo variable, Latin subset (the same file next/font serves the site),
// vendored with its OFL licence so exports never depend on the network.
const ARCHIVO = join(ROOT, "scripts", "brand", "fonts", "Archivo-latin-variable.woff2");

/** Lays `text` out in Archivo 800/125 and returns it as outlined paths. */
function outline(
  text: string,
  { x, capHeight, centreY, fill }: { x: number; capHeight: number; centreY: number; fill: string },
): { svg: string; width: number } {
  const file = fontkit.create(readFileSync(ARCHIVO));
  if (!("getVariation" in file)) throw new Error(`${ARCHIVO} is a collection, expected one font`);
  const font = file.getVariation({ wght: 800, wdth: 125 });
  const scale = capHeight / font.capHeight;
  const baseline = centreY + capHeight / 2;
  const run = font.layout(text);
  const r = (n: number) => Math.round(n * 1000) / 1000;
  let cursor = 0;
  const paths: string[] = [];
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i];
    const d = glyph.path.toSVG();
    if (d) {
      const gx = r(x + (cursor + pos.xOffset) * scale);
      const gy = r(baseline - pos.yOffset * scale);
      paths.push(`<path transform="translate(${gx} ${gy}) scale(${r(scale)} ${r(-scale)})" fill="${fill}" d="${d}"/>`);
    }
    cursor += pos.xAdvance;
  });
  return { svg: paths.join(""), width: cursor * scale };
}

function png(svg: string, width: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

/** PNG-in-ICO container (valid since Windows Vista; every browser reads it). */
function ico(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette size
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

function write(path: string, data: string | Buffer) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  console.log(`wrote ${relative(ROOT, path)}`);
}

// --- Vector marks -----------------------------------------------------------
// Drawn at the largest geometry (stroke 7, r48/r34): these are the masters.
const MASTER = 420; // 420 × 240, whole pixels
write(join(BRAND, "mark.svg"), markSvg({ size: MASTER, tone: "ground", light: true, title: "Omar Derbala" }) + "\n");
write(
  join(BRAND, "mark-inverse.svg"),
  markSvg({ size: MASTER, tone: "field", light: true, title: "Omar Derbala" }) + "\n",
);

// Mark + name. The name is outlined from Archivo (wght 800, wdth 125) at
// export time, so the file needs no font wherever it ends up.
{
  const gap = 34;
  const name = outline("OMAR DERBALA", {
    x: MARK_WIDTH + gap,
    // Centre the capitals on the rings' centre line.
    capHeight: 36,
    centreY: MARK_HEIGHT / 2,
    fill: COLORS.ground,
  });
  const w = Math.ceil(MARK_WIDTH + gap + name.width) + 4; // 4: margin past the final A
  const inner = markSvg({ size: MASTER, tone: "ground", light: true })
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>$/, "");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${MARK_HEIGHT}" width="${w * 2}" height="${MARK_HEIGHT * 2}" fill="none" role="img">` +
    `<title>Omar Derbala</title>` +
    inner +
    name.svg +
    `</svg>\n`;
  write(join(BRAND, "mark-wordmark.svg"), svg);
  write(join(BRAND, "mark-wordmark.png"), png(svg, w * 2));
}

// --- Avatars ----------------------------------------------------------------
// 1024² squares filled edge to edge so any circular crop keeps the colour; the
// mark sits at 62% width, well inside the inscribed circle. Avatars are seen
// at ~40 px, so they use the tightest geometry (r46/r26) as the board drew.
const AVATAR_SEEN_AT = 40 * 0.62;
write(
  join(BRAND, "avatar-ground.png"),
  png(tile({ canvas: 1024, background: COLORS.ground, fill: 0.62, tone: "field", light: true, seenAt: AVATAR_SEEN_AT }), 1024),
);
write(
  join(BRAND, "avatar-signal.png"),
  // No light: it would be signal on signal.
  png(tile({ canvas: 1024, background: COLORS.signal, fill: 0.62, tone: "ground", seenAt: AVATAR_SEEN_AT }), 1024),
);

// --- PWA + touch icons ------------------------------------------------------
const icon = (canvas: number, fill: number) =>
  png(tile({ canvas, background: COLORS.ground, fill, tone: "field", light: true }), canvas);
write(join(PUBLIC, "icon-192.png"), icon(192, 0.72));
write(join(PUBLIC, "icon-512.png"), icon(512, 0.72));
write(join(PUBLIC, "apple-touch-icon.png"), icon(180, 0.72));
// Maskable: launchers may crop to a circle of 80% diameter. At 60% width the
// mark's corners sit ~0.35 of the edge from centre, inside the 0.40 safe zone.
write(join(PUBLIC, "icon-maskable-512.png"), icon(512, 0.6));

// --- favicon.ico ------------------------------------------------------------
// Below 24 px the two lines would merge, so 16 px uses the one-line variant.
const favicon = (size: number) =>
  png(
    tile({
      canvas: size,
      background: COLORS.ground,
      fill: 1,
      tone: "field",
      variant: size < 24 ? "favicon" : "full",
    }),
    size,
  );
const faviconSizes = [16, 32, 48];
const faviconPngs = faviconSizes.map((size) => ({ size, data: favicon(size) }));
write(join(PUBLIC, "favicon.ico"), ico(faviconPngs));
// Previews for eyeballing the ICO frames; not shipped.
if (process.env.BRAND_PREVIEW) {
  for (const { size, data } of faviconPngs) write(join(process.env.BRAND_PREVIEW, `favicon-${size}.png`), data);
}
