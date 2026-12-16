import { Riffle } from "@lucasmarkes/hairline/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cta } from "@/components/Cta";
import { ToolDirectory } from "@/components/ToolDirectory";
import { toolCategories, directoryMeta } from "@/content/tools";
import { bookingLink, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/page-metadata";

const total = toolCategories.reduce((n, c) => n + c.tools.length, 0);
const lastReviewed = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(directoryMeta.lastReviewed));

export const metadata = createPageMetadata({
  title: "GTM Tool Directory",
  description: `${total} GTM and RevOps tools across ${toolCategories.length} categories, sorted by the job each one does, with editorial reviews covering fit, trade-offs, CRM compatibility and pricing.`,
  path: "/tools",
});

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
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-10 md:grid-cols-[1.6fr_1fr] md:py-12">
            <div>
                <h1 className="balance max-w-[26ch] text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-[2.5rem]">
                  {total} sales and marketing tools, sorted by the job they do.
                </h1>
                <p className="mt-4 max-w-[64ch] text-base leading-relaxed md:text-lg text-ink-secondary">
                  Open any tool to see where it fits, where it doesn&apos;t, which CRMs it connects to and where to check the
                  price. If you&apos;d rather fix the tools you already have,{" "}
                  <a
                    href={bookingLink(siteConfig.auditUrl, "tools")}
                    className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
                  >
                    book an audit
                  </a>
                  .
                </p>
            </div>
            {/* Wrapped: Hairline's own display rule beats a hidden class on the figure. */}
            <div className="hidden md:block">
              <Riffle
                className="mx-auto w-full max-w-[260px] [--hairline-plate:var(--color-canvas)]"
                aria-label="A tray of index cards. Use the arrow keys to look through them."
                play
              />
            </div>
          </div>
        </section>

        <ToolDirectory />

        <section aria-labelledby="method-title" className="border-t border-border bg-surface">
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
                &ldquo;Worked in it&rdquo; marks tools I&apos;ve worked in.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Cta />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
