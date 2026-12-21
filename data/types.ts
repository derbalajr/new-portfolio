export type Locale = "en" | "ar";

/** Where a system stands today. Only `holding` earns the signal colour. */
export type Status = "holding" | "in-progress" | "handed-over" | "offline";

/** Lead projects get full case studies; supporting get cards; craft a dense list. */
export type Tier = "lead" | "supporting" | "craft";

export type DiagramId = "akaza-saga" | "address-sync" | "rahwan-custody" | "delecato-payout";

export type CaseStudy = {
  /** "The failure it prevents" — one paragraph naming the invariant. */
  failure: string;
  constraints: string[];
  howItHolds: { body: string[]; diagram: DiagramId; diagramCaption: string };
  /** One to three. */
  hardParts: { problem: string; fix: string }[];
  /** Verified numbers only. */
  results: { value: string; label: string }[];
  /** Team projects only: paragraphs for the "My part" box at the top. */
  myPart?: string[];
};

export type Project = {
  slug: string;
  tier: Tier;
  status: Status;
  name: string;
  oneLine: string;
  role: string;
  period: string;
  stack: string[];
  link?: { href: string; label: string };
  /** The screenshot, with its real pixel size (shown whole, never cropped). */
  image?: { src: string; alt: string; width: number; height: number };
  /** A write-up about the project, linked from its card. */
  article?: { title: string; url: string };
  caseStudy?: CaseStudy;
  /** An internal system with no public URL; it is listed without a link. */
  private?: true;
  /** The lead "Must never" line: lowercase start, ends with a full stop. */
  mustNever?: string;
  /** Team projects only: `part` is the "My part" line. */
  team?: { part: string };
  /** Browser-bar text on the project's screenshot frame. */
  frameLabel?: string;
  /** Built under Giantrex; the JSON-LD names Giantrex as producer. */
  venture?: "Giantrex";
};

export type NavItem = { name: string; link: string };

export type ProofItem = { value: string; label: string };

export type SkillGroup = { title: string; items: string[] };

export type Role = {
  period: string;
  type: string;
  title: string;
  company: string;
  /** Makes the company name a link. */
  url?: string;
  description: string;
  /** One short line for the home Experience list. */
  summary: string;
  stack: string[];
};

export type Testimonial = {
  quote: string;
  initials: string;
  name: string;
  title: string;
  /** Shown on the home page, in the order the entries are listed. */
  featured?: true;
};
