"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, MagnifyingGlass, Warning } from "@phosphor-icons/react/dist/ssr";
import { toolCategories } from "@/content/tools";
import { reviewBySlug } from "@/content/tool-reviews";
import { stackLayers } from "@/content/stack";
import { ToolLogo } from "@/components/ToolLogo";

const stackSlugs = new Set(stackLayers.flatMap((l) => l.tools.map((t) => t.slug)));

export function ToolDirectory() {
  const [query, setQuery] = useState("");
  const [stackOnly, setStackOnly] = useState(false);
  const [reviewedOnly, setReviewedOnly] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return toolCategories
      .map((cat) => ({
        ...cat,
        tools: cat.tools.filter(
          (t) =>
            (!stackOnly || stackSlugs.has(t.slug)) &&
            (!reviewedOnly || reviewBySlug.has(t.slug)) &&
            (!q || `${t.name} ${t.domain} ${t.description} ${cat.name}`.toLowerCase().includes(q)),
        ),
      }))
      .filter((cat) => cat.tools.length > 0);
  }, [query, stackOnly, reviewedOnly]);

  const shown = visible.reduce((n, c) => n + c.tools.length, 0);
  const filtersOn = stackOnly || reviewedOnly;

  function clearAll() {
    setQuery("");
    setStackOnly(false);
    setReviewedOnly(false);
  }

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-8 px-6 py-12 md:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-4">
        <label className="relative block">
          <span className="sr-only">Search tools</span>
          <MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool or job"
            className="h-11 w-full rounded-button border border-border bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-ink-faint focus:border-border-strong focus:outline-none"
          />
        </label>

        <div className="mt-3 flex flex-wrap gap-x-6 lg:flex-col">
          <label className="flex h-11 cursor-pointer items-center gap-3 text-sm text-ink-secondary">
            <input
              type="checkbox"
              checked={reviewedOnly}
              onChange={(e) => setReviewedOnly(e.target.checked)}
              className="size-4 accent-[var(--color-accent)]"
            />
            Only reviewed tools
          </label>
          <label className="flex h-11 cursor-pointer items-center gap-3 text-sm text-ink-secondary">
            <input
              type="checkbox"
              checked={stackOnly}
              onChange={(e) => setStackOnly(e.target.checked)}
              className="size-4 accent-[var(--color-accent)]"
            />
            Only tools in my stack
          </label>
        </div>

        <p className="mono-tag mt-1 text-ink-faint" aria-live="polite">
          {shown} tools
        </p>

        {/* Mobile and tablet: categories as a horizontal scroller. */}
        <nav aria-label="Categories" className="-mx-6 mt-4 lg:hidden">
          <ul className="flex snap-x gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none]">
            {visible.map((cat) => (
              <li key={cat.id} className="snap-start">
                <a
                  href={`#${cat.id}`}
                  className="flex h-10 items-center gap-2 whitespace-nowrap rounded-pill border border-border bg-surface px-3.5 text-sm text-ink-secondary"
                >
                  {cat.name}
                  <span className="font-mono text-xs text-ink-faint tabular-nums">{cat.tools.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories" className="mt-6 hidden border-t border-border pt-4 lg:block">
          <ul className="space-y-0.5">
            {visible.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="flex h-8 items-center justify-between rounded-tag px-2 text-sm text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="font-mono text-xs text-ink-faint tabular-nums">{cat.tools.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="min-w-0">
        {visible.length === 0 && (
          <div className="rounded-card border border-dashed border-border-strong p-8">
            <p className="text-base text-ink">
              {query.trim()
                ? `Nothing matches “${query.trim()}”${filtersOn ? " with these filters on" : ""}`
                : "No tools match these filters"}
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              {query.trim() && filtersOn
                ? "The search may match tools outside your filters. Turn the filters off to see them."
                : query.trim()
                  ? "Try a job instead of a vendor, like enrichment, dialer or routing."
                  : "Only a few tools have reviews or sit in my stack so far. Turn a filter off to see the full list."}
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 h-11 rounded-button border border-border bg-surface px-4 text-sm text-ink transition-colors hover:border-border-strong"
            >
              Show all tools
            </button>
          </div>
        )}

        <div className="space-y-14">
          {visible.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-24" aria-labelledby={`${cat.id}-title`}>
              <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 id={`${cat.id}-title`} className="text-xl font-medium tracking-tight text-ink">
                  {cat.name}
                </h2>
                <span className="font-mono text-xs text-ink-faint tabular-nums">{cat.tools.length}</span>
              </header>
              <p className="mt-1 text-sm text-ink-secondary">{cat.blurb}</p>

              {cat.note && (
                <p className="mt-4 flex max-w-[72ch] gap-3 rounded-button border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                  <Warning size={16} className="mt-0.5 shrink-0 text-ink" aria-hidden />
                  {cat.note}
                </p>
              )}

              <ul className="mt-5 grid gap-x-8 md:grid-cols-2">
                {cat.tools.map((tool) => {
                  const mine = stackSlugs.has(tool.slug);
                  const reviewed = reviewBySlug.has(tool.slug);
                  const href = reviewed ? `/tools/${tool.slug}` : (tool.url ?? `https://${tool.domain}`);
                  return (
                    <li key={tool.slug} className="border-t border-border">
                      <a
                        href={href}
                        {...(reviewed ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className="group flex gap-4 py-4"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-border bg-white p-1.5">
                          <ToolLogo name={tool.name} slug={tool.slug} size={26} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-[15px] font-medium text-ink group-hover:underline group-hover:decoration-border-strong group-hover:underline-offset-4">
                              {tool.name}
                            </span>
                            {mine && (
                              <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
                                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                                In my stack
                              </span>
                            )}
                            {reviewed ? (
                              <span className="ml-auto flex items-center gap-1 font-mono text-[11px] text-ink">
                                Read review
                                <ArrowRight size={12} aria-hidden />
                              </span>
                            ) : (
                              <ArrowUpRight
                                size={14}
                                className="ml-auto shrink-0 text-ink-faint opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                                aria-label="Opens vendor site"
                              />
                            )}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs text-ink-faint">{tool.domain}</span>
                          <span className="mt-2 block text-sm leading-relaxed text-ink-secondary">
                            {tool.description}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
