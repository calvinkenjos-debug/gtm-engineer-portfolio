import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
  openGraphImage?: string;
  twitterImage?: string;
  imageAlt?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  socialTitle = `${title} - ${siteConfig.name}`,
  openGraphImage = "/opengraph-image",
  twitterImage = "/twitter-image",
  imageAlt = "Lead #4,821: a synthetic lead record enriched, qualified, routed and held for human review",
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: new URL(path, siteConfig.siteUrl).toString(),
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: openGraphImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: twitterImage, alt: imageAlt }],
    },
  };
}
