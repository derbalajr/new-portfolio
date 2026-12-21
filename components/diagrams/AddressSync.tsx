import { Arrow, Node, Note, mirrorFor } from "./kit";
import type { Locale } from "@/data/types";

export const ADDRESS_HEIGHT = 380;

/** CRM ⇄ Odoo, with OCR feeding contracts and Reverb fanning status out to sales. */
export function AddressSync({ locale }: { locale: Locale }) {
  const m = mirrorFor(locale);
  return (
    <g>
      <Node m={m} cx={115} cy={120} w={190} label="OCR × 2" sub="consensus by validation" />
      <Node m={m} cx={470} cy={120} w={220} h={72} label="CRM · one API" sub="3 companies, 132 contexts" tone="signal" />
      <Node m={m} cx={830} cy={120} w={160} label="Odoo" sub="units, contracts" />
      <Arrow m={m} points={[[210, 120], [360, 120]]} label="scanned contract" labelAt={[285, 108]} />
      <Arrow m={m} points={[[580, 108], [750, 108]]} label="status · price (push)" labelAt={[665, 74]} />
      <Arrow m={m} points={[[750, 132], [580, 132]]} label="units · contracts (pull)" labelAt={[665, 176]} />
      <Node m={m} cx={460} cy={240} w={180} label="Reverb" sub="status broadcast" />
      <Arrow m={m} points={[[460, 156], [460, 212]]} />
      <Node m={m} cx={250} cy={340} w={150} h={48} label="Sales screen" />
      <Node m={m} cx={460} cy={340} w={150} h={48} label="Sales screen" />
      <Node m={m} cx={670} cy={340} w={150} h={48} label="Sales screen" />
      <Arrow m={m} points={[[400, 268], [250, 316]]} />
      <Arrow m={m} points={[[460, 268], [460, 316]]} />
      <Arrow m={m} points={[[520, 268], [670, 316]]} />
      <Note m={m} x={830} y={210}>explicit rule per field</Note>
    </g>
  );
}
