import { ArrowUpRight, Check, HandPalm } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";
import { CyclingWord } from "@/components/CyclingWord";

// Illustrative only: one inbound record moving through the system, labelled
// synthetic on screen. No performance figures here unless they are sourced.
const exampleSteps = [
  { state: "Enriched", detail: "Company and contact fields filled from two sources, conflicts flagged" },
  { state: "Qualified", detail: "Fit and intent scored separately against starter thresholds" },
  { state: "Routed", detail: "Matched to an existing account, so it goes to the account owner" },
  { state: "Held for review", detail: "Owner is on leave. A person picks the backup before the handoff", review: true },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mesh-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 pt-16 pb-24 md:grid-cols-[1.25fr_1fr] md:items-center md:pt-20 md:pb-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-3 py-1.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden />
            <span className="mono-tag text-ink-secondary">Open for new engagements</span>
          </span>

          <h1 className="balance mt-6 max-w-[22ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Hands-on engineering for the{" "}
            <CyclingWord
              className="text-accent"
              words={["enrichment", "routing", "CRM data", "handoffs"]}
            />{" "}
            your revenue team runs on.
          </h1>

          <p className="mt-6 max-w-[54ch] text-base text-ink-secondary md:text-lg">
            For lean B2B teams whose data, routing and revenue workflows have become hard to trust or to operate. I
            write the rules, build them in the stack you already have, and put a person in the loop wherever a
            wrong call would cost you an account.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.bookCallUrl}
              className="inline-flex items-center gap-2 rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              {siteConfig.ctaLabel}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
            <a
              href="#systems"
              className="inline-flex items-center px-1 py-3 text-sm font-medium text-ink underline decoration-border-strong decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
            >
              See the systems
            </a>
          </div>
        </div>

        <figure className="glass-panel rounded-card p-5">
          <figcaption className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
            <span className="font-mono text-xs text-ink">Inbound lead · example</span>
            <span className="font-mono text-[11px] text-ink-faint">Synthetic record</span>
          </figcaption>
          <ol className="mt-4 space-y-4">
            {exampleSteps.map((step) => (
              <li key={step.state} className="flex gap-3">
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                    step.review ? "border border-ink bg-surface text-ink" : "bg-accent text-accent-on"
                  }`}
                  aria-hidden
                >
                  {step.review ? <HandPalm size={11} weight="bold" /> : <Check size={11} weight="bold" />}
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">{step.state}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-secondary">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
