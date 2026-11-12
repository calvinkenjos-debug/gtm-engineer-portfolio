import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { ToolLogo } from "@/components/ToolLogo";
import { ToolDirectory } from "@/components/ToolDirectory";
import { toolCategories, directoryMeta, findTool } from "@/content/tools";
import { toolReviews } from "@/content/tool-reviews";
import { siteConfig } from "@/lib/site-config";

const total = toolCategories.reduce((n, c) => n + c.tools.length, 0);
const reviewed = toolReviews.flatMap((r) => {
  const found = findTool(r.slug);
  return found ? [{ ...found.tool, verdict: r.verdict }] : [];
});
const lastReviewed = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(directoryMeta.lastReviewed));

export const metadata: Metadata = {
  title: "GTM Tool Directory",
  description: `${total} GTM and RevOps tools across ${toolCategories.length} categories, sorted by the job each one does, with editorial reviews covering fit, trade-offs, CRM compatibility and pricing.`,
  alternates: { canonical: "/tools" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GTM tool directory",
  numberOfItems: total,
  dateModified: directoryMeta.lastReviewed,
  itemListElement: toolCategories
    .flatMap((c) => c.tools)
    .map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "SoftwareApplication", name: t.name, url: t.url ?? `https://${t.domain}`, description: t.description },
    })),
  url: `${siteConfig.siteUrl}/tools`,
};

export default function ToolsPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-border py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-12 px-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start">
            <Reveal>
              <span className="mono-tag text-accent">Tool directory</span>
              <h1 className="balance mt-3 max-w-[22ch] text-3xl font-medium tracking-tight text-ink md:text-[2.75rem] md:leading-[1.1]">
                The GTM stack, sorted by the job each tool does
              </h1>
              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
                {total} tools across {toolCategories.length} categories, from the CRM out to enrichment, routing and AI
                agents. The reviewed ones get a page with where they fit, where they don&apos;t, which CRMs they connect
                to natively and a link to the vendor&apos;s current pricing.
              </p>
              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-ink-faint">
                I pick tools for client systems from this list. If you&apos;d rather have the system built than choose
                the parts, <a href={siteConfig.bookCallUrl} className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent">book an audit</a>.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-card border border-border bg-surface">
                <p className="flex items-baseline justify-between border-b border-border px-5 py-3.5">
                  <span className="text-sm font-medium text-ink">Reviews</span>
                  <span className="font-mono text-xs text-ink-faint">{reviewed.length} so far</span>
                </p>
                <ul className="max-h-[28rem] divide-y divide-border overflow-y-auto overscroll-contain">
                  {reviewed.map((t) => (
                    <li key={t.slug}>
                      <a
                        href={`/tools/${t.slug}`}
                        className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-canvas"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-border bg-white p-1">
                          <ToolLogo name={t.name} slug={t.slug} size={20} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ink">{t.name}</span>
                          <span className="block truncate text-xs text-ink-faint">{t.verdict}</span>
                        </span>
                        <ArrowRight
                          size={14}
                          className="shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="method-title" className="border-b border-border bg-surface">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-10 md:grid-cols-3 md:gap-12">
            <div>
              <h2 id="method-title" className="text-sm font-medium text-ink">
                How a tool gets listed
              </h2>
              <ul className="mt-3 space-y-2">
                {directoryMeta.criteria.map((c) => (
                  <li key={c} className="text-sm leading-relaxed text-ink-secondary">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-medium text-ink">Sources</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{directoryMeta.sources}</p>
              <p className="mt-3 font-mono text-xs text-ink-faint">
                Last reviewed <time dateTime={directoryMeta.lastReviewed}>{lastReviewed}</time>
              </p>
            </div>
            <div>
              <h2 className="text-sm font-medium text-ink">Disclosure</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{directoryMeta.disclosure}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                &ldquo;In my stack&rdquo; marks tools I build with on client work.
              </p>
            </div>
          </div>
        </section>

        <ToolDirectory />
      </main>
      <Cta />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
