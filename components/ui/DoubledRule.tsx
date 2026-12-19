/**
 * The identity's doubled stroke as a horizontal rule: a field line over a
 * signal line, 3px each with a 3px gap. Decorative, so hidden from assistive
 * tech. `animate` draws it in from the reading edge; app/theme.css turns the
 * animation off under prefers-reduced-motion.
 */
export function DoubledRule({
  className = "",
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col gap-[3px] origin-left rtl:origin-right ${
        animate ? "animate-draw-rule" : ""
      } ${className}`.trim()}
    >
      <span className="block h-[3px] w-full bg-field" />
      <span className="block h-[3px] w-full bg-signal" />
    </div>
  );
}
