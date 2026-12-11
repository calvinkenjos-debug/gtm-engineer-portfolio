// Hero variants by visitor persona. Selected with ?p=<key> on the home URL.
// "ops" is the default and is what search engines see. Copy style: concrete,
// story-like, slightly playful. No metrics without a source.

export type PersonaKey = "ops" | "founder" | "agency";

export interface Persona {
  key: PersonaKey;
  headline: string;
  body: string;
  ctaLabel: string;
}

export const personas: Record<PersonaKey, Persona> = {
  ops: {
    key: "ops",
    headline: "Your best lead just landed with a rep who quit in March.",
    body: "I fix the enrichment, routing and CRM rules behind that. I build inside the stack you already pay for, and I keep a person in the loop wherever a wrong call would cost you an account.",
    ctaLabel: "Book an audit",
  },
  founder: {
    key: "founder",
    headline: "Your reps are pasting lists at 11pm. There is a system for that.",
    body: "I build the enrichment, routing and CRM rules that take that work off your team. I use the tools you already own, and a person reviews any call that could cost you a deal.",
    ctaLabel: "Book a call",
  },
  agency: {
    key: "agency",
    headline: "Your client's CRM is a mess. I fix it so you don't have to.",
    body: "I work as the quiet subcontractor behind your agency. I take the enrichment, routing and CRM cleanup inside the stack your client already has, and hand it back documented.",
    ctaLabel: "Talk subcontracting",
  },
};

export const defaultPersona: PersonaKey = "ops";

export function isPersonaKey(value: string): value is PersonaKey {
  return value in personas;
}
