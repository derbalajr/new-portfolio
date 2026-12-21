import type { Content } from "@/data";
import { WRAP } from "./parts";

const ARABIC = /[\u0600-\u06ff]/;
/** Runs of Latin words ("Delecato", "The Address", "ERP"). */
const LATIN_RUN = /([A-Za-z][A-Za-z’'.-]*(?:\s+[A-Za-z][A-Za-z’'.-]*)*)/;

/** Latin names as their own bidi islands inside an Arabic label. */
function isolateLatin(text: string) {
  if (!ARABIC.test(text)) return text;
  return text
    .split(LATIN_RUN)
    .map((part, i) => (i % 2 === 1 ? <bdi key={i}>{part}</bdi> : part));
}

/**
 * Three static facts under the hero. No counters. The value sits on top and
 * all three values share one line: each cell is a two-row grid, the value
 * (dd) placed in row 1 and its label (dt) in row 2, so the dl keeps its
 * dt-then-dd order while label length never moves a value.
 */
export function ProofStrip({ proof }: { proof: Content["proof"] }) {
  return (
    <div className="border-y border-[#262626]">
      <dl className={`${WRAP} m-0 grid grid-cols-1 min-[761px]:grid-cols-3`}>
        {proof.map((p, i) => (
          <div
            key={p.label}
            className={`grid grid-rows-[auto_auto] content-start py-[clamp(28px,3.4vw,48px)] pe-5 min-[761px]:border-e min-[761px]:border-[#262626] min-[761px]:last:border-e-0 ${
              i > 0 ? "min-[761px]:ps-[clamp(14px,2vw,28px)]" : ""
            }`}
          >
            <dt className="row-start-2 mt-2.5 max-w-[22em] text-[15px] text-[#9a9a94]">
              {isolateLatin(p.label)}
            </dt>
            <dd className="poster-x row-start-1 m-0 whitespace-nowrap text-[clamp(28px,2.9vw,50px)] !leading-none tracking-[-0.02em]">
              {ARABIC.test(p.value) ? p.value : <span dir="ltr">{p.value}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
