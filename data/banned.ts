/** Employer-internal hosts/strings that must never appear in public content. */
export const BANNED: RegExp[] = [
  /mytai\.app/i,
  /mymarq\.app/i,
  /\bstg\./i,
  /grafana\.addressinv\.com/i,
  /ocr\.mytai\.app/i,
  /Live product/,
];
