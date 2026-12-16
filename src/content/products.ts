// Digital products. Each entry is a row on /digital-products and its own page
// at /digital-products/<slug> with its own share image. Only list finished ones.
export interface Product {
  slug: string;
  /** What it's called in the list and on the share image. */
  name: string;
  /** One sentence for the list: what the reader gets. */
  summary: string;
  /** Short facts for the list, e.g. "Checklist" and "Free". */
  format: string;
  cost: string;
  /** Headline, opening paragraph and search description of its own page. */
  headline: string;
  intro: string;
  description: string;
}

export const products: Product[] = [
  {
    slug: "lead-leak-check",
    name: "The lead leak check",
    summary: "Six checks to run on your own CRM, to find leads that are stuck, misrouted or duplicated.",
    format: "Checklist",
    cost: "Free",
    headline: "Find out if your CRM is losing leads.",
    intro: "The lead leak check is free. You run six checks on your own CRM and don't have to give anyone access.",
    description:
      "Six checks you can run on your own CRM to find leads that are stuck, misrouted or duplicated. Free, with a worked example for each one.",
  },
  {
    slug: "before-you-hire-a-gtm-engineer",
    name: "Before you hire a GTM engineer",
    summary: "Three questions that tell you whether to hire, pay for one build or wait.",
    format: "Guide",
    cost: "Free",
    headline: "Before you hire a GTM engineer, check you need one.",
    intro:
      "Some teams need a full-time hire. Some need one build that someone else can run, and some need nothing yet. Three questions tell you which.",
    description:
      "Three questions that tell you whether to hire a GTM engineer, pay for a one-off build or wait, written by someone who does the work.",
  },
];

// Before you hire a GTM engineer: three questions and what the answers mean.
export interface HireQuestion {
  id: string;
  question: string;
  detail: string;
}

export const hireQuestions: HireQuestion[] = [
  {
    id: "refill",
    question: "Does your list of accounts run out every week?",
    detail:
      "If you can name every company you'll sell to this quarter, it doesn't. Finding, checking and enriching new accounts is only a job when the list keeps running out.",
  },
  {
    id: "upkeep",
    question: "Is there a system someone has to keep running every week?",
    detail:
      "Enrichment, routing, CRM syncs and sending all break in small ways: a field gets overwritten, a provider changes, a rep leaves. If nothing like that exists yet, there's nothing to look after.",
  },
  {
    id: "number",
    question: "Can you name the number this person would move?",
    detail:
      "Meetings booked, time to first reply on demo requests, or what you pay for a usable contact. Without one, you won't be able to tell whether the hire worked.",
  },
];

export interface HireVerdict {
  id: "wait" | "build" | "hire";
  when: string;
  verdict: string;
  next: string;
}

export const hireVerdicts: HireVerdict[] = [
  {
    id: "wait",
    when: "You said no to questions 1 and 2.",
    verdict: "Wait.",
    next: "Send to the list you already have. Come back to this page when it runs out or when something needs looking after every week.",
  },
  {
    id: "build",
    when: "You said yes to only one of questions 1 and 2.",
    verdict: "Pay for one build.",
    next: "Have someone build it once, write it down and hand it to your team. A full-time hire makes sense once the work comes back every week.",
  },
  {
    id: "hire",
    when: "You said yes to questions 1 and 2.",
    verdict: "Hire.",
    next: "If you named the number in question 3, start interviewing. If you couldn't, pick it before you post the job, and ask every candidate how they'd move it.",
  },
];

// The checks in the lead leak check mirror the problems in the sample audit, so
// a failed check has a worked example to read next.
export interface LeakCheck {
  id: string;
  question: string;
  how: string;
  fails: string;
}

export const leakChecks: LeakCheck[] = [
  {
    id: "owners",
    question: "Do any open leads belong to someone who left?",
    how: "List your open leads by owner. Compare those names with the people who work there today.",
    fails: "Even one lead belongs to someone who's gone.",
  },
  {
    id: "customers",
    question: "Do existing customers reach their account owner?",
    how: "Find ten recent demo requests from companies that already pay you. Look at who got each one.",
    fails: "Any of them went to a different rep.",
  },
  {
    id: "overwrites",
    question: "Do your reps' corrections survive?",
    how: "Correct the phone number on five contacts and write the numbers down. Look again in a week.",
    fails: "Any of the old numbers came back.",
  },
  {
    id: "scores",
    question: "Does a high score mean a good lead?",
    how: "Open your 20 highest-scoring leads and read them one at a time.",
    fails: "Your reps wouldn't want to call several of them.",
  },
  {
    id: "sources",
    question: "Do you know where your leads came from?",
    how: "Count last month's leads with a blank source.",
    fails: "There are enough that you wouldn't trust the report to cut a budget.",
  },
  {
    id: "duplicates",
    question: "Does one form create one person?",
    how: "Fill in your own demo form with a test name. Wait ten minutes, then search the CRM for it.",
    fails: "You find two records.",
  },
];

// Headings and connecting copy for the page.
export const hireGuideCopy = {
  questionsHeading: "Three questions first",
  verdictsHeading: "What your answers mean",
  closeHeading: "Not sure it's a hire yet?",
  closeBody: "If your answers said one build would do, I can do it as fractional work and hand it over written down.",
  // The three steps shown under the headline, each linking to its section.
  steps: [
    { href: "#questions", label: "Answer three questions", time: "1 minute" },
    { href: "#verdict", label: "Get your answer", time: "Hire, build or wait" },
  ],
  yes: "Yes",
  no: "No",
  verdictPending: "Answer questions 1 and 2 to see which fits.",
  verdictYours: "Your answer",
  numberMissing: "You haven't named the number yet. Pick it before you post the job.",
};

