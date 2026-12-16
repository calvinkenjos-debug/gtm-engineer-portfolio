"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle,
  Hourglass,
  Wrench,
  UserPlus,
  Warning,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import {
  hireGuideCopy as copy,
  hireQuestions,
  hireVerdicts,
  type HireVerdict,
} from "@/content/products";
import { otherServices } from "@/content/services";
import { bookingLink } from "@/lib/site-config";
import { Reveal } from "@/components/Reveal";

const build = otherServices.find((s) => s.id === "fractional");

const verdictIcons: Record<HireVerdict["id"], typeof Hourglass> = {
  wait: Hourglass,
  build: Wrench,
  hire: UserPlus,
};

type Answer = "yes" | "no";

function YesNo({ id, value, onChange }: { id: string; value?: Answer; onChange: (a: Answer) => void }) {
  return (
    <div role="radiogroup" aria-labelledby={`q-${id}`} className="inline-flex w-fit rounded-button border border-border-strong bg-canvas p-1">
      {(["yes", "no"] as const).map((a) => (
        <button
          key={a}
          type="button"
          role="radio"
          aria-checked={value === a}
          onClick={() => onChange(a)}
          className={clsx(
            "flex h-9 min-w-16 items-center justify-center gap-1.5 rounded-[7px] px-3 text-sm font-medium transition-colors",
            value === a
              ? a === "yes"
                ? "bg-accent text-accent-on"
                : "bg-ink text-dark-text"
              : "text-ink-secondary hover:text-ink",
          )}
        >
          {a === "yes" ? <CheckCircle size={15} weight="bold" aria-hidden /> : <XCircle size={15} weight="bold" aria-hidden />}
          {a === "yes" ? copy.yes : copy.no}
        </button>
      ))}
    </div>
  );
}

export function HireGuide() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  // Questions 1 and 2 decide the verdict; question 3 only adds a note to "hire".
  const [q1, q2, q3] = hireQuestions.map((q) => answers[q.id]);
  const decided = q1 !== undefined && q2 !== undefined;
  const yesCount = [q1, q2].filter((a) => a === "yes").length;
  const verdictId: HireVerdict["id"] | null = decided ? (["wait", "build", "hire"] as const)[yesCount] : null;


  return (
    // ph-no-capture keeps answers out of analytics, as the page promises.
    <div className="ph-no-capture">
      {/* The steps as a map of the page. */}
      <nav aria-label="On this page">
        <ol className="grid gap-3 md:grid-cols-2">
          {copy.steps.map((s, i) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="group flex h-full items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-ink"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-accent-soft text-sm font-medium tabular-nums text-accent">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-ink">{s.label}</span>
                  <span className="mono-tag block text-ink-faint">{s.time}</span>
                </span>
                <ArrowDown
                  size={14}
                  weight="bold"
                  aria-hidden
                  className="text-ink-faint transition-transform group-hover:translate-y-0.5 group-hover:text-ink"
                />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Step 1: the questions, answered in place. */}
      <section aria-labelledby="questions" className="mt-20 scroll-mt-24">
        <Reveal>
          <p className="mono-tag text-accent">Step 1</p>
          <h2 id="questions" className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
            {copy.questionsHeading}
          </h2>
        </Reveal>
        <ol className="mt-8 grid gap-3">
          {hireQuestions.map((q, i) => {
            const a = answers[q.id];
            return (
              <li
                key={q.id}
                className={clsx(
                  "grid gap-x-6 gap-y-4 rounded-card border bg-surface p-5 transition-colors md:grid-cols-[2.5rem_1fr_auto] md:items-center md:p-6",
                  a === "yes" ? "border-accent" : "border-border",
                )}
              >
                <span
                  className={clsx(
                    "flex size-10 items-center justify-center rounded-pill text-base font-medium tabular-nums transition-colors",
                    a === undefined ? "bg-canvas text-ink-faint" : a === "yes" ? "bg-accent text-accent-on" : "bg-ink text-dark-text",
                  )}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 id={`q-${q.id}`} className="text-lg font-medium leading-snug text-ink">
                    {q.question}
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-ink-secondary">{q.detail}</p>
                </div>
                <YesNo id={q.id} value={a} onChange={(v) => setAnswers((s) => ({ ...s, [q.id]: v }))} />
              </li>
            );
          })}
        </ol>
      </section>

      {/* Step 2: every verdict stays visible; the one that fits lights up. */}
      <section aria-labelledby="verdict" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mono-tag text-accent">Step 2</p>
            <h2 id="verdict" className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
              {copy.verdictsHeading}
            </h2>
          </div>
          <p aria-live="polite" className="text-sm text-ink-secondary">
            {decided ? null : copy.verdictPending}
          </p>
        </div>
        <dl className="mt-6 grid gap-3 md:grid-cols-3">
          {hireVerdicts.map((v) => {
            const Icon = verdictIcons[v.id];
            const active = verdictId === v.id;
            const dim = verdictId !== null && !active;
            return (
              <div
                key={v.id}
                className={clsx(
                  "relative flex flex-col rounded-card border p-6 transition-all duration-300",
                  active ? "border-ink bg-ink text-dark-text shadow-[var(--shadow-card)]" : "border-border bg-surface",
                  dim && "opacity-55",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={clsx(
                      "flex size-10 items-center justify-center rounded-button",
                      active ? "bg-accent text-accent-on" : "bg-accent-soft text-accent",
                    )}
                  >
                    <Icon size={20} weight="bold" aria-hidden />
                  </span>
                  {active && (
                    <span className="mono-tag rounded-pill bg-accent px-2.5 py-1 text-accent-on">{copy.verdictYours}</span>
                  )}
                </div>
                <dt className="mt-5 text-xl font-medium tracking-tight">{v.verdict}</dt>
                <dd className={clsx("mt-1 text-sm font-medium", active ? "text-dark-text" : "text-ink")}>{v.when}</dd>
                <dd className={clsx("mt-3 text-[15px] leading-relaxed", active ? "text-dark-text-secondary" : "text-ink-secondary")}>
                  {v.next}
                </dd>
                {v.id === "hire" && active && q3 === "no" && (
                  <dd className="mt-3 flex gap-2 rounded-tag bg-dark-surface p-3 text-sm text-dark-text">
                    <Warning size={16} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-accent" />
                    {copy.numberMissing}
                  </dd>
                )}
                {v.id === "build" && build && (
                  <dd className="mt-auto pt-5">
                    <a
                      href={bookingLink(build.bookingUrl, "hire-guide-verdict")}
                      className={clsx(
                        "inline-flex items-center gap-1.5 py-2 text-sm font-medium underline underline-offset-4",
                        active ? "decoration-dark-border hover:decoration-dark-text" : "text-ink decoration-border-strong hover:decoration-accent",
                      )}
                    >
                      {build.linkLabel}
                      <ArrowUpRight size={14} weight="bold" aria-hidden />
                    </a>
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </section>

      <div className="mesh-glow-dark mt-16 rounded-card bg-ink p-6 text-dark-text md:p-10">
        <p className="text-2xl font-medium tracking-tight md:text-3xl">{copy.closeHeading}</p>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-dark-text-secondary">{copy.closeBody}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {build && (
            <a
              href={bookingLink(build.bookingUrl, "hire-guide")}
              className="inline-flex items-center gap-1.5 py-3 text-sm font-medium underline decoration-dark-border underline-offset-4 hover:decoration-dark-text"
            >
              {build.linkLabel}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
