// English copy. data/ar.ts mirrors every export here; data/index.ts checks
// that the two stay the same shape.

import { SITE_URL } from "./site";
import type {
  NavItem,
  ProofItem,
  Project,
  SkillGroup,
  Role,
  Status,
  Testimonial,
} from "./types";

const navItems: NavItem[] = [
  { name: "The work", link: "#work" },
  { name: "How I work", link: "#how-i-work" },
  { name: "References", link: "#references" },
];

export const nav = {
  items: navItems,
  cta: { text: "Let’s talk", link: "#contact" },
};

export const hero = {
  claim: "Can’t fail.",
  srHeadline: "Omar Derbala. Systems that can’t fail.",
  name: "Omar Derbala",
  intro:
    ", senior software engineer. I build the payments, ledgers and queues a business can’t afford to get wrong.",
  cta: {
    primary: { text: "See the work", link: "#work" },
    secondary: { text: "Download CV", link: "/Omar_Derbala_CV.pdf", hrefLang: "en" },
  },
  portrait: {
    src: "/omar-derbala-headshot.webp",
    width: 1200,
    height: 1607,
    alt: "Omar Derbala",
  },
};

export const proof: ProofItem[] = [
  { value: "6,000+", label: "people work in the ERP I help build" },
  { value: "To the cent", label: "494 of 495 Delecato invoices match Shopify’s tax total" },
  { value: "Top Rated", label: "100% Job Success on Upwork" },
];

export const systems = {
  kicker: "Systems",
  heading: "The work",
  leadHeading: "Case studies",
  supportingHeading: "Also holding",
  craftHeading: "Craft",
  sub: "Four systems, the one thing each must never get wrong, and whether it still holds today.",
  mustNeverLabel: "Must never:",
  myPartLabel: "My part:",
  teamTag: "Team project",
  readCase: "Read the case study",
  builtWith: "Built with",
  alsoBuilt: "Also built",
};

// Order matters: lead, then supporting, then craft. data/ar.ts lists the same
// slugs in the same order.
export const projects: Project[] = [
  {
    slug: "akaza-travel",
    tier: "lead",
    status: "holding",
    name: "Akaza Travel",
    oneLine: "Hotel, tour and transfer booking behind one basket.",
    role: "CTO & Principal Engineer · Giantrex",
    period: "Feb 2026 — Present",
    stack: ["Laravel 12", "PostgreSQL", "Redis", "Octane", "Next.js 16", "React 19", "Stripe", "Hotelbeds"],
    link: { href: "https://akazatravel.com/", label: "akazatravel.com" },
    image: { src: "/akaza.webp", alt: "Akaza Travel booking site", width: 1600, height: 914 },
    frameLabel: "akazatravel.com",
    mustNever: "charge for a room the supplier didn’t confirm.",
    venture: "Giantrex",
    caseStudy: {
      failure:
        "A customer must never be charged for a booking the supplier did not confirm, and must never be booked twice. The supplier's book call cannot be retried safely, and after a timeout its outcome can be unknown. Retry, and I may double-book. Capture the payment too early, and I charge for a room that does not exist.",
      constraints: [
        "The supplier's book call must never be retried. The only handle for finding a booking again is the client reference we send with it.",
        "Rate keys expire, so every rate is re-checked before payment, and it can still die before the booking is made.",
        "Stripe allows one capture per payment, so a mixed basket cannot be captured item by item.",
        "Every customer-facing string, emails and vouchers included, exists in English, German and French.",
      ],
      howItHolds: {
        body: [
          "Payment is two-phase. Stripe first authorises the amount without capturing it. Then the booking is made with the supplier. Only then is the authorisation captured, or cancelled if the booking failed. Idempotency keys are deterministic and saved before the payment call goes out.",
          "If the supplier's answer is unknown, I do not call book again. A reconcile job looks the booking up by its client reference and settles from what the supplier actually holds. A sweeper runs every minute and expires anything left unpaid after 15 minutes, cancelling the authorisation and releasing tour seats.",
          "The basket puts hotel, transfer, tour and VIP items into one order and one payment. Items are fulfilled one at a time, and settlement waits until every item is final. Then it makes one capture for the confirmed items only. A failed item is left out of the capture, so the customer is never charged for it and no refund is needed.",
          "To spread supplier risk I built a multi-supplier manager: a registry with encrypted credentials, parallel search across suppliers, comparison and de-duplication of results, and a circuit breaker with a cooldown and a half-open probe. It is built and ready behind a flag. The cutover has not been switched on, so customers are still served by the original Hotelbeds path. The new path is designed for Hotelbeds' mutual-TLS hosts, with a separate client certificate per environment.",
        ],
        diagram: "akaza-saga",
        diagramCaption:
          "Authorise, book with the supplier, then capture or cancel. Unknown outcomes are reconciled by client reference; unpaid orders are swept after 15 minutes.",
      },
      hardParts: [
        {
          problem:
            "Switching on the new supplier path would have sold some rates below Hotelbeds' contractual minimum selling price. The old path applied that floor; the new one had none.",
          fix: "I found it by reading the two pricing paths side by side before the flag goes on, added the floor to the new path, and covered it with tests.",
        },
        {
          problem:
            "The public hotel search would have shown per-supplier errors and response times to customers, because it reused the operators' response format.",
          fix: "I split the response by audience. Customers get result counts and a partial-results flag; operators keep the full detail.",
        },
        {
          problem: "A supplier that tripped the circuit breaker stayed switched off until someone reset it by hand.",
          fix: "I added a cooldown and a half-open probe, so the breaker tests the supplier again and a short outage recovers on its own.",
        },
      ],
      results: [
        { value: "1,894 → 2,828", label: "passing backend tests across the multi-supplier work, none failing" },
        { value: "4", label: "service types in one payment: hotel, transfer, tour, VIP" },
        { value: "15 min", label: "before an unpaid order expires and its authorisation is cancelled" },
        { value: "3", label: "languages: English, German, French" },
      ],
    },
  },
  {
    slug: "the-address-erp",
    tier: "lead",
    status: "holding",
    name: "The Address Investments",
    oneLine: "One codebase running HR, sales and unit inventory for three real-estate companies.",
    role: "Senior Software Engineer",
    period: "Jan 2025 — Present",
    stack: ["Laravel 12", "PHP 8.4", "PostgreSQL", "Redis", "Octane", "Reverb", "Next.js 16", "React 19", "Odoo"],
    // No public URL: the case study is the link. The screenshot is blurred.
    link: { href: "/work/the-address-erp", label: "Case study" },
    image: {
      src: "/the_address.webp",
      alt: "The Address CRM overview dashboard, figures and names blurred",
      width: 1600,
      height: 913,
    },
    frameLabel: "The Address · CRM",
    team: {
      part: "core engineer on the group’s ERP/CRM. I own seven of its modules end to end: leads, deals, units, HR, learning, supply chain and reservations, backend and front end.",
    },
    caseStudy: {
      myPart: [
        "The ERP/CRM is built by a team at The Address. I’m one of its core engineers and own seven modules end to end: leads, deals, units, HR, learning, supply chain and reservations, across the Laravel backend and the Next.js front end.",
        "This page covers problems inside my modules: appraisal scoring, the Odoo unit sync, live unit status and contract scanning.",
      ],
      failure:
        "A unit gets sold twice, or an employee's appraisal score changes when scoring moves from the old process to the new one. Both are records people act on: a unit's status decides who can sign a contract, and a score decides pay and promotion. The system has to stay correct while three companies, thousands of employees and an external ERP all write to it.",
      constraints: [
        "Three companies share one codebase, but each has its own rules, data and settings.",
        "Units, their status and their contracts also live in Odoo, so two systems change the same records.",
        "Appraisal results from the previous process must not change when scoring moves to a configurable engine.",
        "Contract documents arrive as scans, so a field read by one OCR provider cannot be trusted on its own.",
      ],
      howItHolds: {
        body: [
          "The team’s backend is split into 132 bounded contexts: units, deals, leads, HR, appraisal and more. Differences between the companies sit behind one company setting, so a rule written for one company is gated in one place instead of copied. My modules live in that structure as new contexts or extensions of existing ones, and changes ship with tests.",
          "Appraisal scoring reads a setting instead of hard-coded rules: the scale, the weight of each section, and whether questions are pooled or scored per section. Before any company moved onto it, I wrote parity tests proving that a setting shaped like the old rules scores exactly as the old calculator did. With no setting present, the old code path runs unchanged. Cycles run in two halves a year, and distribution alerts per sector flag a skewed spread of scores before HR confirms a cycle.",
          "I sync units, statuses and contracts both ways with Odoo, under explicit push and pull rules per field. I broadcast status changes over Reverb, so every open screen updates live. Scanned contracts go through two OCR providers, a consensus check I wrote picks each value by validation, and a command resolves the cases that get stuck.",
        ],
        diagram: "address-sync",
        diagramCaption: "One API serves three companies; the Odoo sync, OCR and live updates hang off the same core.",
      },
      hardParts: [
        {
          problem: "Replacing the appraisal calculator without moving anyone's score.",
          fix: "Scoring reads a settings object. Tests prove that a setting shaped like the old rules gives the old calculator's output, and the old path still runs when no setting exists.",
        },
        {
          problem: "Odoo and the CRM both edit unit and contract data.",
          fix: "Explicit push and pull rules for each field, defaults for empty flags, and archived units ignored on pull, with a test on each rule.",
        },
        {
          problem: "A single OCR reading of a scanned contract can be wrong.",
          fix: "Consensus mode loads the results of both providers and selects each value by validation, with a command for the cases that get stuck.",
        },
      ],
      results: [
        { value: "132", label: "bounded contexts in the team’s backend" },
        { value: "3", label: "companies on one codebase" },
        { value: "2", label: "OCR providers checked against each other on every scanned contract" },
      ],
    },
  },
  {
    slug: "rahwan",
    tier: "lead",
    status: "offline",
    name: "Rahwan",
    oneLine: "Last-mile delivery with cash on delivery reconciled to a ledger.",
    role: "CTO & Sole Backend Engineer · Giantrex",
    period: "Nov 2025 — 2026",
    stack: ["Laravel 12", "PostgreSQL", "Octane", "Next.js 15", "React 19", "Flutter", "Shopify"],
    image: { src: "/rahwan.webp", alt: "Rahwan delivery dashboard", width: 1600, height: 914 },
    frameLabel: "Rahwan · shipment tracking",
    mustNever: "lose a piastre of cash on delivery.",
    venture: "Giantrex",
    article: {
      title: "Cash on delivery is a ledger problem",
      url: "https://dev.to/derbalajr/cash-on-delivery-is-a-ledger-problem-3oec",
    },
    caseStudy: {
      failure:
        "A parcel is marked delivered when it never reached the customer, or the cash a courier collected disappears somewhere between the customer's hand and the merchant's payout. In cash-on-delivery logistics the money is the product, so a missing pound or a delivery nobody can prove is the failure.",
      constraints: [
        "Most customers pay cash on delivery, so every pound a courier collects has to be owed, handed in and paid out on the record.",
        "A delivery has to be provable: someone other than the courier must be able to say the parcel reached the right person.",
        "Orders arrive from a dashboard, a spreadsheet upload or a Shopify store, and all three have to end up in one system.",
        "Staff, couriers and merchants work in Arabic and English, right-to-left layouts included.",
        "Shopify sets data-protection requirements before an app may handle customer names, phone numbers and addresses.",
      ],
      howItHolds: {
        body: [
          "Four products share one Laravel core: the merchant and operations dashboard, the courier and hub app for iOS and Android, the Shopify app, and a public tracking page. Each parcel carries a QR label scanned at four handoffs: pickup from the merchant, arrival at the hub, pickup from the hub, and delivery to the customer. The last step also needs a one-time code sent to the customer. Each scan moves the order to its next status, and every order keeps a timeline of its handoffs.",
          "Money runs through wallets. Merchants, couriers and Rahwan itself each have one. On delivery the merchant is credited the product price, the courier owes the cash collected, and the shipping fee is booked as Rahwan's revenue. Couriers hand cash in against collections and merchants are paid in settlements, so each pound is a ledger entry rather than a number someone remembers.",
          "Customer data is guarded in the data layer. Delivery addresses are encrypted at rest. Every response that contains customer data writes a row to a read-audit log from the point where the response is built, so a new endpoint is audited without anyone having to remember. Personal data is overwritten 180 days after an order reaches a final state, while the financial rows stay for reconciliation.",
          "The Shopify app, Rahwan Shipping, forwards new orders to the backend, offers live rates at checkout where the merchant's plan allows it, and polls delivery status every 60 seconds to write fulfilments back to Shopify.",
        ],
        diagram: "rahwan-custody",
        diagramCaption:
          "One order's path from the merchant to the ledger: four QR handoffs and a customer code, then wallets, collections and settlements.",
      },
      hardParts: [
        {
          problem:
            "Customer name, phone and email are searched by partial match: customer lookup, order search, and matching an incoming WhatsApp message to a customer. Application-level encryption is not deterministic, so encrypting those fields would have broken search.",
          fix: "I encrypted the delivery address, which is never searched, left name, phone and email unencrypted, and said so plainly in the data-protection document instead of claiming full coverage.",
        },
        {
          problem:
            "The Shopify app's tests mock the Admin API, so a GraphQL query Shopify would reject still passed them, and bugs reached production that way.",
          fix: "A CI step now validates every GraphQL document against Shopify's real schema on each push. Its first run found two bugs, including a wrong input type on fulfilment creation, and I fixed both.",
        },
        {
          problem:
            "Running the Shopify development server against a store that production also serves revokes production's token. Webhooks kept arriving, so the app looked healthy while every outbound call failed.",
          fix: "Reinstalling the app issues a fresh token. I wrote the trap into the operations guide and moved development to a separate store.",
        },
      ],
      results: [
        { value: "4", label: "products on one core: dashboard, courier app, Shopify app, tracking page" },
        { value: "4", label: "QR checkpoints per parcel, plus a customer one-time code" },
        { value: "180 days", label: "before customer personal data is overwritten; financial records are kept" },
      ],
    },
  },
  {
    slug: "delecato",
    tier: "lead",
    status: "holding",
    name: "Delecato back office",
    oneLine: "The engineering behind a German food shop: payouts, price law, stock.",
    role: "Sole Engineer · Freelance",
    period: "2025 — Present",
    stack: ["Shopify", "Shopify Flow", "Liquid", "Python", "JavaScript", "WooCommerce", "Stripe", "DHL"],
    link: { href: "https://delecato.de/", label: "delecato.de" },
    image: { src: "/delecato.webp", alt: "Delecato storefront", width: 1600, height: 914 },
    frameLabel: "delecato.de",
    mustNever: "get a payout, a price or a stock count wrong.",
    caseStudy: {
      failure:
        "A customer is shown a price German law does not allow, a payout cannot be matched to the orders behind it, or a parcel cannot be shipped. Each one is small, and each one lands on the owner, who runs the shop alone and answers to the tax office. The invariant: every invoice reconciles to the cent, and every price on the shop is one the law allows.",
      constraints: [
        "Payout invoices have to reconcile to the cent. The shop moved from WooCommerce and Stripe to Shopify in early 2026, so a year of payouts sits across two systems and 257 migrated orders.",
        "German price law (PAngV) applies to every price shown: a unit price beside the total, and no reduction that was never real.",
        "Food is taxed at 7%, other goods at 19%, shipping follows the goods, and Stripe dispute fees fall under reverse charge (§13b UStG). One invoice can carry several rates.",
        "Stock is counted in one size and sold in several: a 500 g bag and a 250 g bag draw from the same shelf.",
        "DHL takes at most 31.5 kg per label, and Shopify's DHL app puts a whole order on one label.",
      ],
      howItHolds: {
        body: [
          "Everything that touches money is a script that reads Shopify and refuses to write when its own checks fail. The payout generator takes the tax rate from each order line, falling back to 7% for food and 19% for shipping only where no tax line exists. It writes a summary and an invoice per payout, with credit notes for refunds and dispute fees shown as reverse charge. A separate script re-checks every invoice against Shopify's own tax total.",
          "Prices are guarded the same way. The unit-price script reads the net content from each variant, multiplies out multipacks, and stops if any variant is unresolved or its title and variant disagree. It never uses shipping weight. Every bulk change writes a backup file first and can be undone.",
          "Shared stock uses Shopify bundles: the smallest size is the stock unit and larger sizes are bundles of it. The rollout previews to a spreadsheet, refuses to apply if the shop changed since the preview, and checks prices afterwards. For parcels I built a Shopify Flow workflow, tested on a staging store, that splits a heavy order into parcels of at most 30 kg, under DHL's 31.5 kg limit; if a rule fails nothing changes and the order is tagged for a person.",
        ],
        diagram: "delecato-payout",
        diagramCaption:
          "Shopify and the old WooCommerce/Stripe data feed scripts that check, preview and keep an undo file before they write: payouts, prices, stock and parcels.",
      },
      hardParts: [
        {
          problem:
            "Migrated orders disagreed with Stripe and with each other. Some stored line prices gross and some net, the API reported discounts twice, migrated orders carried the import date, and a few orders were missing from Shopify altogether.",
          fix: "I rebuilt each payout from the order data, used each order's own tax flag, subtracted only the remainder of the discount, rebuilt the missing orders from the old invoice PDFs, and compared totals with Shopify's subtotal until the difference was zero.",
        },
        {
          problem:
            "Strike-through prices. German law ties a claimed reduction to the lowest price of the previous 30 days. I checked 75 days of orders: none of the 97 struck-through variants had ever sold at the struck price.",
          fix: "I removed the strike-through prices and their percentage badges, left the selling prices alone, and kept a backup of the old values.",
        },
        {
          problem:
            "Shopify resets a bundle's price to the sum of its parts when sizes are linked, and its REST API loses the link between the component lines of one sold bag.",
          fix: "The rollout always sends the flag that stops the recalculation and verifies prices against its backup, and invoices are built from GraphQL line groups. A Flow workflow lets the owner link a new product's sizes himself by adding a tag.",
        },
      ],
      results: [
        { value: "494 of 495", label: "orders whose invoice VAT matches Shopify's tax total to the cent; the one exception was edited afterwards" },
        { value: "18", label: "legacy Stripe and WooCommerce payouts rebuilt from 257 migrated orders" },
        { value: "176", label: "variants given a legal unit price, across 112 products" },
        { value: "97", label: "strike-through prices removed after none was found charged" },
        { value: "13 of 19", label: "legal audit findings fixed and verified live (Sep 2026)" },
        { value: "17", label: "product groups on shared stock" },
      ],
    },
  },
  {
    slug: "hush",
    tier: "supporting",
    status: "holding",
    name: "Van-sales backend",
    oneLine: "Pushes each order to an unreliable ERP exactly once, with GPS geofencing for the reps.",
    role: "Backend Engineer",
    period: "Jun 2026 — Present",
    stack: ["Laravel", "PostgreSQL", "Odoo"],
    private: true,
  },
  {
    slug: "giantrex-erp",
    tier: "supporting",
    status: "holding",
    name: "Giantrex ERP",
    oneLine: "Double-entry, multi-currency finance with Egyptian e-invoicing.",
    role: "CTO · Giantrex, with one co-engineer",
    period: "Jan 2026 — Present",
    stack: ["Laravel", "PostgreSQL", "Next.js"],
    link: { href: "https://erp.giantrex.net/", label: "erp.giantrex.net" },
    venture: "Giantrex",
  },
  {
    slug: "akaza-education",
    tier: "supporting",
    status: "holding",
    name: "AKAZA Education",
    oneLine: "Language-school booking that holds a seat while the learner pays.",
    role: "CTO · Giantrex",
    period: "2026",
    stack: ["Laravel", "PostgreSQL", "Next.js", "Stripe"],
    private: true,
    venture: "Giantrex",
  },
  {
    slug: "blue-banana",
    tier: "supporting",
    status: "in-progress",
    name: "Blue Banana Media Network",
    oneLine: "Three Gulf news brands on one codebase, in Arabic and English.",
    role: "Sole Engineer · Giantrex",
    period: "Nov 2026 — Present",
    stack: ["Laravel", "Filament"],
    venture: "Giantrex",
  },
  {
    slug: "gas-station",
    tier: "supporting",
    status: "in-progress",
    name: "Fuel station monthly close",
    oneLine: "Readings captured offline, and month-end sums exact to the piastre.",
    role: "Sole Engineer",
    period: "Nov 2026",
    stack: ["Next.js", "PostgreSQL", "Drizzle", "decimal.js"],
  },
  {
    slug: "be-queuing",
    tier: "supporting",
    status: "holding",
    name: "be-queuing",
    oneLine: "A queue system that keeps 30 screens running through network drops.",
    role: "Sole Engineer",
    period: "Nov 2026",
    stack: ["Laravel", "PostgreSQL", "Reverb"],
    private: true,
  },
  {
    slug: "tiba",
    tier: "craft",
    status: "in-progress",
    name: "Tiba International Trading",
    oneLine: "A container's journey told by scrolling, in German, English and Arabic.",
    role: "Sole Engineer",
    period: "Oct 2026 — Present",
    stack: ["Next.js", "Cloudflare"],
  },
  {
    slug: "giantrex-website",
    tier: "craft",
    status: "holding",
    name: "Giantrex website",
    oneLine: "Next.js on Cloudflare Workers, with every enquiry passed straight into the ERP.",
    role: "CTO · Giantrex, with one co-engineer",
    period: "2026",
    stack: ["Next.js", "Cloudflare Workers"],
    link: { href: "https://giantrex.net/", label: "giantrex.net" },
    venture: "Giantrex",
  },
  {
    slug: "refaq",
    tier: "craft",
    status: "holding",
    name: "REFAQ",
    oneLine: "Bilingual shop for a Cairo marble design house.",
    role: "Sole Engineer",
    period: "Oct 2026 — Present",
    stack: ["React Router 8", "TypeScript", "Cloudflare Workers", "D1", "Drizzle", "R2"],
    link: { href: "https://refaqeg.com/en", label: "refaqeg.com" },
    image: { src: "/refaq.webp", alt: "REFAQ shop", width: 1600, height: 913 },
  },
  {
    slug: "klangwelt",
    tier: "craft",
    status: "in-progress",
    name: "Klangwelt Taş",
    oneLine: "A Shopify theme that changes season by the calendar.",
    role: "Sole Engineer · Giantrex",
    period: "Nov 2026 — Present",
    stack: ["Shopify", "Liquid"],
    venture: "Giantrex",
  },
  {
    slug: "welhof",
    tier: "craft",
    status: "handed-over",
    name: "Welhof",
    oneLine: "Backend for a Dutch refurbished-appliance shop.",
    role: "Backend Engineer · TSR Ventures",
    period: "Sep 2024 — Mar 2025",
    stack: ["PHP", "Yii", "MySQL", "Linux"],
    image: { src: "/welhof.webp", alt: "Welhof shop", width: 1600, height: 2336 },
  },
  {
    slug: "egyptian-customs",
    tier: "craft",
    status: "handed-over",
    name: "Egyptian Customs Authority",
    oneLine: "Registration APIs for national customs modernisation.",
    role: "Full Stack Engineer · ACME IES",
    period: "2024 — 2025",
    stack: ["Laravel", "PHP", "MySQL", "Next.js", "GitLab CI"],
    link: { href: "https://customs.gov.eg/", label: "customs.gov.eg" },
    image: { src: "/customs.webp", alt: "Egyptian Customs Authority site", width: 1600, height: 914 },
  },
];

export const howIWork = {
  kicker: "How I work",
  heading: "How I work",
  sub: "The same loop on every job, so nothing reaches production on trust.",
  steps: [
    { name: "Spec", body: "What the system must never do, what it depends on, what done looks like." },
    { name: "Plan", body: "Cut into small tasks, each with the test that will prove it." },
    { name: "Test first", body: "The failing test is written before the code that makes it pass." },
    { name: "Review", body: "Nothing merges until the tests pass and I have read the change." },
  ],
  link: {
    href: "https://github.com/derbalajr/mo3gza",
    label: "mo3gza, the Claude Code plugin I run this loop with",
  },
};

export const writing = {
  heading: "Writing",
  sub: "Notes from building software, published on the Giantrex blog.",
  /** First part of each article's meta line. */
  source: "Giantrex blog",
};

export const experience = {
  heading: "Experience",
  sub: "The full detail is in the CV.",
};

/** The CV's own opening paragraph (the CV is English only). */
export const cv = {
  summary:
    "Senior software engineer. I build the payments, ledgers and queues a business can’t afford to get wrong. CTO and partner at Giantrex, core engineer on a multi-tenant ERP/CRM used by 6,000+ employees, and Top Rated with 100% Job Success on Upwork. Open to senior backend and full-stack roles, remote or relocating.",
};

export const talk = {
  heading: "Let’s talk",
  body: "Open to senior backend and full-stack roles, remote or relocating. Product builds run through Giantrex, and scoped work by milestone on Upwork.",
  email: { text: "derbalajr@gmail.com", link: "mailto:derbalajr@gmail.com" },
  cv: { text: "Download CV", link: "/Omar_Derbala_CV.pdf", hrefLang: "en" },
  linkedin: { text: "LinkedIn", link: "https://www.linkedin.com/in/derbalajr/" },
  upwork: { text: "Upwork", link: "https://www.upwork.com/freelancers/derbalajr" },
  giantrexLink: "https://giantrex.net/",
};

export const roles: Role[] = [
  {
    period: "Nov 2025 — Present",
    type: "Partner · Remote",
    title: "CTO & Partner",
    company: "Giantrex",
    url: "https://giantrex.net/",
    description:
      "Partner and CTO at Giantrex, a studio building software, AI and XR simulations. I set the technical direction and architect every software product it ships — Akaza Travel, Rahwan and the Rahwan Shipping app on the Shopify App Store.",
    summary: "product studio, partner",
    stack: [
      "Laravel",
      "PostgreSQL",
      "Octane",
      "Next.js",
      "React Router",
      "Flutter",
      "Shopify",
    ],
  },
  {
    period: "Jan 2025 — Present",
    type: "Full-time · Onsite",
    title: "Senior Software Engineer",
    company: "The Address Investments",
    description:
      "Core engineer on the group’s multi-tenant ERP/CRM, used by 6,000+ employees. I own the leads, deals, units, HR, learning, supply chain and reservations domains across the Laravel backend and the Next.js front end.",
    summary: "core engineer on the group’s ERP/CRM",
    stack: [
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Redis",
      "Octane",
      "Next.js",
      "React",
    ],
  },
  {
    period: "2022 — Present",
    type: "Freelance · Remote",
    title: "Freelance Software Engineer",
    company: "Upwork",
    description:
      "Selected contracts across ERP, SaaS and e-commerce. AuraKore (Feb 2026 – Present), TSR Ventures / Welhof (Sep 2024 – Mar 2025), Leadmedia (2022 – 2024).",
    summary: "Top Rated, 100% Job Success",
    stack: ["Laravel", "PHP", "Yii", "PostgreSQL", "MySQL", "GCP"],
  },
  {
    period: "Jun 2022 — Jan 2025",
    type: "Full-time · Onsite",
    title: "Full Stack PHP Developer",
    company: "ACME IES",
    description:
      "Backend for Egyptian government digital transformation — the Customs Authority, the National Archives and the National Silos platform — plus the Exponile marketplace.",
    summary: "Egyptian Customs Authority and other government platforms",
    stack: ["Laravel", "PHP", "MySQL", "Node.js", "Next.js"],
  },
  {
    period: "2018 — 2022",
    type: "Education",
    title: "B.Sc. Computer Science — Dual Degree",
    company: "Arab Open University · The Open University (UK)",
    description: "Graduated with second-class honours.",
    summary: "Dual degree",
    stack: [],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Backend",
    items: [
      "PHP",
      "Laravel",
      "Node.js",
      "Yii",
      "REST APIs",
      "GraphQL",
      "Octane",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Flutter"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MySQL", "Redis", "Typesense", "Laravel Scout"],
  },
  {
    title: "Architecture",
    items: [
      "Domain-Driven Design",
      "Clean Architecture",
      "Multi-tenancy",
      "Microservices",
      "Event-driven design",
    ],
  },
  {
    title: "DevOps",
    items: [
      "Docker",
      "GitHub Actions",
      "Nginx",
      "Linux",
      "GCP Cloud Build",
      "Laravel Forge",
    ],
  },
  {
    title: "Integrations",
    items: [
      "Shopify",
      "Stripe",
      "PayPal",
      "Hotelbeds",
      "Odoo",
      "Meta Ads",
      "Firebase",
      "Twilio",
    ],
  },
];

export const testimonialsSection = {
  kicker: "References",
  heading: "People I’ve built for",
  // Shown only where the quotes are translations.
  note: "",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Omar is a professional PHP developer with good coding skills. He knows his way in complex tasks. Hoping to have a long term collaboration with him.",
    initials: "JO",
    name: "Jalal Oussail",
    title: "CTO at Welhof",
  },
  {
    quote:
      "Omar built our entire e-commerce platform from the ground up. He understood our business needs perfectly and delivered a polished, high-performing store that exceeded our expectations.",
    initials: "BH",
    name: "Bilal Hassan",
    title: "CEO at Delecato",
    featured: true,
  },
  {
    quote:
      "The contributions of Omar to our team have been exceptional. His profound expertise and ability to tackle complex challenges have significantly advanced our projects.",
    initials: "JP",
    name: "Jean Pierre",
    title: "CTO at Leadmedia",
    featured: true,
  },
  {
    quote:
      "Excellent and Professional. His communication is top-notch, he met all deadlines, and he is very knowledgeable.",
    initials: "CO",
    name: "Cheick Ouedraogo",
    title: "CEO at AuraKore",
    featured: true,
  },
];

export const contact = {
  kicker: "Contact",
  heading: "Email is the fastest way to reach me",
  email: "derbalajr@gmail.com",
  emailLabel: "Email",
  // wa.me takes the number in international format with no plus, spaces or
  // dashes. The number is never shown; it is on the Person schema's telephone
  // field in app/shell.tsx.
  whatsapp: "https://wa.me/201111293179",
  whatsappLabel: "WhatsApp",
  socials: [
    { name: "Email", url: "mailto:derbalajr@gmail.com" },
    { name: "WhatsApp", url: "https://wa.me/201111293179" },
    { name: "GitHub", url: "https://github.com/derbalajr" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/derbalajr/" },
    { name: "Upwork", url: "https://www.upwork.com/freelancers/derbalajr" },
    { name: "dev.to", url: "https://dev.to/derbalajr" },
    { name: "Giantrex", url: "https://giantrex.net/" },
  ],
};

export const footer = {
  left: "© 2026 Omar Derbala — derbalajr.com",
  right: "Cairo, Egypt · GMT+3",
};

// Status labels stay in English in both locales.
const status: Record<Status, string> = {
  holding: "HOLDING",
  "in-progress": "IN PROGRESS",
  "handed-over": "HANDED OVER",
  offline: "OFFLINE",
};

// Strings that live in component chrome rather than in a section.
export const ui = {
  nav: {
    brand: "Omar Derbala",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
    // Points at the other language.
    switchLabel: "العربية",
    switchLang: "ar",
    switchHref: "/ar",
  },
  status,
  caseStudy: {
    failure: "The failure it prevents",
    constraints: "Constraints",
    howItHolds: "How it holds",
    hardParts: "The hard parts",
    results: "Results",
    stack: "Stack",
    next: "Next case study",
    previous: "Previous case study",
    home: "Back to home",
    role: "Role",
    period: "Period",
    links: "Links",
  },
  readArticle: "Read the write-up",
  newTab: "(opens in new tab)",
  notFound: {
    title: "This page doesn’t exist",
    body: "The address may be mistyped, or the page has moved.",
    cta: "Back to the homepage",
  },
};

export const meta = {
  url: SITE_URL,
  ogLocale: "en_US",
  title: "Omar Derbala — CTO & Partner at Giantrex | Senior Full Stack Engineer",
  description:
    "CTO and partner at Giantrex. Senior software engineer building enterprise ERP, CRM, booking and commerce platforms. Top Rated on Upwork.",
  ogTitle: "Omar Derbala — CTO & Partner at Giantrex",
  ogDescription:
    "CTO and partner at Giantrex, and a senior software engineer. Enterprise ERP, CRM, booking and commerce platforms.",
  twitterDescription:
    "I build the systems companies run on, from the data model to the interface.",
  siteName: "Omar Derbala — Portfolio",
  personDescription:
    "CTO and partner at Giantrex. Senior software engineer with four years of experience building enterprise ERP/CRM platforms, booking systems and national digital transformation projects.",
  websiteName: "Omar Derbala — CTO & Partner at Giantrex",
  websiteDescription:
    "Portfolio of Omar Derbala, CTO and partner at Giantrex and a senior software engineer.",
  profileName: "Omar Derbala Portfolio",
};
