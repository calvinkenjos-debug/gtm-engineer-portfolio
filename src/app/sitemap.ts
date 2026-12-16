import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { toolReviews } from "@/content/tool-reviews";
import { products } from "@/content/products";
import { stackLayers } from "@/content/stack";

// Only reviews of tools actually used in the stack are listed. The rest stay
// reachable but out of the sitemap until the domain has authority, so Google
// does not read a new site as 130 templated pages plus one pitch.
const stackSlugs = new Set(stackLayers.flatMap((l) => l.tools.map((t) => t.slug)));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.siteUrl}/sample-audit`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.siteUrl}/grid-room`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.siteUrl}/digital-products`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...products.map((p) => ({
      url: `${siteConfig.siteUrl}/digital-products/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteConfig.siteUrl}/tools`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...toolReviews.filter((r) => stackSlugs.has(r.slug)).map((r) => ({
      url: `${siteConfig.siteUrl}/tools/${r.slug}`,
      lastModified: new Date(r.lastReviewed),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}