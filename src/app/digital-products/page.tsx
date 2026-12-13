import type { Metadata } from "next";
import { Sieve } from "@lucasmarkes/hairline/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LeakCheck } from "@/components/LeakCheck";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Digital products: the free lead leak check",
  description:
    "Six checks you can run on your own CRM to find leads that are stuck, misrouted or duplicated. Free, with a worked example for each one.",
  alternates: { canonical: "/digital-products" },
};

export default function DigitalProductsPage() {
  return (
    <>
      <Nav />
      <main>
        <div className="mx-auto max-w-[1000px] px-6 py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h1 className="balance max-w-[20ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
                Find out if your CRM is losing leads.
              </h1>
              <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-secondary">
                The lead leak check is my first digital product, and it&apos;s free. You run six checks on your own CRM and don&apos;t
                have to give anyone access.
              </p>
            </div>
            {/* Wrapped: Hairline's own display rule beats a hidden class on the figure. */}
            <div className="hidden md:block">
              <Sieve
                className="mx-auto w-full max-w-[360px] [--hairline-plate:var(--color-canvas)]"
                aria-label="Three sieves stacked over an empty pan"
                play
              />
            </div>
          </div>
          <div className="mt-12">
            <LeakCheck />
          </div>

          <section className="mt-16 grid gap-4 border-t border-border pt-10 md:grid-cols-[1fr_1.45fr] md:gap-16">
            <h2 className="text-2xl font-medium tracking-tight text-ink">What comes next</h2>
            <div>
              <p className="max-w-[60ch] text-base leading-relaxed text-ink-secondary">
                Templates and packaged systems will go here as I finish them. Nothing is for sale yet. If there&apos;s one you
                need, tell me and it&apos;ll help me decide what to build first.
              </p>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("A template I'd use")}`}
                className="mt-2 inline-flex py-3 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
              >
                Email me what you need
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
