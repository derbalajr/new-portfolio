import { OG_SIZE, OG_TYPE, homeOg, homeOgAlt } from "@/components/og/card";

// The card is drawn in English for both locales, so its alt text is English too.
export const alt = homeOgAlt();
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return homeOg();
}
