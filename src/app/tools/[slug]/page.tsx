import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Warning } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cta } from "@/components/Cta";
import { ToolLogo } from "@/components/ToolLogo";
import { findTool, directoryMeta } from "@/content/tools";
import { toolReviews, reviewBySlug, type CrmName, type CrmCompat } from "@/content/tool-reviews";
import { stackLayers } from "@/content/stack";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return toolReviews.map((r) => ({ slug: r.slug }));
}

type Props = { params: Promise<{ slug: string }> };

function load(slug: string) {
  const review = reviewBySlug.get(slug);
  const found = findTool(slug);
  if (!review || !found) return null;
  return { review, ...found };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = load((await params).slug);
  if (!data) return {};
  return createPageMetadata({
    title: `${data.tool.name} review`,
    description: data.review.verdict,
    path: `/tools/${data.tool.slug}`,
  });
}

const stackSlugs = new Set(stackLayers.flatMap((l) => l.tools.map((t) => t.slug)));

const CRMS: { key: CrmName; name: string }[] = [
  { key: "hubspot", name: "HubSpot" },
  { key: "salesforce", name: "Salesforce" },
  { key: "attio", name: "Attio" },
];

const STATUS_LABEL: Record<CrmCompat["status"], string> = {
  native: "Native",
  "not-documented": "Not documented",
  self: "This tool",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}

function hostOf(url: string) {
  return new URL(url).host.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, "");
}

export default async function ToolReviewPage({ params }: Props) {
  const data = load((await params).slug);
  if (!data) notFound();
  const { review, tool, category } = data;
  const vendorUrl = tool.url ?? `https://${tool.domain}`;
  const mine = stackSlugs.has(tool.slug);
  const alternatives = review.alternatives.flatMap((slug) => {
    const alt = findTool(slug);
    return alt ? [alt.tool] : [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    name: `${tool.name} review`,
    reviewBody: review.verdict,
    datePublished: review.lastReviewed,
    url: `${siteConfig.siteUrl}/tools/${tool.slug}`,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.siteUrl },
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: tool.name,
      url: vendorUrl,
      applicationCategory: "BusinessApplication",
    },
  };

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[1200px] px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-ink-faint">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/tools" className="underline-offset-4 hover:text-ink hover:underline">
                Tools
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <a href={`/tools#${category.id}`} className="underline-offset-4 hover:text-ink hover:underline">
                {category.name}
              </a>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink-secondary">
              {tool.name}
            </li>
          </ol>
        </nav>

        <header className="mt-8 grid gap-8 border-b border-border pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-card border border-border bg-white p-2.5">
                <ToolLogo name={tool.name} slug={tool.slug} size={34} />
              </span>
              <div>
                <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">{tool.name}</h1>
                <p className="mt-1 font-mono text-xs text-ink-faint">{tool.domain}</p>
              </div>
            </div>
            <p className="balance mt-6 max-w-[40ch] text-xl leading-snug text-ink md:text-2xl">{review.verdict}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-faint">
              <span>Reviewed {formatDate(review.lastReviewed)}</span>
              {mine && (
                <span className="flex items-center gap-1.5 text-accent">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                  Worked in it
                </span>
              )}
              <span>Editorial, not sponsored</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={vendorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-button bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              Visit {tool.name}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
            {review.pricingUrl && (
              <a
                href={review.pricingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-button border border-border bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-border-strong"
              >
                Pricing
                <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <section aria-labelledby="fit" className="grid gap-10 md:grid-cols-2">
              <h2 id="fit" className="sr-only">
                Fit
              </h2>
              <div>
                <h3 className="text-base font-medium text-ink">A good fit when</h3>
                <ul className="mt-4 space-y-3">
                  {review.bestFor.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-secondary">
                      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-medium text-ink">Look elsewhere when</h3>
                <ul className="mt-4 space-y-3">
                  {review.skipIf.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-secondary">
                      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-border-strong" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {review.caution && (
              <aside className="flex gap-4 rounded-card border border-border-strong bg-surface p-5" aria-label="Before you use it">
                <Warning size={20} className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-ink">Before you use it</p>
                  <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-ink-secondary">{review.caution}</p>
                </div>
              </aside>
            )}

            <section aria-labelledby="pricing" className="border-t border-border pt-8">
              <h2 id="pricing" className="text-lg font-medium tracking-tight text-ink">
                Pricing
              </h2>
              <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">{review.pricing}</p>
              {review.pricingUrl && (
                <a
                  href={review.pricingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
                >
                  {review.pricingLabel ?? `Current prices on ${tool.domain}`}
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
            </section>

            <section aria-labelledby="data" className="border-t border-border pt-8">
              <h2 id="data" className="text-lg font-medium tracking-tight text-ink">
                Data and compliance
              </h2>
              <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">{review.data}</p>
            </section>

            <section aria-labelledby="sources" className="border-t border-border pt-8">
              <h2 id="sources" className="text-lg font-medium tracking-tight text-ink">
                Sources
              </h2>
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-secondary">
                Checked on {formatDate(review.lastReviewed)}. {directoryMeta.disclosure}
              </p>
              <ul className="mt-4 space-y-2">
                {review.sources.map((src) => (
                  <li key={src}>
                    <a
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-mono text-xs text-ink-secondary underline decoration-border-strong underline-offset-4 hover:text-ink"
                    >
                      {hostOf(src)}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
            <section aria-labelledby="crm">
              <h2 id="crm" className="text-lg font-medium tracking-tight text-ink">
                CRM compatibility
              </h2>
              <ul className="mt-4 divide-y divide-border rounded-card border border-border bg-surface">
                {CRMS.map(({ key, name }) => {
                  const compat = review.crm[key];
                  return (
                    <li key={key} className="flex items-center gap-3 px-4 py-3">
                      <ToolLogo name={name} slug={key} size={20} />
                      <span className="text-sm text-ink">{name}</span>
                      <span className="ml-auto text-right">
                        <span
                          className={`flex items-center justify-end gap-1.5 text-sm ${
                            compat.status === "native" ? "font-medium text-accent" : "text-ink-faint"
                          }`}
                        >
                          {compat.status === "native" && (
                            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                          )}
                          {STATUS_LABEL[compat.status]}
                        </span>
                        {compat.detail && <span className="block text-xs text-ink-faint">{compat.detail}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink-faint">
                Native means the vendor documents a built-in integration. Not documented means it may still connect
                through an API or an automation platform.
              </p>
            </section>

            {alternatives.length > 0 && (
              <section aria-labelledby="alternatives">
                <h2 id="alternatives" className="text-lg font-medium tracking-tight text-ink">
                  Alternatives
                </h2>
                <ul className="mt-4 space-y-1">
                  {alternatives.map((alt) => {
                    const reviewed = reviewBySlug.has(alt.slug);
                    return (
                      <li key={alt.slug}>
                        <a
                          href={reviewed ? `/tools/${alt.slug}` : (alt.url ?? `https://${alt.domain}`)}
                          {...(reviewed ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                          className="group flex items-center gap-3 rounded-button px-2 py-2.5 transition-colors hover:bg-surface"
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-border bg-white p-1">
                            <ToolLogo name={alt.name} slug={alt.slug} size={20} />
                          </span>
                          <span className="text-sm text-ink">{alt.name}</span>
                          <span className="ml-auto font-mono text-[11px] text-ink-faint">
                            {reviewed ? "Review" : alt.domain}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </main>
      <Cta />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
