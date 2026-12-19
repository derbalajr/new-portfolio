import type { Content } from "@/data";
import { Mark } from "@/components/brand/Mark";
import { DoubledRule } from "@/components/ui/DoubledRule";
import { TextLink, isExternal } from "@/components/home/parts";

/** Mark, every contact the site has, copyright and location. */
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
    <footer className="border-t border-line pb-28 lg:pb-0">
      <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Mark size={96} tone="field" light />
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {contact.socials.map((s) => (
              <li key={s.name}>
                <TextLink
                  href={s.url}
                  newTab={isExternal(s.url) ? newTab : undefined}
                >
                  {s.name}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <DoubledRule className="mt-10 w-24" />
        <div className="mt-6 flex flex-col gap-2 font-mono text-xs text-mute md:flex-row md:justify-between">
          <p>{footer.left}</p>
          <p>{footer.right}</p>
        </div>
      </div>
    </footer>
  );
}
