import { Noto_Kufi_Arabic } from "next/font/google";
import { RootShell, bareFamily, buildMetadata } from "../shell";

export { viewport } from "../shell";
export const metadata = buildMetadata("ar");

// The Arabic heading face: the squared Kufi construction matches the expanded
// Latin display. Declared in this layout, not the shared shell, so it is
// preloaded on Arabic pages only; preloading it keeps the giant hero claim
// from re-flowing when the face swaps in (CLS). Arabic subset only; Latin
// runs use Archivo (see app/globals.css). Weight 800 is the only one used
// (.poster-x). The stacks use the bare family (--font-kufi) followed by the
// Arabic-only, size-adjusted fallback in app/globals.css.
const displayAr = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["800"],
  variable: "--font-display-ar",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
});

export default function ArabicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootShell
      locale="ar"
      fontClassName={displayAr.variable}
      fontVars={{ "--font-kufi": bareFamily(displayAr) }}
    >
      {children}
    </RootShell>
  );
}
