import type { Content } from "@/data";
import { WRAP } from "./parts";

/** Three static facts under the hero. No counters. */
export function ProofStrip({ proof }: { proof: Content["proof"] }) {
  return (
    <div className="border-y border-[#262626]">
      <dl className={`${WRAP} m-0 grid grid-cols-1 min-[761px]:grid-cols-3`}>
        {proof.map((p, i) => (
          <div
            key={p.label}
            className={`flex flex-col-reverse py-[clamp(28px,3.4vw,48px)] pe-5 min-[761px]:border-e min-[761px]:border-[#262626] min-[761px]:last:border-e-0 ${
              i > 0 ? "min-[761px]:ps-[clamp(14px,2vw,28px)]" : ""
            }`}
          >
            <dt className="mt-2.5 text-[15px] text-[#9a9a94]">{p.label}</dt>
            <dd className="poster-x m-0 text-[clamp(30px,3.6vw,58px)] !leading-none tracking-[-0.02em]">
              <span dir="ltr">{p.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
