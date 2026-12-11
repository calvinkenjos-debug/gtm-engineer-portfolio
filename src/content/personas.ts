// Hero variants by visitor persona. Selected with ?p=<key> on the home URL.
// "ops" is the default and is what search engines see. Copy style: concrete,
// story-like, slightly playful. No metrics without a source.

export type PersonaKey = "ops" | "founder" | "agency";

export interface CardStep {
  state: string;
  detail: string;
  /** A person decides here. Rendered with the hand icon instead of a check. */
  review?: boolean;
}

export interface PersonaCard {
  title: string;
  tag: string;
  steps: CardStep[];
}

export interface Persona {
  key: PersonaKey;
  card: PersonaCard;
  headline: string;
  body: string;
  ctaLabel: string;
}

export const personas: Record<PersonaKey, Persona> = {
  ops: {
    key: "ops",
    card: {
      title: "Lead #4,821: caught before it hit your AE",
      tag: "Synthetic record",
      steps: [
        { state: "Enriched", detail: "Two data sources filled the blanks. They disagreed on headcount, so the record got a flag." },
        { state: "Qualified", detail: "Great fit, lukewarm intent. Scored separately, so one score can't hide the other." },
        { state: "Routed", detail: "The company is already a customer. The lead goes to its account owner, not the next rep in the wheel." },
        { state: "Held for review", detail: "That owner is on leave. A person picks the backup before anything gets sent.", review: true },
      ],
    },
    headline: "Your best lead just landed with a rep who quit in March.",
    body: "I fix the enrichment, routing and CRM rules behind that. I build inside the stack you already pay for, and I keep a person in the loop wherever a wrong call would cost you an account.",
    ctaLabel: "Book an audit",
  },
  founder: {
    key: "founder",
    card: {
      title: "The 11pm list: built before your rep sat down",
      tag: "Synthetic run",
      steps: [
        { state: "Matched", detail: "Target accounts pulled against your ICP rules. No spreadsheet was opened." },
        { state: "Enriched", detail: "Contacts found from two sources. Bounces were filtered out before anyone saw them." },
        { state: "Prioritized", detail: "Warm accounts float to the top. Cold ones wait their turn." },
        { state: "Held for review", detail: "One big account has two owners. A person decides before a sequence starts.", review: true },
      ],
    },
    headline: "Your reps are pasting lists at 11pm. There is a system for that.",
    body: "I build the enrichment, routing and CRM rules that take that work off your team. I use the tools you already own, and a person reviews any call that could cost you a deal.",
    ctaLabel: "Book a call",
  },
  agency: {
    key: "agency",
    card: {
      title: "Client #7: inherited a mess, handed back documented",
      tag: "Synthetic engagement",
      steps: [
        { state: "Audited", detail: "Fields, owners and automations mapped. Two workflows were quietly fighting each other." },
        { state: "Rebuilt", detail: "Duplicate and routing rules rewritten inside the CRM your client already pays for." },
        { state: "Tested", detail: "Dummy leads went down every path before a real one touched it." },
        { state: "Handed back", detail: "Documented in plain language, so your client's team can run it without either of us.", review: true },
      ],
    },
    headline: "Your client's CRM is a mess. Hand it to me and keep the client.",
    body: "I work as the quiet subcontractor behind your agency. I take the enrichment, routing and CRM cleanup inside the stack your client already has, and hand it back documented.",
    ctaLabel: "Talk subcontracting",
  },
};

export const defaultPersona: PersonaKey = "ops";

export function isPersonaKey(value: string): value is PersonaKey {
  return value in personas;
}
