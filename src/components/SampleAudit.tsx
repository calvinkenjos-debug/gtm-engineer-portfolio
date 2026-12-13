import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { sampleAudit } from "@/content/sample-audit";

const PREVIEW = 3;

export function SampleAudit() {
  const { findings } = sampleAudit;
  return (
    <section id="sample" className="scroll-mt-16 border-t border-border py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="balance text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Read a whole audit before you book one.
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-secondary">{sampleAudit.about}</p>
          <Link
            href="/sample-audit"
            className="mt-7 inline-flex items-center gap-2 rounded-button border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Read the full sample audit
            <ArrowRight size={16} weight="bold" aria-hidden />
          </Link>
        </div>

        <div className="overflow-hidden rounded-card border border-border-strong bg-surface">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border px-5 py-4 md:px-7">
            <p className="text-base font-medium text-ink">{sampleAudit.company}: what to fix first</p>
            <p className="text-sm text-ink-secondary">{sampleAudit.label}</p>
          </div>
          <ol>
            {findings.slice(0, PREVIEW).map((f, i) => (
              <li key={f.title} className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-b border-border px-5 py-6 md:px-7">
                <span className={`text-lg font-medium tabular-nums ${i === 0 ? "text-accent" : "text-ink-faint"}`}>{i + 1}</span>
                <div>
                  <h3 className="text-lg font-medium leading-snug text-ink">{f.title}</h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-ink-secondary">{f.short}</p>
                  <p className="mt-3 text-sm text-ink">Time to fix: {f.effort.toLowerCase()}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="px-5 py-5 text-sm text-ink-secondary md:px-7">
            The full report has {findings.length - PREVIEW} more problems, the fix for each one, and a list of things to leave
            alone.
          </p>
        </div>
      </div>
    </section>
  );
}
