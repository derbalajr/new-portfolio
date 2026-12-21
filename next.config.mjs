import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/webp", "image/avif"],
    // Remote featured images have UUID names and never change.
    minimumCacheTTL: 86400,
    // Featured images of the Giantrex blog posts in the Writing section.
    remotePatterns: [{ protocol: "https", hostname: "api.giantrex.net", pathname: "/storage/**" }],
  },
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // Renamed assets keep answering at their old URLs, so earlier crawls of
  // Person.image and links shared with the old card don't 404.
  async redirects() {
    return [
      { source: "/omar.webp", destination: "/omar-derbala-headshot.webp", permanent: true },
      { source: "/omar-derbala.webp", destination: "/omar-derbala-headshot.webp", permanent: true },
      { source: "/omar-derbala-portrait.webp", destination: "/omar-derbala-headshot.webp", permanent: true },
      // /og.webp is not redirected: og.jpg is gone and the generated card's
      // URL carries a build hash, so there is no stable target. It 404s.
      // External profiles still link the old CV file name.
      {
        source: "/Omar_Derbala_Senior_Software_Engineer.pdf",
        destination: "/Omar_Derbala_CV.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  org: "derbalajr",
  project: "javascript-nextjs",
  silent: !process.env.CI,
  widenClientFileUpload: false,
  hideSourceMaps: true,
});
