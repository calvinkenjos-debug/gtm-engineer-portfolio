import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { auditOffer } from "@/content/services";
import { bookingLink, siteConfig } from "@/lib/site-config";

export function AuditOffer() {
  return (
    <section id="audit" className="scroll-mt-16 border-t border-border bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="balance max-w-[22ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
          {auditOffer.heading}
        </h2>
        <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-secondary md:text-lg">{auditOffer.intro}</p>

        <dl className="mt-12 border-t border-border">
          {auditOffer.deliverables.map((d) => (
            <div key={d.name} className="grid gap-2 border-b border-border py-6 md:grid-cols-[1fr_1.45fr] md:gap-16">
              <dt className="text-lg font-medium leading-snug text-ink">{d.name}</dt>
              <dd className="max-w-[60ch] text-base leading-relaxed text-ink-secondary">{d.body}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.45fr] md:gap-16">
          <div>
            <a
              href={bookingLink(siteConfig.auditUrl, "offer")}
              className="inline-flex items-center gap-2 rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              {siteConfig.ctaLabel}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ink-secondary">{auditOffer.ctaNote}</p>
          </div>
          <div>
            <h3 className="text-base font-medium text-ink">What I need from you</h3>
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-ink-secondary">{auditOffer.needs}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
