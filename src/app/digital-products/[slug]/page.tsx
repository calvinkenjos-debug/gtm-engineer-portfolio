import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Loupe, Sieve, type HairlineProps } from "@lucasmarkes/hairline/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LeakCheck } from "@/components/LeakCheck";
import { HireGuide } from "@/components/HireGuide";
import { products } from "@/content/products";
import { createPageMetadata } from "@/lib/page-metadata";

// What each product page shows under its heading, and the figure beside it.
const bodies: Record<string, ComponentType> = {
  "lead-leak-check": LeakCheck,
  "before-you-hire-a-gtm-engineer": HireGuide,
};
const figures: Record<string, { Figure: ComponentType<HairlineProps>; label: string }> = {
  "lead-leak-check": { Figure: Sieve, label: "Three sieves stacked over an empty pan" },
  "before-you-hire-a-gtm-engineer": { Figure: Loupe, label: "A stand loupe over a ruled sheet" },
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const url = `/digital-products/${slug}`;
  return createPageMetadata({
    title: product.name,
    description: product.description,
    path: url,
    socialTitle: product.headline,
    openGraphImage: `${url}/opengraph-image`,
    twitterImage: `${url}/twitter-image`,
    imageAlt: "The name and summary of a digital product by Joseph Kenston Calvin",
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  const Body = bodies[slug];
  if (!product || !Body) notFound();
  const figure = figures[slug];

  return (
    <>
      <Nav />
      <main>
        <div className="mx-auto max-w-[1000px] px-6 pb-14 pt-6 md:pb-20 md:pt-8">
          <Link
            href="/digital-products"
            className="inline-flex items-center gap-2 py-3 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} weight="bold" aria-hidden />
            All digital products
          </Link>
          <div className="mt-6 grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h1 className="balance max-w-[20ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
                {product.headline}
              </h1>
              <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-secondary">{product.intro}</p>
            </div>
            {figure && (
              // Wrapped: Hairline's own display rule beats a hidden class on the figure.
              <div className="hidden md:block">
                <figure.Figure
                  className="mx-auto w-full max-w-[360px] [--hairline-plate:var(--color-canvas)]"
                  aria-label={figure.label}
                  play
                />
              </div>
            )}
          </div>
          <div className="mt-12">
            <Body />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
