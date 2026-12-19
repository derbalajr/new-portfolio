import { Fragment } from "react";

// A Latin word or number run, with the punctuation that belongs inside it
// ("Laravel 12", "EGP 2M+", "13 of 19", "§13b").
const RUN = /[A-Za-z0-9][A-Za-z0-9 .,+%:/·-]*/g;

/**
 * Renders `text` with every Latin/number run isolated in a `<bdi>`, so a run
 * like "494 of 495" or "Laravel 12" keeps its own order inside Arabic text.
 * Trailing spaces and punctuation stay outside the isolate, in the Arabic flow.
 */
export function Bidi({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(RUN)) {
    const raw = m[0];
    const run = raw.replace(/[ .,:·-]+$/, "");
    const start = m.index;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(<bdi key={start}>{run}</bdi>);
    last = start + run.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** `Bidi` in Arabic, the plain string in English. */
export function T({ text, locale }: { text: string; locale: "en" | "ar" }) {
  return locale === "ar" ? <Bidi text={text} /> : <Fragment>{text}</Fragment>;
}
