import type { Metadata, Viewport } from "next";
import {
  Archivo,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import { getContent, dir, SITE_URL, type Locale } from "@/data";
import "./globals.css";

// The shell both root layouts render: app/(en)/layout.tsx for / and
// app/(ar)/layout.tsx for /ar. Each needs its own <html lang dir>, which is
// why this is two root layouts rather than one.

// One variable Archivo serves both roles: headlines set it at font-stretch
// 125% and 700-800, body copy at normal width 400-500. --font-display is the
// only variable it exposes; --ff-sans in app/globals.css points at it too.
const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Arabic pages: IBM Plex Sans Arabic for text (open counters that hold up at
// 13px, the same engineered tone as the mono); the heading face, Noto Kufi
// Arabic, is declared in app/(ar)/layout.tsx so that only Arabic pages load
// and preload it. Plex is not preloaded: both root layouts share this module,
// and English pages only use it for the one word "العربية". No next/font
// adjusted fallback: that is Arial with no unicode-range, which would catch
// the Latin text first (and next/font 16 still appends it to the --font-*
// variable), so the Arabic stacks in app/globals.css use the bare family
// names set below, followed by size-adjusted Arabic-only fallbacks.
//
// Weights are the ones the CSS asks for on Arabic pages: 400 (body), 500
// (nav, font-medium), 600 (font-semibold) and 700 (font-bold).
const sansAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ar",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** A next/font family without the Arial fallback next/font appends to it. */
export const bareFamily = (f: { style: { fontFamily: string } }) =>
  f.style.fontFamily.split(",")[0].trim();

export function buildMetadata(locale: Locale): Metadata {
  const m = getContent(locale).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: m.title,
      template: "%s | Omar Derbala",
    },
    description: m.description,
    keywords: [
      "Omar Derbala",
      "Omar Derbala portfolio",
      "Giantrex",
      "Giantrex partner",
      "Giantrex CTO",
      "CTO",
      "Full Stack Engineer",
      "Senior Full Stack Engineer",
      "Senior Software Engineer",
      "Laravel Developer",
      "Laravel Expert",
      "Next.js Developer",
      "React Developer",
      "PHP Developer",
      "Backend Engineer",
      "ERP Developer",
      "CRM Developer",
      "Enterprise Software Engineer",
      "Domain-Driven Design",
      "Clean Architecture",
      "Microservices",
      "PostgreSQL",
      "TypeScript",
      "Docker",
      "Shopify App Developer",
      "Egypt Developer",
      "Cairo Developer",
      "Remote Full Stack Engineer",
      "Hire Full Stack Developer",
      "Flutter Developer",
      "Multi-tenant SaaS",
    ],
    authors: [{ name: "Omar Derbala", url: SITE_URL }],
    creator: "Omar Derbala",
    publisher: "Omar Derbala",
    category: "technology",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: m.ogLocale,
      alternateLocale: locale === "en" ? ["ar_EG"] : ["en_US"],
      url: m.url,
      title: m.ogTitle,
      description: m.ogDescription,
      siteName: m.siteName,
      // The image itself comes from the opengraph-image.tsx file convention.
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.twitterDescription,
    },
    alternates: {
      canonical: m.url,
      languages: {
        en: SITE_URL,
        ar: `${SITE_URL}/ar`,
        "x-default": SITE_URL,
      },
    },
  };
}

// viewportFit: "cover" is what makes env(safe-area-inset-*) resolve to
// non-zero values on notched devices. Without it the insets are always 0 and
// every safe-area rule in this codebase is a no-op.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A0A0A",
};

// JSON-LD structured data
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Omar Derbala",
  alternateName: "عمر دربالة",
  givenName: "Omar",
  familyName: "Derbala",
  url: SITE_URL,
  // Person.image is the portrait, not the share card — schema.org wants an
  // image of the person here.
  image: `${SITE_URL}/omar-derbala-headshot.webp`,
  email: "derbalajr@gmail.com",
  telephone: "+201111293179",
  jobTitle: ["CTO & Partner", "Senior Software Engineer"],
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Chief Technology Officer",
      occupationLocation: { "@type": "City", name: "Cairo" },
    },
    {
      "@type": "Occupation",
      name: "Senior Software Engineer",
      occupationLocation: { "@type": "City", name: "Cairo" },
    },
  ],
  knowsLanguage: ["en", "ar"],
  worksFor: [
    { "@id": "https://giantrex.net/#organization" },
    {
      "@type": "Organization",
      name: "The Address Investments",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  nationality: {
    "@type": "Country",
    name: "Egypt",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Arab Open University",
      address: { "@type": "PostalAddress", addressCountry: "EG" },
    },
    {
      "@type": "CollegeOrUniversity",
      name: "The Open University",
      address: { "@type": "PostalAddress", addressCountry: "GB" },
    },
  ],
  knowsAbout: [
    "PHP",
    "Laravel",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Flutter",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Docker",
    "Domain-Driven Design",
    "Clean Architecture",
    "Microservices",
    "Multi-tenant SaaS",
    "ERP Systems",
    "CRM Systems",
    "Shopify",
    "Stripe",
  ],
  // Every public profile the site links, minus email and WhatsApp.
  sameAs: getContent("en")
    .contact.socials.map((s) => s.url)
    .filter((url) => !url.startsWith("mailto:") && !url.includes("wa.me")),
  // description is filled in per language by RootShell.
};

// Ties the person to the company they are a partner and CTO at, so search engines can connect
// derbalajr.com and giantrex.net.
const giantrexSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://giantrex.net/#organization",
  name: "Giantrex",
  url: "https://giantrex.net/",
  description: "Software, AI and XR simulations.",
  member: { "@id": `${SITE_URL}/#person` },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Omar Derbala — CTO & Partner at Giantrex",
  url: SITE_URL,
  description:
    "Portfolio of Omar Derbala, CTO and partner at Giantrex and a senior software engineer.",
  author: { "@id": `${SITE_URL}/#person` },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  name: "Omar Derbala Portfolio",
  url: SITE_URL,
  mainEntity: { "@id": `${SITE_URL}/#person` },
  dateCreated: "2024-01-01",
  dateModified: "2026-10-24",
};

export function RootShell({
  locale,
  fontClassName = "",
  fontVars = {},
  children,
}: Readonly<{
  locale: Locale;
  /** Extra next/font variable classes from the layout (the Arabic heading face). */
  fontClassName?: string;
  /** Extra CSS custom properties from the layout (bare font family names). */
  fontVars?: Record<string, string>;
  children: React.ReactNode;
}>) {
  const c = getContent(locale);
  const m = c.meta;
  // Each shipped product as a work the person made: gives search and answer
  // engines the person → project → URL links that the page shows visually.
  const works = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${m.url}/#work`,
    name: c.systems.heading,
    itemListElement: c.projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.name,
        description: p.oneLine,
        // The live site where there is one, else the case study's own page.
        ...(p.link?.href.startsWith("http")
          ? { url: p.link.href }
          : p.caseStudy
            ? { url: `${m.url}/work/${p.slug}` }
            : {}),
        creator: { "@id": `${SITE_URL}/#person` },
        ...(p.venture === "Giantrex"
          ? { producer: { "@id": "https://giantrex.net/#organization" } }
          : {}),
        keywords: p.stack.join(", "),
        ...(p.article
          ? {
              subjectOf: {
                "@type": "TechArticle",
                headline: p.article.title,
                url: p.article.url,
                author: { "@id": `${SITE_URL}/#person` },
                inLanguage: "en",
              },
            }
          : {}),
        inLanguage: locale,
      },
    })),
  };
  // The person and organisation are the same entities in both languages, so
  // they keep their ids; the website and profile page are per language.
  const schemas = [
    { ...personSchema, description: m.personDescription },
    giantrexSchema,
    {
      ...websiteSchema,
      "@id": `${m.url}/#website`,
      name: m.websiteName,
      url: m.url,
      description: m.websiteDescription,
      inLanguage: locale,
    },
    {
      ...profilePageSchema,
      "@id": `${m.url}/#profilepage`,
      name: m.profileName,
      url: m.url,
      inLanguage: locale,
    },
    works,
  ];

  return (
    <html
      lang={locale}
      dir={dir[locale]}
      className={`${display.variable} ${mono.variable} ${sansAr.variable} ${fontClassName}`.trim()}
      style={
        {
          "--font-latin": bareFamily(display),
          "--font-plex": bareFamily(sansAr),
          ...fontVars,
        } as React.CSSProperties
      }
    >
      <head>
        {/* Google shows the favicon beside results and wants a multiple of
            48px: the .ico carries 48, the PNGs cover high-density tabs. */}
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        {/* rel="me" ties this site and the profiles together as one identity
            (the same set as Person.sameAs). */}
        {personSchema.sameAs.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
