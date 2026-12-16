import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { sampleAudit } from "@/content/sample-audit";
import { bookingLink, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Sample CRM and lead routing audit",
  description:
    "A full sample audit of an invented software company: six CRM and lead routing problems in order of urgency, the evidence for each, the fix, and what to leave alone.",
  path: "/sample-audit",
});

const h2 = "text-2xl font-medium tracking-tight text-ink md:text-3xl";

export default function SampleAuditPage() {
  const { findings, path, leaveAlone, summary } = sampleAudit;
  return (
    <>
      <Nav />
      <main>
        <article className="mx-auto max-w-[820px] px-6 py-14 md:py-20">
          <header>
            <h1 className="balance text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Why {sampleAudit.company} keeps losing good leads
            </h1>
            <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-ink-secondary">{sampleAudit.about}</p>
            <p className="mt-6 rounded-card border border-border-strong bg-surface px-5 py-4 text-sm leading-relaxed text-ink">
              This is a sample. The company, the people and every number are invented. A real audit uses your own records and
              covers the same ground. Period reviewed: {sampleAudit.period}.
            </p>
          </header>

          <section className="mt-14">
            <h2 className={h2}>The short version</h2>
            {summary.map((p) => (
              <p key={p} className="mt-4 max-w-[68ch] text-base leading-relaxed text-ink">
                {p}
              </p>
            ))}
          </section>

          <section className="mt-16">
            <h2 className={h2}>What happens to a lead today</h2>
            <ol className="mt-6 border-t border-border">
              {path.map((p, i) => (
                <li key={p.step} className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-b border-border py-4">
                  <span className="font-medium tabular-nums text-ink-faint">{i + 1}</span>
                  <div className="grid gap-1 md:grid-cols-2 md:gap-8">
                    <p className="text-base font-medium text-ink">{p.step}</p>
                    <p className="text-sm leading-relaxed text-ink-secondary">{p.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Six problems, most urgent first</h2>
            <ol className="mt-8 space-y-6">
              {findings.map((f, i) => (
                <li key={f.title} className="rounded-card border border-border bg-surface p-5 md:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-xl font-medium leading-snug tracking-tight text-ink">
                      {i + 1}. {f.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">Time to fix: {f.effort.toLowerCase()}</p>
                  </div>
                  <dl className="mt-5 space-y-4">
                    {[
                      ["What's happening", f.happening],
                      ["How I know", f.evidence],
                      ["The fix", f.fix],
                      ["How to check it worked", f.check],
                    ].map(([term, text]) => (
                      <div key={term} className="grid gap-1 md:grid-cols-[170px_1fr] md:gap-6">
                        <dt className="text-sm font-medium text-ink">{term}</dt>
                        <dd className="text-base leading-relaxed text-ink-secondary">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className={h2}>What to leave alone</h2>
            <dl className="mt-6 border-t border-border">
              {leaveAlone.map((l) => (
                <div key={l.item} className="grid gap-1 border-b border-border py-4 md:grid-cols-2 md:gap-8">
                  <dt className="text-base font-medium text-ink">{l.item}</dt>
                  <dd className="text-base leading-relaxed text-ink-secondary">{l.why}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="sample-audit-cta" className="mt-16 rounded-card bg-ink p-6 text-dark-text md:p-10">
            <h2 className="balance text-2xl font-medium tracking-tight md:text-3xl">Who is your Dave?</h2>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-dark-text-secondary">
              Bring one lead that went to the wrong person. We&apos;ll spend 30 minutes on it and decide what an audit should
              cover.
            </p>
            <a
              href={bookingLink(siteConfig.auditUrl, "sample-audit")}
              className="mt-6 inline-flex items-center gap-2 rounded-button bg-accent px-5 py-3 text-sm font-medium text-accent-on transition-colors hover:bg-accent-hover"
            >
              {siteConfig.ctaLabel}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
