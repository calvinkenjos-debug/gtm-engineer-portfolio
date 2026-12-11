import { ArrowUpRight, Check, HandPalm } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";
import { personas, defaultPersona, type PersonaKey } from "@/content/personas";

// Illustrative only: one inbound record moving through the system, labelled
// synthetic on screen. No performance figures here unless they are sourced.
const exampleSteps = [
  { state: "Enriched", detail: "Two data sources filled the blanks. They disagreed on headcount, so the record got a flag." },
  { state: "Qualified", detail: "Great fit, lukewarm intent. Scored separately, so one score can't hide the other." },
  { state: "Routed", detail: "The company is already a customer. The lead goes to its account owner, not the next rep in the wheel." },
  { state: "Held for review", detail: "That owner is on leave. A person picks the backup before anything gets sent.", review: true },
];

export function Hero({ persona = defaultPersona }: { persona?: PersonaKey }) {
  const copy = personas[persona];
  const bookUrl = `${siteConfig.bookCallUrl}?utm_source=site&utm_content=${persona}`;
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 pt-16 pb-24 md:grid-cols-[1.25fr_1fr] md:items-center md:pt-20 md:pb-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-3 py-1.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden />
            <span className="mono-tag text-ink-secondary">Open for new engagements</span>
          </span>

          <h1 className="balance mt-6 max-w-[20ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            {copy.headline}
          </h1>

          <p className="mt-6 max-w-[54ch] text-base text-ink-secondary md:text-lg">
            {copy.body}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={bookUrl}
              className="inline-flex items-center gap-2 rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              {copy.ctaLabel}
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

        <figure className="rounded-card border border-border bg-surface p-5">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border pb-3">
            <span className="text-sm font-medium text-ink">Lead #4,821: caught before it hit your AE</span>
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
