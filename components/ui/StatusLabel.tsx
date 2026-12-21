import type { Status } from "@/data/types";

const GLYPH: Record<Status, string> = {
  holding: "●",
  "in-progress": "◐",
  "handed-over": "○",
  offline: "○",
};

/**
 * A system's status, e.g. `● HOLDING`. Only `holding` is set in signal; every
 * other state is mute. Signal is never text on field, so render this on a
 * ground surface. Labels stay English in both locales, hence `lang="en"`.
 */
export function StatusLabel({ status, label }: { status: Status; label: string }) {
  const tone = status === "holding" ? "text-signal" : "text-mute";
  return (
    <span
      lang="en"
      className={`inline-block whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] ${tone}`}
    >
      <span aria-hidden="true">{GLYPH[status]}</span> {label}
    </span>
  );
}
