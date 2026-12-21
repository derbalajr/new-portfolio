import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Mark } from "@/components/brand/Mark";
import { COLORS } from "@/components/brand/geometry";
import { getContent, type Status } from "@/data";
import { getCaseStudy } from "@/data/selectors";

// Share cards for every page, drawn with next/og at build time. Fonts are
// static Archivo instances cut from the brand's variable woff2 (next/og reads
// ttf/otf/woff, not woff2, and only a variable font's default instance):
// assets/og/*.ttf. Satori does no Arabic shaping, so the Arabic cards carry
// the same Latin text as the English ones rather than broken Arabic.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

async function fonts() {
  const dir = join(process.cwd(), "assets/og");
  const [display, body] = await Promise.all([
    readFile(join(dir, "Archivo-Expanded-ExtraBold.ttf")),
    readFile(join(dir, "Archivo-Medium.ttf")),
  ]);
  return [
    { name: "Archivo Expanded", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Archivo", data: body, weight: 500 as const, style: "normal" as const },
  ];
}

const STATUS_TEXT: Record<Status, string> = {
  holding: "HOLDING",
  "in-progress": "IN PROGRESS",
  "handed-over": "HANDED OVER",
  offline: "OFFLINE",
};

function Card({
  kicker,
  headline,
  line,
  status,
}: {
  kicker: string;
  headline: string;
  line: string;
  status?: Status;
}) {
  const signal = status === "holding";
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: COLORS.ground,
        color: COLORS.field,
        padding: "64px 72px",
        fontFamily: "Archivo",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Mark size={168} tone="field" light />
        {status ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 24,
              letterSpacing: 3,
              color: signal ? COLORS.signal : "#B8B8B2",
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                background: signal ? COLORS.signal : "transparent",
                border: signal ? "none" : "3px solid #B8B8B2",
              }}
            />
            {STATUS_TEXT[status]}
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 24, letterSpacing: 3, color: "#B8B8B2", textTransform: "uppercase" }}>{kicker}</div>
        <div
          style={{
            fontFamily: "Archivo Expanded",
            fontSize: headline.length > 28 ? 60 : 84,
            lineHeight: 1.05,
            marginTop: 18,
            maxWidth: 1050,
          }}
        >
          {headline}
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 28, width: 160 }}>
          <div style={{ height: 6, background: COLORS.field }} />
          <div style={{ height: 6, marginTop: 6, background: COLORS.signal }} />
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#B8B8B2", maxWidth: 1000 }}>{line}</div>
      </div>
    </div>
  );
}

/** The home page's card. Latin text in both locales (see above). */
export async function homeOg(): Promise<ImageResponse> {
  const c = getContent("en");
  return new ImageResponse(
    <Card kicker="Omar Derbala · derbalajr.com" headline={c.hero.srHeadline.replace(/^Omar Derbala\.\s*/, "")} line={c.meta.ogTitle} />,
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** A case study's card: its status, name and one line, from the English entry. */
export async function caseStudyOg(slug: string): Promise<ImageResponse> {
  const p = getCaseStudy("en", slug);
  return new ImageResponse(
    <Card
      kicker="Case study · Omar Derbala"
      headline={p?.name ?? "Omar Derbala"}
      line={p?.oneLine ?? ""}
      status={p?.status}
    />,
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Alt text for the home card. The card is English in both locales, so is this. */
export function homeOgAlt() {
  const c = getContent("en");
  return `${c.hero.srHeadline} ${c.meta.ogTitle}`;
}

/** Alt text for a case-study card, in English like the card itself. */
export function caseStudyOgAlt(slug: string) {
  const p = getCaseStudy("en", slug);
  return p
    ? `Case study: ${p.name}, ${STATUS_TEXT[p.status].toLowerCase()}. ${p.oneLine}`
    : homeOgAlt();
}
