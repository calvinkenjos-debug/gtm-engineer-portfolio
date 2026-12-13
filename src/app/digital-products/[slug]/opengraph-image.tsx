import { notFound } from "next/navigation";
import { products } from "@/content/products";
import { renderProductCard } from "@/lib/og-card";

export const alt = "The name and summary of a digital product by Joseph Kenston Calvin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return renderProductCard(product);
}
