import { Arrow, Node, Note, mirrorFor } from "./kit";
import type { Locale } from "@/data/types";

export const AKAZA_HEIGHT = 360;

/** Authorise → book → capture or cancel; unknown outcomes reconcile by client reference. */
export function AkazaSaga({ locale }: { locale: Locale }) {
  const m = mirrorFor(locale);
  return (
    <g>
      <Node m={m} cx={110} cy={110} w={170} label="Authorise" sub="Stripe, no capture" />
      <Node m={m} cx={370} cy={110} w={190} label="Book supplier" sub="never retried" />
      <Node m={m} cx={690} cy={60} w={170} label="Capture" sub="confirmed items only" tone="signal" />
      <Node m={m} cx={690} cy={170} w={170} label="Cancel" sub="authorisation released" />
      <Node m={m} cx={370} cy={270} w={250} label="Reconcile" sub="look up by clientReference" />
      <Arrow m={m} points={[[195, 110], [275, 110]]} />
      <Arrow m={m} points={[[465, 100], [540, 100], [540, 60], [605, 60]]} label="confirmed" labelAt={[540, 50]} />
      <Arrow m={m} points={[[465, 120], [540, 120], [540, 170], [605, 170]]} label="failed" labelAt={[575, 190]} />
      <Arrow m={m} points={[[370, 138], [370, 242]]} dashed label="unknown outcome" labelAt={[440, 195]} />
      <Arrow m={m} points={[[495, 270], [860, 270], [860, 60], [775, 60]]} dashed />
      <Arrow m={m} points={[[860, 170], [775, 170]]} dashed />
      <Note m={m} x={680} y={290}>settle from what the supplier holds</Note>
      <Note m={m} x={480} y={340}>sweeper, every minute: unpaid after 15 min → cancel, release seats</Note>
    </g>
  );
}
