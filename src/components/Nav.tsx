"use client";

import { useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { bookingLink, siteConfig } from "@/lib/site-config";

const sectionLinks = [
  { href: "/#sample", label: "Sample audit" },
  { href: "/#audit", label: "What you get" },
  { href: "/#process", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ background: "var(--color-canvas)", borderColor: "var(--color-border)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link href="/#top" className="font-mono text-sm font-medium tracking-tight text-ink">
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {sectionLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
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
          <div className="flex flex-col gap-4">
            {sectionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex h-10 items-center text-sm text-ink-secondary"
              >
                {link.label}
              </Link>
            ))}

            <a
              href={bookingLink(siteConfig.auditUrl, "nav")}
              className="mt-2 inline-flex w-fit items-center rounded-button bg-ink px-4 py-2 text-sm font-medium text-canvas"
            >
              {siteConfig.ctaLabel}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}