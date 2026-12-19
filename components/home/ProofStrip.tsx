import type { Content } from "@/data";

/** Static facts from the inventory. No counters. */
export function ProofStrip({ proof }: { proof: Content["proof"] }) {
  return (
    <div className="border-b border-line">
      <dl className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
        {proof.map((p) => (
          <div
            key={p.label}
            className="flex flex-col-reverse gap-2 border-line px-5 py-8 odd:border-e lg:border-e lg:last:border-e-0 md:px-10"
          >
            <dt className="font-mono text-xs leading-relaxed text-mute">{p.label}</dt>
            <dd className="font-display text-[clamp(22px,3.2vw,40px)] font-extrabold leading-none font-expanded">
              {p.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
