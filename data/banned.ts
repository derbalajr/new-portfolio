/** Strings that must never appear in public content. */
export const BANNED: RegExp[] = [
  // Employer-internal hosts.
  /mytai\.app/i,
  /mymarq\.app/i,
  /\bstg\./i,
  /grafana\.addressinv\.com/i,
  /ocr\.mytai\.app/i,
  // Retired copy: nothing on the site is labelled this way any more.
  /Live product/,
];
