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
    id: "freelance",
    name: "Freelance build",
    body: "You know what needs building. I'll set up the routing, enrichment, automation or reporting and hand it over documented.",
    linkLabel: "Talk about a build",
    bookingUrl: `${siteConfig.bookCallUrl}/freelancing`,
  },
];
