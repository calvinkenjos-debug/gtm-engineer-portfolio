import { siteConfig } from "@/lib/site-config";

// The audit is the one offer the home page sells. No price is shown on the
// page; the FAQ explains how it gets set.
export const auditOffer = {
  heading: "The audit finds the rule that's losing your leads.",
  intro: "I follow real leads through your CRM and write down where they go wrong. At the end, you have five things.",
  deliverables: [
    {
      name: "The leads that are stuck right now",
      body: "A list of open leads with the wrong owner, or no owner. Your team can start calling them the same day.",
    },
    {
      name: "A ranked fix list",
      body: "Every problem with the records that prove it, how long the fix takes, and which one to do first.",
    },
    {
      name: "A map of what happens to a lead",
      body: "Each step from the form to the rep, including the automations nobody remembers building.",
    },
    {
      name: "A list of what to leave alone",
      body: "The tools you don't need to buy and the parts that already work.",
    },
    {
      name: "A walkthrough with your team",
      body: "We go through it together, and you keep the report. It's written so your own people can do the fixes.",
    },
  ],
  needs: "I need read-only access to your CRM, and an hour with someone who knows how leads come in.",
  ctaNote: "The first call is 30 minutes. We decide what the audit should cover.",
} as const;

export interface OtherService {
  id: string;
  name: string;
  body: string;
  linkLabel: string;
  bookingUrl: string;
}

export const otherServices: OtherService[] = [
  {
    id: "consulting",
    name: "Consulting",
    body: "You're about to buy a tool, hire someone or redesign the CRM. I'll review the plan before you spend the money.",
    linkLabel: "Talk about a plan",
    bookingUrl: `${siteConfig.bookCallUrl}/consulting`,
  },
  {
    id: "fractional",
    name: "Fractional GTM engineer",
    body: "You need systems built and kept running, but not a full-time hire. I work part-time on your routing, enrichment, automation and reporting, and hand it over documented.",
    linkLabel: "Talk about fractional work",
    // The Cal.com event is still named "freelancing".
    bookingUrl: `${siteConfig.bookCallUrl}/freelancing`,
  },
];

// The /services page. Three offers in the order most teams take them: the audit
// gets a foot in the door, consulting and fractional work are the larger
// engagements. No prices on the site.
export interface ServiceStep {
  id: string;
  name: string;
  tagline: string;
  forWho: string;
  includes: readonly string[];
  terms: string;
  linkLabel: string;
  bookingUrl: string;
  secondary?: { label: string; href: string };
}

const consulting = otherServices.find((s) => s.id === "consulting")!;
const fractional = otherServices.find((s) => s.id === "fractional")!;

export const servicesPage = {
  headline: "Three ways to work with me, in the order most teams take them.",
  intro:
    "Most teams start with the audit to find what's losing leads. Some then bring me in to check a plan before they spend on it. Others keep me on part-time to build the fixes and keep them running.",
  steps: [
    {
      id: "audit",
      name: "Audit",
      tagline: "Find the rule that's losing your leads.",
      forWho: "You know leads are slipping through, but not where or why.",
      includes: auditOffer.deliverables.map((d) => d.name),
      terms: `${auditOffer.needs} The fee is fixed in writing after the first call.`,
      linkLabel: "Book an audit",
      bookingUrl: siteConfig.auditUrl,
      secondary: { label: "Read a sample audit", href: "/sample-audit" },
    },
    {
      id: "consulting",
      name: "Consulting",
      tagline: "A second opinion before you spend the money.",
      forWho: consulting.body,
      includes: [
        "A review of the plan against how your leads actually move today",
        "What I'd change, cut or do first, written down",
        "The questions to put to vendors or candidates before you sign",
        "A call to go through it with whoever makes the decision",
      ],
      terms: "Scoped to one decision. The fee is agreed in writing after the first call.",
      linkLabel: consulting.linkLabel,
      bookingUrl: consulting.bookingUrl,
    },
    {
      id: "fractional",
      name: "Fractional GTM engineer",
      tagline: "The systems built and kept running, without a full-time hire.",
      forWho:
        "The audit found more than your team can fix, or there's a system someone has to look after every week.",
      includes: [
        "Building the routing, enrichment, qualification and reporting from the fix list",
        "A person checks any step that could cost you an account",
        "Running and fixing those systems each month",
        "Everything written down, so your team can take it over",
      ],
      terms: "A set amount of time each month, agreed in writing. It ends when your team is ready to run it.",
      linkLabel: fractional.linkLabel,
      bookingUrl: fractional.bookingUrl,
      secondary: { label: "Not sure you need one? Check first", href: "/digital-products/before-you-hire-a-gtm-engineer" },
    },
  ] satisfies ServiceStep[],
  pricing: "None of these has a public price. Each fee is agreed in writing after the first call, once the scope is clear.",
};
