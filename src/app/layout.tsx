import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | GTM Engineer for lead routing and CRM data`,
    template: `%s - ${siteConfig.name}`,
  },
  description:
    "GTM systems engineering for lean B2B teams: enrichment, qualification, routing, human review steps, CRM data integrity and the handoff to sales.",
  keywords: [
    "GTM engineer",
    "revenue operations",
    "RevOps consultant",
    "lead routing",
    "CRM architecture",
    "data enrichment",
    "GTM systems engineering",
    "CRM data quality",
    "GTM audit",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description:
      siteConfig.shortBio,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description:
      siteConfig.shortBio,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "kxCucnZKYUYP8J5y6yzTwgtITEIST3I9dXr_tbcxh-E",
  },
};

function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.siteUrl}/#service`,
        name: `${siteConfig.name} GTM Engineering`,
        url: siteConfig.siteUrl,
        description:
          "GTM systems engineering for lean B2B teams: enrichment, qualification, routing, human review steps, CRM data integrity and the handoff to sales.",
        areaServed: "Worldwide",
        provider: { "@id": `${siteConfig.siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.siteUrl}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.siteUrl,
        email: siteConfig.email,
        sameAs: [siteConfig.linkedinUrl],
        worksFor: { "@id": `${siteConfig.siteUrl}/#service` },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.siteUrl}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">{children}</body>
    </html>
  );
}