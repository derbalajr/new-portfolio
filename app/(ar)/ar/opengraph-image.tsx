import { getContent } from "@/data";
import { OG_SIZE, OG_TYPE, homeOg } from "@/components/og/card";

export const alt = getContent("ar").meta.ogAlt;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return homeOg();
}
