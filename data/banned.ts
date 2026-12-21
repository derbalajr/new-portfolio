/** Strings that must never appear in public content. */
export const BANNED: RegExp[] = [
  // Employer-internal hosts.
  /mytai\.app/i,
  /mymarq\.app/i,
  /\bstg\./i,
  /grafana\.addressinv\.com/i,
  /ocr\.mytai\.app/i,
  // Revenue claims and a title Omar does not hold.
  /2M\+/,
  // "co-founded", "co-founder", "cofounder", "co founder", "co-founding".
  /\bco[-\s]?found(ed|er|ing)/i,
  /founding partner/i,
  // Arabic: "شريك مؤسس" / "شريكًا مؤسسًا" / "شارك في تأسيس". Not a bare
  // "مؤسس": it also matches "للمؤسسات" (enterprises), which is legitimate.
  /شريك(ًا|ا)?\s+مؤسس/,
  /شارك(ت)?\s+في\s+تأسيس/,
  // Retired copy: nothing on the site is labelled this way any more.
  /Live product/,
];
