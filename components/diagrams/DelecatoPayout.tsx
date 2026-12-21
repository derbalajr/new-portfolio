import { Arrow, Node, Note, mirrorFor } from "./kit";
import type { Locale } from "@/data/types";

export const DELECATO_HEIGHT = 300;

/** Shopify payout → VAT split 7 % / 19 % → invoice / credit note → reconciled to €0.00. */
export function DelecatoPayout({ locale }: { locale: Locale }) {
  const m = mirrorFor(locale);
  return (
    <g>
      <Node m={m} cx={95} cy={140} w={150} label="Shopify payout" />
      <Node m={m} cx={290} cy={140} w={170} label="Split VAT" sub="rate per order line" />
      <Node m={m} cx={480} cy={80} w={130} label="7 %" sub="food" />
      <Node m={m} cx={480} cy={200} w={130} label="19 %" sub="other goods" />
      <Node m={m} cx={670} cy={80} w={170} label="Invoice" />
      <Node m={m} cx={670} cy={200} w={170} label="Credit note" sub="refunds, §13b fees" />
      <Node m={m} cx={870} cy={140} w={140} label="€0.00" sub="reconciled" tone="signal" />
      <Arrow m={m} points={[[170, 140], [205, 140]]} />
      <Arrow m={m} points={[[375, 130], [395, 130], [395, 80], [415, 80]]} />
      <Arrow m={m} points={[[375, 150], [395, 150], [395, 200], [415, 200]]} />
      <Arrow m={m} points={[[545, 80], [585, 80]]} />
      <Arrow m={m} points={[[545, 200], [585, 200]]} />
      <Arrow m={m} points={[[755, 80], [778, 80], [778, 130], [800, 130]]} />
      <Arrow m={m} points={[[755, 200], [778, 200], [778, 150], [800, 150]]} />
      <Note m={m} x={480} y={270}>checked against Shopify&apos;s tax total; refuses to write if a check fails</Note>
    </g>
  );
}
