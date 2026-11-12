import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { toolReviews } from "@/content/tool-reviews";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/grid-room`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.siteUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...toolReviews.map((r) => ({
      url: `${siteConfig.siteUrl}/tools/${r.slug}`,
      lastModified: new Date(r.lastReviewed),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // digital-products stays out: it's noindex until it has real content.
  ];
}