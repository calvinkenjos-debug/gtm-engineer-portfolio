import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { otherServices } from "@/content/services";
import { stackLayers } from "@/content/stack";
import { ToolLogo } from "@/components/ToolLogo";
import { bookingLink } from "@/lib/site-config";

// Two tools per layer keeps the logos to one row. The rest are in /tools.
const shownTools = stackLayers.flatMap((layer) => layer.tools.slice(0, 2));
const hiddenCount = stackLayers.reduce((n, layer) => n + layer.tools.length, 0) - shownTools.length;

export function OtherWays() {
  return (
    <section id="other-ways" className="scroll-mt-16 border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-8 md:grid-cols-[1fr_1.45fr] md:gap-16">
          <h2 className="balance text-2xl font-medium tracking-tight text-ink md:text-3xl">
            Already know what&apos;s broken? Skip the audit.
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {otherServices.map((s) => (
              <div key={s.id}>
                <h3 className="text-base font-medium text-ink">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{s.body}</p>
                <a
                  href={bookingLink(s.bookingUrl, s.id)}
                  className="mt-1 inline-flex items-center gap-1.5 py-3 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {s.linkLabel}
                  <ArrowUpRight size={14} weight="bold" aria-hidden />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-5 border-t border-border pt-8">
          <p className="w-full text-sm text-ink-secondary lg:w-auto">Tools I&apos;ve worked in</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {shownTools.map((tool) => (
              <li key={tool.slug} title={tool.name}>
                <ToolLogo name={tool.name} slug={tool.slug} size={26} />
              </li>
            ))}
          </ul>
          <Link
            href="/tools"
            className="py-2 text-sm text-ink-secondary underline decoration-border-strong underline-offset-4 hover:decoration-accent"
          >
            and {hiddenCount} more
          </Link>
        </div>
      </div>
    </section>
  );
}
