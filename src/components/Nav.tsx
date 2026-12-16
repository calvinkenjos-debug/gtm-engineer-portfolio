"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { bookingLink, siteConfig } from "@/lib/site-config";

const sectionLinks = [
  { href: "/#audit", label: "The audit" },
  { href: "/#process", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
];

// Pages of their own, set apart from the links that scroll the home page.
const pageLinks = [
  { href: "/services", label: "Services" },
  { href: "/grid-room", label: "Grid Room" },
  { href: "/tools", label: "Tools" },
  { href: "/digital-products", label: "Digital Products" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? ("page" as const) : undefined);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ background: "var(--color-canvas)", borderColor: "var(--color-border)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link href="/#top" className="font-mono text-sm font-medium tracking-tight text-ink">
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {sectionLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}

          <span className="h-4 w-px bg-border-strong" aria-hidden />

          {pageLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className="text-sm font-medium text-ink underline-offset-8 transition-colors hover:text-accent aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={bookingLink(siteConfig.auditUrl, "nav")}
            className="inline-flex items-center rounded-button bg-ink px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent"
          >
            {siteConfig.ctaLabel}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2.5 flex size-11 items-center justify-center rounded-button text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} weight="regular" /> : <List size={22} weight="regular" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-canvas px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setOpen(false)}
                className="flex h-11 items-center text-base font-medium text-ink aria-[current=page]:text-accent"
              >
                {link.label}
              </Link>
            ))}
            <span className="h-px bg-border" aria-hidden />
            {sectionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex h-11 items-center text-base text-ink-secondary"
              >
                {link.label}
              </Link>
            ))}

            <a
              href={bookingLink(siteConfig.auditUrl, "nav")}
              className="mt-3 inline-flex w-fit items-center rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas"
            >
              {siteConfig.ctaLabel}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}