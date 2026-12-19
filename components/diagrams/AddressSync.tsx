import { Arrow, Node, Note, mirrorFor } from "./kit";
import type { Locale } from "@/data/types";

export const ADDRESS_HEIGHT = 380;

/** CRM ⇄ Odoo, with OCR feeding contracts and Reverb fanning status out to sales. */
export function AddressSync({ locale }: { locale: Locale }) {
  const m = mirrorFor(locale);
  return (
    <g>
      <Node m={m} cx={130} cy={120} w={200} label="OCR × 2" sub="consensus by validation" />
      <Node m={m} cx={460} cy={120} w={220} h={72} label="CRM · one API" sub="3 companies, 132 contexts" tone="signal" />
      <Node m={m} cx={820} cy={120} w={180} label="Odoo" sub="units, contracts" />
      <Arrow m={m} points={[[230, 120], [350, 120]]} label="scanned contract" labelAt={[290, 108]} />
      <Arrow m={m} points={[[570, 108], [730, 108]]} label="status · price  (push)" labelAt={[650, 96]} />
      <Arrow m={m} points={[[730, 132], [570, 132]]} label="units · contracts  (pull)" labelAt={[650, 150]} />
      <Node m={m} cx={460} cy={240} w={180} label="Reverb" sub="status broadcast" />
      <Arrow m={m} points={[[460, 156], [460, 212]]} />
      <Node m={m} cx={250} cy={340} w={150} h={48} label="Sales screen" />
      <Node m={m} cx={460} cy={340} w={150} h={48} label="Sales screen" />
      <Node m={m} cx={670} cy={340} w={150} h={48} label="Sales screen" />
      <Arrow m={m} points={[[400, 268], [250, 316]]} />
      <Arrow m={m} points={[[460, 268], [460, 316]]} />
      <Arrow m={m} points={[[520, 268], [670, 316]]} />
      <Note m={m} x={820} y={200}>explicit rule per field</Note>
    </g>
  );
}
