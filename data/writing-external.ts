// Omar's articles published outside the Giantrex blog, added by hand.
// The Writing section merges these with the Giantrex posts by date.
// English only: on /ar they show in English, marked lang="en".

export type ExternalArticle = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. */
  publishedAt: string;
  readingTime: number;
  url: string;
  source: "devto";
};

export const externalArticles: ExternalArticle[] = [
  {
    slug: "cash-on-delivery-is-a-ledger-problem",
    title: "Cash on delivery is a ledger problem",
    excerpt:
      "A lot of online orders in Egypt are still paid in cash, at the door, to a courier. When your platform's money arrives in a courier's pocket instead of through a payment gateway, a delivery app quietly becomes an accounting system.",
    publishedAt: "2026-10-24T15:47:34Z",
    readingTime: 5,
    url: "https://dev.to/derbalajr/cash-on-delivery-is-a-ledger-problem-3oec",
    source: "devto",
  },
];
