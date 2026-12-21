import { getContent } from "@/data";
import type { DiagramId, Locale } from "@/data/types";
import { W } from "./kit";
import { AkazaSaga, AKAZA_HEIGHT } from "./AkazaSaga";
import { AddressSync, ADDRESS_HEIGHT } from "./AddressSync";
import { RahwanCustody, RAHWAN_HEIGHT } from "./RahwanCustody";
import { DelecatoPayout, DELECATO_HEIGHT } from "./DelecatoPayout";

const DIAGRAMS: Record<DiagramId, { Draw: (p: { locale: Locale }) => React.ReactNode; height: number }> = {
  "akaza-saga": { Draw: AkazaSaga, height: AKAZA_HEIGHT },
  "address-sync": { Draw: AddressSync, height: ADDRESS_HEIGHT },
  "rahwan-custody": { Draw: RahwanCustody, height: RAHWAN_HEIGHT },
  "delecato-payout": { Draw: DelecatoPayout, height: DELECATO_HEIGHT },
};

/** The caption a case study gives its diagram, in that locale. */
export function diagramCaption(id: DiagramId, locale: Locale): string {
  const p = getContent(locale).projects.find((p) => p.caseStudy?.howItHolds.diagram === id);
  return p?.caseStudy?.howItHolds.diagramCaption ?? "";
}

/**
 * A case study's design as an inline SVG. Its accessible name is the
 * diagram's caption; the drawing mirrors in Arabic so the flow starts at the
 * reading edge, while its mono labels stay English.
 */
export function Diagram({ id, locale }: { id: DiagramId; locale: Locale }) {
  const { Draw, height } = DIAGRAMS[id];
  const caption = diagramCaption(id, locale);
  // On narrow screens the drawing keeps a minimum width (13-unit labels stay
  // at least 11px) and the region scrolls sideways; it takes focus so the
  // keyboard can scroll it too.
  return (
    <div role="region" tabIndex={0} aria-label={caption} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-label={caption}
      className="block h-auto w-full min-w-[880px] font-mono"
      style={{ direction: "ltr" }}
    >
      <g lang="en">
        <Draw locale={locale} />
      </g>
    </svg>
    </div>
  );
}
