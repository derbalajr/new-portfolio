import type { Content } from "@/data";
import { RV, SectionHead, WRAP } from "./parts";

/** The third step, "Test first", is the one the loop turns on. */
const HOT = 2;

/** The light band: spec → plan → test first → review, and the plugin that runs it. */
export function HowIWork({
  howIWork,
  newTab,
}: {
  howIWork: Content["howIWork"];
  newTab: string;
}) {
  const arrow = (
    <span aria-hidden="true" className="dir-flip poster-arrow text-[#b7b7b0]">
      →
    </span>
  );
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="mt-[clamp(96px,12vw,180px)] scroll-mt-[72px] bg-field text-ground"
    >
      <div className={WRAP}>
        <SectionHead
          id="how-i-work-heading"
          title={howIWork.heading}
          sub={howIWork.sub}
          subClassName="text-graphite"
        />
        <ol className="m-0 grid list-none grid-cols-2 gap-y-9 border-t-2 border-ground p-0 min-[821px]:grid-cols-4 min-[821px]:gap-y-0">
          {howIWork.steps.map((step, i) => (
            <li key={step.name} className={`${RV} pe-6 pt-7`}>
              <b
                className={`poster-x mb-4 text-[clamp(30px,3.4vw,54px)] !leading-none tracking-[-0.02em] ${
                  i === HOT ? "-ms-2 inline-block bg-signal px-2 pb-1 pt-0.5" : "block"
                }`}
              >
                {i === howIWork.steps.length - 1 ? (
                  <>
                    {arrow} {step.name}
                  </>
                ) : i === HOT ? (
                  step.name
                ) : (
                  <>
                    {step.name} {arrow}
                  </>
                )}
              </b>
              <p className="m-0 max-w-[16em] text-[17px] text-[#2b2b29]">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 pb-[clamp(80px,10vw,140px)] pt-[clamp(40px,5vw,64px)] text-[15px]">
          <a
            href={howIWork.link.href}
            hrefLang="en"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block py-3 font-semibold text-ground underline decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ground`}
          >
            {howIWork.link.label} <span aria-hidden="true" className="dir-flip">↗</span>
            <span className="sr-only"> {newTab}</span>
          </a>
        </p>
      </div>
    </section>
  );
}
