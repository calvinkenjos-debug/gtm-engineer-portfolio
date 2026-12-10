// Single source of truth for identity, contact links, and site metadata.
// Replace every PLACEHOLDER value before launch.

export const siteConfig = {
  name: "Joseph Kenston Calvin",
  role: "Fractional GTM Engineer",
  shortBio:
    "Hands-on GTM systems engineering for lean B2B teams whose data, routing and revenue workflows have become hard to trust or operate.",
  siteUrl: "https://gtm-engineer-portfolio-jade.vercel.app",
  email: "calvinkenjos@gmail.com",
  bookCallUrl: "https://cal.com/joseph-calvin-pzdzk2", // main profile; per-service links live in services.ts
  linkedinUrl: "https://www.linkedin.com/in/kenstoncalvin",
  location: "India",
  ctaLabel: "Book an audit",
} as const;

export type SiteConfig = typeof siteConfig;