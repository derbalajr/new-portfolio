import type { Content } from "@/data";
import { FOCUS, WRAP, isExternal } from "@/components/home/parts";

/** Copyright and location, then every contact the site has. */
export function Footer({
  contact,
  footer,
  newTab,
}: {
  contact: Content["contact"];
  footer: Content["footer"];
  newTab: string;
}) {
  return (
    <footer className={`${WRAP} flex flex-wrap items-center justify-between gap-4 pb-8 pt-[clamp(64px,8vw,120px)] text-[15px] text-[#9a9a94]`}>
      <p className="m-0">
        {footer.left} · {footer.right}
      </p>
      <nav aria-label={contact.kicker}>
        <ul className="m-0 flex list-none flex-wrap gap-x-[22px] gap-y-1 p-0">
          {contact.socials.map((s) => {
            const external = isExternal(s.url);
            return (
              <li key={s.name}>
                <a
                  href={s.url}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`inline-flex min-h-[44px] items-center no-underline transition-colors hover:text-field ${FOCUS}`}
                >
                  {s.name}
                  {external ? <span className="sr-only"> {newTab}</span> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </footer>
  );
}
