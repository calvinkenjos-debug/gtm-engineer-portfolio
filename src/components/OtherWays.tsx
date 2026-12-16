import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { otherServices } from "@/content/services";
import { bookingLink } from "@/lib/site-config";

export function OtherWays() {
  return (
    <section
      id="other-ways"
      className="scroll-mt-16 border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-8 md:grid-cols-[1fr_1.45fr] md:gap-16">
          <div>
            <h2 className="balance text-2xl font-medium tracking-tight text-ink md:text-3xl">
              Already know what&apos;s broken? Skip the audit.
            </h2>
            <Link
              href="/services"
              className="mt-3 inline-flex items-center gap-1.5 py-2 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              See all services
              <ArrowRight size={14} weight="bold" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {otherServices.map((s) => (
              <div key={s.id}>
                <h3 className="text-base font-medium text-ink">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {s.body}
                </p>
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
      </div>
    </section>
  );
}
