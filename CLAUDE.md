# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server (Turbopack, http://localhost:3000)
- `npm run build` — production build (also runs the TypeScript check)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config, `eslint.config.mjs`)

There is no test runner configured. `npm run build` is the check: it type-checks
and statically generates every route, including each `/tools/[slug]` review page.

`node --env-file=$HOME/.config/brandfetch/.env scripts/fetch-logos.mjs` fetches
logos for tools missing from `src/content/logo-manifest.json`. It is incremental,
and the Brandfetch key has a small monthly quota (100 calls), so don't pass
`--force` casually. When the quota is spent, use the vendor's own site icon
(apple-touch-icon or favicon.svg) and add it to the manifest by hand.

## Architecture

Next.js App Router site. Routes: `/` (home, assembled from section components in
`src/components/`, each a self-contained `<section>`; reorder or remove sections
in `src/app/page.tsx`), `/tools` (tool directory), `/tools/[slug]` (editorial
review pages, statically generated with `dynamicParams = false`), `/grid-room`,
`/digital-products` (the product list) and `/digital-products/[slug]` (one page per
product, made to be shared on social). To add a product: add an entry to
`src/content/products.ts`, then its body and Hairline figure in the maps in
`src/app/digital-products/[slug]/page.tsx`. List finished products only.
The Grid Room, Tools and Digital Products pages stay in the main nav and keep a
preview on the home page (`Explore.tsx`). Don't move or remove them without asking.

**Positioning** (details in PRODUCT.md): hands-on GTM systems engineering for
lean B2B teams whose data, routing and revenue workflows are hard to trust or
operate. Lead with enrichment, qualification, routing, human review, CRM
integrity and handoff. Don't drift back to broad growth, AI or full-funnel claims.

**Tool directory and reviews.** `src/content/tools.ts` holds every listing plus
`directoryMeta` (selection criteria, sources, disclosure, `lastReviewed`). Bump
`lastReviewed` when listings are re-checked. `src/content/tool-reviews.ts` holds
the review pages; only slugs with an entry get a page, and the directory card
links to it instead of the vendor. Review facts (pricing model, free option,
integrations, data handling) must come from a vendor page listed in `sources`.
A CRM integration is "native" only when the vendor documents it; otherwise it is
"not-documented", never "no". "In my stack" comes from `stack.ts` and must stay
literally true. Categories that involve platform-terms or privacy risk
(LinkedIn automation, scraping) carry a `note`; never describe tools as working
around platform limits.

**Content is separated from presentation.** Every section's copy lives in
`src/content/*.ts` as typed arrays/objects (`problems.ts`, `services.ts`,
`stack.ts`, `proof.ts`, `process.ts`, `testimonials.ts`, `faq.ts`, `tools.ts`,
`tool-reviews.ts`). All copy follows `humanizer skill.md` in the repo root: no
em dashes, no not-X-but-Y contrasts, no unsourced metrics. Components
import and map over this data rather than hardcoding copy in JSX. When editing
site copy, edit the content file, not the component.

**Home page order** is an argument, so keep it: hero, problems, sample audit, the
audit offer, process, previews of the three pages, other ways to work, FAQ, final call to action. The audit is the
one offer the page sells. No price appears on the site; the FAQ explains how it is set.
`/sample-audit` renders `src/content/sample-audit.ts`, an invented company whose
figures must stay labelled as a sample and must add up. Booking links go through
`bookingLink()` so each one carries its placement.

**Identity and contact links are centralized** in `src/lib/site-config.ts`
(`siteConfig`) and feed the JSON-LD in `layout.tsx` and the page metadata.
`public/llms.txt` repeats some of it by hand, so update both together.

**Design tokens live in `src/app/globals.css`** as CSS custom properties
consumed through a Tailwind v4 `@theme inline` block (not `tailwind.config.js` —
this project uses Tailwind v4's CSS-first config). The palette is an
"operator-technical" adaptation of the Superhuman-style reference in
`design-reference/` (same spacing/typography restraint, recolored from warm
parchment + maroon to ink/paper + a single signal-green accent). Custom tokens:
`bg-canvas`, `bg-surface`, `text-ink`, `text-ink-secondary`, `text-ink-faint`,
`border-border`, `border-border-strong`, `bg-accent` / `text-accent`,
`bg-accent-soft`, `rounded-card`, `rounded-button`, `rounded-pill`,
`rounded-tag`. Stick to these instead of introducing new raw colors.

**`design-reference/`** holds the original refero.design extraction (Superhuman
style) the palette was adapted from. It's reference material, not part of the
build — don't import from it.

**Fonts** come from the `geist` npm package (`geist/font/sans`,
`geist/font/mono`), self-hosted, not `next/font/google`. Applied as CSS
variables in `layout.tsx` and consumed via the `--font-sans` / `--font-mono`
theme tokens.

**Scroll-reveal animation** is centralized in `src/components/Reveal.tsx`
(`motion/react`, `whileInView`, respects `prefers-reduced-motion`). Wrap new
section content in `<Reveal>` rather than writing bespoke animation code.

**Diagrams are hand-built inline SVG**, not screenshots or icon-library
assets: `src/components/diagrams/WaterfallDiagram.tsx` and
`RoutingDiagram.tsx`. They read the same CSS custom properties as the rest of
the page (`var(--color-ink)`, etc.) so they stay in sync with the palette
automatically.

**Hero orbit** (`src/components/LeadOrbit.tsx`, copy in `personas.ts` under
`orbit`): the 3D ring is built only at 1024px and up; smaller screens get one
flat panel. Never put opacity, filter or overflow on an ancestor of the ring, it
flattens the 3D and pulls the back panels in front of the portrait. Only show
tools Joseph has actually worked with.

**Icons** are from `@phosphor-icons/react` (`/dist/ssr` import path for
server components) — this is the only icon library in the project; don't add
a second one (e.g. lucide-react).

**Tool logos** are real brand marks rendered by `src/components/ToolLogo.tsx`
from `src/content/logo-manifest.json` (files in `public/logos/mark/`, fetched
from Brandfetch, or from the vendor's own site icon when the quota is out).
Tools with no asset fall back to a two-letter monogram chip. Simple Icons
doesn't carry most smaller GTM tools, so don't switch sources piecemeal.

**Proof and testimonials are placeholder data** (`src/content/proof.ts`,
`testimonials.ts`). Both are off the home page: `<Proof />` is commented out in
`page.tsx` and its nav link removed. Turn them back on only after the content
files hold real, approved engagements; don't just restyle the placeholders. The
hero carries no performance figures for the same reason: the lead travelling
around the portrait is a labelled synthetic record. Never add a metric without a source.

**SEO/AEO:** `src/app/layout.tsx` injects `@graph` JSON-LD (`ProfessionalService`,
`Person`, `WebSite`); `src/components/Faq.tsx` injects its own `FAQPage`
JSON-LD scoped to that section; `/tools` adds an `ItemList` and each review page
a `Review`. `src/app/sitemap.ts` (includes every review page) and `robots.ts` use the
Next.js Metadata API (not static files). `public/llms.txt` is a
manually-maintained AEO summary — update it if service/tool/FAQ content
changes materially, it won't regenerate itself.