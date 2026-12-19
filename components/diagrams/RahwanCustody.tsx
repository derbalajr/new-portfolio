import { Arrow, Node, Note, mirrorFor } from "./kit";
import type { Locale } from "@/data/types";

export const RAHWAN_HEIGHT = 340;

/** Vendor → warehouse → agent → customer by QR and OTP, with the wallet ledger under it. */
export function RahwanCustody({ locale }: { locale: Locale }) {
  const m = mirrorFor(locale);
  return (
    <g>
      <Node m={m} cx={100} cy={80} w={150} label="Vendor" />
      <Node m={m} cx={340} cy={80} w={150} label="Warehouse" />
      <Node m={m} cx={580} cy={80} w={150} label="Agent" />
      <Node m={m} cx={840} cy={80} w={150} label="Customer" tone="signal" />
      <Arrow m={m} points={[[175, 80], [265, 80]]} label="QR" labelAt={[220, 68]} />
      <Arrow m={m} points={[[415, 80], [505, 80]]} label="QR" labelAt={[460, 68]} />
      <Arrow m={m} points={[[655, 80], [765, 80]]} label="OTP" labelAt={[710, 68]} />
      <Arrow m={m} points={[[840, 108], [840, 160], [480, 160], [480, 200]]} dashed label="delivered" labelAt={[660, 150]} />
      <Node m={m} cx={480} cy={232} w={260} h={64} label="Wallet ledger" sub="every pound is an entry" />
      <Node m={m} cx={150} cy={300} w={180} h={44} label="Merchant: price" />
      <Node m={m} cx={480} cy={300} w={180} h={44} label="Courier: owes cash" />
      <Node m={m} cx={810} cy={300} w={180} h={44} label="Rahwan: fee" />
      <Arrow m={m} points={[[350, 252], [240, 278]]} />
      <Arrow m={m} points={[[610, 252], [720, 278]]} />
      <Note m={m} x={150} y={200}>collections · settlements</Note>
    </g>
  );
}
