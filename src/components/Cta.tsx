import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { bookingLink, siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/Reveal";

export function Cta() {
  return (
    <section id="book" className="relative overflow-hidden border-t border-border bg-ink py-20 text-dark-text md:py-28">
      <div className="relative mx-auto max-w-[720px] px-6 text-center">
        <Reveal>
          <h2 className="balance text-3xl font-medium tracking-tight md:text-4xl">
            Tell me what&apos;s broken. I&apos;ll find the rule behind it.
          </h2>
          <p className="balance mx-auto mt-4 max-w-[48ch] text-base text-dark-text-secondary">
            It takes 30 minutes. Bring one lead that went wrong and we&apos;ll start there.
          </p>
          <div className="mt-8">
            <a
              href={bookingLink(siteConfig.auditUrl, "final")}
              className="inline-flex items-center gap-2 rounded-button bg-accent px-6 py-3 text-sm font-medium text-accent-on transition-colors hover:bg-accent-hover"
            >
              {siteConfig.ctaLabel}
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}