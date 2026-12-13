"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { leakChecks } from "@/content/products";
import { bookingLink, siteConfig } from "@/lib/site-config";

export function LeakCheck() {
  const [failed, setFailed] = useState<string[]>([]);
  const count = failed.length;

  function toggle(id: string) {
    setFailed((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  return (
    // ph-no-capture keeps the answers out of analytics, as the page promises.
    <div className="ph-no-capture">
      <ol className="border-t border-border">
        {leakChecks.map((c, i) => (
          <li key={c.id} className="grid gap-x-12 gap-y-4 border-b border-border py-7 md:grid-cols-[1fr_200px]">
            <div className="grid grid-cols-[1.5rem_1fr] gap-x-3">
              <span className="text-lg font-medium tabular-nums text-ink-faint">{i + 1}</span>
              <div>
                <h2 className="text-lg font-medium leading-snug text-ink">{c.question}</h2>
                <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-ink-secondary">{c.how}</p>
                <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-ink">
                  <span className="font-medium">It fails if:</span> {c.fails}
                </p>
              </div>
            </div>
            <label className="ml-9 flex h-11 w-fit cursor-pointer items-center gap-3 rounded-button border border-border-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink has-checked:border-accent has-checked:bg-accent-soft md:ml-0 md:justify-self-end">
              <input
                type="checkbox"
                checked={failed.includes(c.id)}
                onChange={() => toggle(c.id)}
                aria-label={`Failed: ${c.question}`}
                className="size-4 accent-[var(--color-accent)]"
              />
              This one failed
            </label>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-card bg-ink p-6 text-dark-text md:p-9">
        <p aria-live="polite" className="text-2xl font-medium tracking-tight">
          {count === 0 ? "Nothing marked as failed yet" : `${count} of ${leakChecks.length} failed`}
        </p>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-dark-text-secondary">
          {count === 0
            ? "Mark the checks that fail. Your answers stay on this page."
            : count < 3
              ? "You can probably fix this yourself. The sample audit has a worked example of each problem."
              : "It's worth finding out whether they share a cause. That's what the audit is for."}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {count >= 3 && (
            <a
              href={bookingLink(siteConfig.auditUrl, "leak-check")}
              className="inline-flex items-center gap-2 rounded-button bg-accent px-5 py-3 text-sm font-medium text-accent-on transition-colors hover:bg-accent-hover"
            >
              {siteConfig.ctaLabel}
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
          )}
          <Link href="/sample-audit" className="py-3 text-sm font-medium underline decoration-dark-border underline-offset-4 hover:decoration-dark-text">
            Read the sample audit
          </Link>
        </div>
      </div>
    </div>
  );
}
