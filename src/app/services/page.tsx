import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { servicesPage } from "@/content/services";
import { bookingLink } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Three ways to work with a GTM engineer: an audit that finds where leads are lost, consulting before a tool, hire or CRM redesign, and fractional GTM engineering to build and run the fixes.",
  path: "/services",
});

export default function ServicesPage() {
  const { steps } = servicesPage;

  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto max-w-[1200px] px-6 pb-8 pt-10 md:pb-10 md:pt-12">
          <h1 className="balance max-w-[26ch] text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-[2.5rem]">
            {servicesPage.headline}
          </h1>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-ink-secondary md:text-lg">{servicesPage.intro}</p>

          {/* The sequence at a glance; each step links to its section. */}
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex h-full items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-ink"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-accent-soft text-sm font-medium tabular-nums text-accent">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-ink">{s.name}</span>
                    <span className="block text-sm text-ink-secondary">{s.tagline}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <div className="mx-auto max-w-[1200px] px-6 pb-16 md:pb-24">
          {steps.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="grid scroll-mt-20 gap-8 border-t border-border py-12 md:grid-cols-[1fr_1.3fr] md:gap-16 md:py-16"
            >
              <Reveal>
                <p className="mono-tag text-accent">Step {i + 1}</p>
                <h2 id={`${s.id}-title`} className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
                  {s.name}
                </h2>
                <p className="mt-2 text-lg leading-snug text-ink">{s.tagline}</p>
                <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ink-secondary">
                  <span className="font-medium text-ink">For when: </span>
                  {s.forWho}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={bookingLink(s.bookingUrl, `services-${s.id}`)}
                    className="inline-flex items-center gap-2 rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
                  >
                    {s.linkLabel}
                    <ArrowUpRight size={16} weight="bold" aria-hidden />
                  </a>
                  {s.secondary && (
                    <Link
                      href={s.secondary.href}
                      className="inline-flex items-center gap-1.5 py-3 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      {s.secondary.label}
                      <ArrowRight size={14} weight="bold" aria-hidden />
                    </Link>
                  )}
                </div>
              </Reveal>

              <div className="rounded-card border border-border bg-surface p-6 md:p-8">
                <h3 className="text-base font-medium text-ink">What you get</h3>
                <ul className="mt-4 grid gap-3">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-secondary">
                      <Check size={16} weight="bold" aria-hidden className="mt-1 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-ink-secondary">{s.terms}</p>
              </div>
            </section>
          ))}

          <p className="border-t border-border pt-8 text-sm text-ink-secondary">
            {servicesPage.pricing}
          </p>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
