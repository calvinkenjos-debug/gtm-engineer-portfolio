import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Drawer } from "@lucasmarkes/hairline/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { products } from "@/content/products";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Digital products",
  description:
    "Free guides you can use on your own: a six-point lead leak check for your CRM, and three questions that tell you whether to hire a GTM engineer.",
  path: "/digital-products",
});

export default function DigitalProductsPage() {
  return (
    <>
      <Nav />
      <main>
        <div className="mx-auto max-w-[1200px] px-6 py-10 md:py-12">
          <div className="grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
            <div>
              <h1 className="balance max-w-[26ch] text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-[2.5rem]">
                Fix a lead problem without hiring me.
              </h1>
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed md:text-lg text-ink-secondary">
                Each digital product here deals with one problem, and you can use it on your own. I add a new one when
                it&apos;s finished.
              </p>
            </div>
            {/* Wrapped: Hairline's own display rule beats a hidden class on the figure. */}
            <div className="hidden md:block">
              <Drawer
                className="mx-auto w-full max-w-[260px] [--hairline-plate:var(--color-canvas)]"
                aria-label="A cabinet of three drawers"
                play
              />
            </div>
          </div>

          <ul className="mt-12 border-t border-border-strong">
            {products.map((p) => (
              <li key={p.slug} className="border-b border-border">
                {/* Fixed tracks so every row's columns line up; auto tracks were sized per row and drifted. */}
                <Link
                  href={`/digital-products/${p.slug}`}
                  className="group grid items-center gap-x-8 gap-y-3 py-7 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_11rem_1.25rem] md:py-9 lg:gap-x-12"
                >
                  <h2 className="balance text-2xl font-medium tracking-tight text-ink underline-offset-[6px] group-hover:underline group-hover:decoration-accent group-hover:decoration-2">
                    {p.name}
                  </h2>
                  <p className="max-w-[52ch] text-base leading-relaxed text-ink-secondary">{p.summary}</p>
                  <p className="text-sm text-ink-secondary md:text-right">
                    {p.format}, <span className="font-medium text-accent">{p.cost.toLowerCase()}</span>
                  </p>
                  <ArrowRight
                    size={20}
                    className="hidden text-ink transition-transform group-hover:translate-x-1 motion-reduce:transform-none md:block"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
            Is there something you wish was on this list?{" "}
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("A digital product I'd use")}`}
              className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
            >
              Email me what you need
            </a>
            . It helps me decide what to make next.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
