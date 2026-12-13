import { siteConfig } from "@/lib/site-config";

// Hero variants by visitor persona. Selected with ?p=<key> on the home URL.
// "ops" is the default and is what search engines see. Copy style: concrete,
// story-like, slightly playful. No metrics without a source.

export type PersonaKey = "ops" | "founder" | "agency";

export interface OrbitStep {
  /** Logo slug from logo-manifest.json. Leave out for the step a person takes. */
  slug?: string;
  name: string;
  line: string;
}

export interface OrbitOutcome {
  heading: string;
  label: string;
  value: string;
  detail: string;
}

/** The synthetic record that travels around the portrait in the hero. */
export interface PersonaOrbit {
  title: string;
  tag: string;
  steps: OrbitStep[];
  before: OrbitOutcome;
  after: OrbitOutcome;
  /** Shown in the "after" card until the person has decided. */
  pending: string;
}

export interface Persona {
  key: PersonaKey;
  orbit: PersonaOrbit;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const personas: Record<PersonaKey, Persona> = {
  ops: {
    key: "ops",
    orbit: {
      title: "Lead #4,821: caught before it hit your AE",
      tag: "Synthetic record",
      steps: [
        { slug: "hubspot", name: "HubSpot", line: "Lead form filled in at 9:02." },
        { slug: "clay", name: "Clay", line: "Two sources, two headcounts." },
        { slug: "salesforce", name: "Salesforce", line: "Already a customer. Dave owns it." },
        { slug: "n8n", name: "n8n", line: "Dave left in March. Stop here." },
        { name: "A person", line: "Hands the account to Megan." },
        { slug: "outreach", name: "Outreach", line: "Megan's intro goes out at 9:11." },
      ],
      before: { heading: "Without the rules", label: "Lead owner", value: "Dave", detail: "Left in March." },
      after: { heading: "With them", label: "Lead owner", value: "Megan", detail: "In today." },
      pending: "Checking who's here",
    },
    headline: "Your best lead just landed with a rep who quit in March.",
    body: "I fix the enrichment, routing and CRM rules behind that. I build inside the stack you already pay for, and I keep a person in the loop wherever a wrong call would cost you an account.",
    ctaLabel: "Book an audit",
    ctaUrl: siteConfig.auditUrl,
  },
  founder: {
    key: "founder",
    orbit: {
      title: "The 11pm list: built before your rep sat down",
      tag: "Synthetic run",
      steps: [
        { slug: "clay", name: "Clay", line: "Pulls the accounts that fit at 6am." },
        { slug: "rb2b", name: "RB2B", line: "One read your pricing last night." },
        { slug: "claude", name: "Claude", line: "Drafts a reason to call each one." },
        { slug: "hubspot", name: "HubSpot", line: "One account, two owners. Stop." },
        { name: "A person", line: "Picks the owner. Takes a minute." },
        { slug: "smartlead", name: "Smartlead", line: "The sequence starts at 9:15." },
      ],
      before: { heading: "Without a system", label: "List built by", value: "Your rep", detail: "At 11pm, by hand." },
      after: { heading: "With one", label: "List built by", value: "The system", detail: "Before the first coffee." },
      pending: "Running since 6am",
    },
    headline: "Your reps are pasting lists at 11pm. There is a system for that.",
    body: "I build the enrichment, routing and CRM rules that take that work off your team. I use the tools you already own, and a person reviews any call that could cost you a deal.",
    ctaLabel: "Book an audit",
    ctaUrl: siteConfig.auditUrl,
  },
  agency: {
    key: "agency",
    orbit: {
      title: "Client #7: inherited a mess, handed back documented",
      tag: "Synthetic engagement",
      steps: [
        { slug: "hubspot", name: "HubSpot", line: "Two workflows fight over one field." },
        { slug: "zapier", name: "Zapier", line: "A zap nobody remembers building." },
        { slug: "zoominfo", name: "ZoomInfo", line: "Overwrites numbers reps had fixed." },
        { slug: "n8n", name: "n8n", line: "Merge touches a live deal. Stop." },
        { name: "A person", line: "Checks with you before touching it." },
        { slug: "instantly", name: "Instantly", line: "The test lead makes it all the way." },
      ],
      before: { heading: "When I get it", label: "Who can explain it", value: "Nobody", detail: "The builder moved on." },
      after: { heading: "When you get it back", label: "Who can explain it", value: "Your client", detail: "It's written down." },
      pending: "Still untangling",
    },
    headline: "Your client's CRM is a mess. Hand it to me and keep the client.",
    body: "I work as the quiet subcontractor behind your agency. I take the enrichment, routing and CRM cleanup inside the stack your client already has, and hand it back documented.",
    ctaLabel: "Talk subcontracting",
    ctaUrl: `${siteConfig.bookCallUrl}/freelancing`,
  },
};

export const defaultPersona: PersonaKey = "ops";

export function isPersonaKey(value: string): value is PersonaKey {
  return value in personas;
}
