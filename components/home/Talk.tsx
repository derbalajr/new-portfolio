import type { Content } from "@/data";
import { DISPLAY, FOCUS, PosterButton, RV, WRAP } from "./parts";

/** "Let’s talk." — what I'm open to, and four ways to reach me. */
export function Talk({ talk, newTab }: { talk: Content["talk"]; newTab: string }) {
  // The body names Giantrex once; that mention links to the studio.
  const [before, ...after] = talk.body.split("Giantrex");
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-[clamp(80px,10vw,140px)] scroll-mt-[72px] border-t border-[#262626]"
    >
      <div className={WRAP}>
        <h2
          id="contact-heading"
          className={`${DISPLAY} ${RV} m-0 mt-[clamp(56px,7vw,100px)] text-[clamp(90px,19vw,340px)] max-[359px]:text-[22vw]`}
        >
          {talk.heading}
          <span className="text-signal">.</span>
        </h2>
        <div
          className={`${RV} mt-[clamp(40px,5vw,72px)] grid grid-cols-1 items-end gap-[clamp(24px,4vw,64px)] border-t border-[#262626] pt-8 min-[861px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]`}
        >
          <p className="m-0 max-w-[26em] text-[clamp(20px,1.9vw,28px)] leading-[1.35]">
            {before}
            {after.length ? (
              <>
                <a
                  href={talk.giantrexLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-signal underline underline-offset-4 ${FOCUS}`}
                >
                  Giantrex<span className="sr-only"> {newTab}</span>
                </a>
                {after.join("Giantrex")}
              </>
            ) : null}
          </p>
          <div className="flex flex-wrap gap-3 min-[861px]:justify-end">
            <PosterButton href={talk.email.link} solid>
              {talk.email.text}
            </PosterButton>
            <PosterButton href={talk.cv.link} hrefLang={talk.cv.hrefLang}>
              {talk.cv.text}
            </PosterButton>
            <PosterButton href={talk.linkedin.link} newTab={newTab}>
              {talk.linkedin.text}
            </PosterButton>
            <PosterButton href={talk.upwork.link} newTab={newTab}>
              {talk.upwork.text}
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  );
}
