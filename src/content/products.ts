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
    summary: "Three questions that tell you whether to hire, pay for one build or wait, and a scorecard for the interview.",
    format: "Guide and scorecard",
    cost: "Free",
    headline: "Before you hire a GTM engineer, check you need one.",
    intro:
      "Some teams need a full-time hire. Some need one build that someone else can run, and some need nothing yet. Three questions tell you which. If the answer is hire, print the scorecard and take it into the interview.",
    description:
      "Three questions that tell you whether to hire a GTM engineer, pay for a one-off build or wait, plus a printable interview scorecard written by someone who does the work.",
  },
];

// Before you hire a GTM engineer. The questions come first; the scorecard is
// only for readers whose answers say hire. The printable PDF is built from this
// same content by scripts/build-scorecard-pdf.mjs, so edit it here only.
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
    verdict: "Hire, and use the scorecard.",
    next: "If you named the number in question 3, start interviewing. If you couldn't, pick it before you post the job. It's the first thing the scorecard asks about.",
  },
];

// Written from the builder's side: what I'd want a hiring founder to ask me,
// and what a strong or weak answer sounds like. No hiring statistics.
export interface ScorecardRow {
  id: string;
  ask: string;
  strong: string;
  weak: string;
}

export const scorecard: ScorecardRow[] = [
  {
    id: "build",
    ask: "Walk me through something you built that's still running. What did it replace?",
    strong:
      "They describe what starts it, where the data comes from, where it writes, who uses what comes out, and what broke after launch.",
    weak: "A list of tools with no problem attached, like “I used Clay, n8n and HubSpot.”",
  },
  {
    id: "design",
    ask: "Why did you build it that way? What did you decide against?",
    strong: "They name a simpler or cheaper option they turned down and say why. Or a step they chose to leave manual.",
    weak: "“It's best practice,” or no other option ever came up.",
  },
  {
    id: "measure",
    ask: "What number told you it worked, and what was it before?",
    strong:
      "A before and after on a number the business cared about, and how they measured it. They say so when they couldn't measure something.",
    weak: "Activity counts: rows enriched, emails sent, workflows built.",
  },
  {
    id: "review",
    ask: "Where does a person review or approve something in your build, and why there?",
    strong:
      "They point to the step where a wrong call costs you an account, like merging records, changing an owner or emailing an existing customer.",
    weak: "“It's fully automated,” said as the main selling point.",
  },
  {
    id: "data",
    ask: "Tell me about a time the data was wrong. How did you find out?",
    strong:
      "A specific case, such as duplicates, an overwritten field or contacts who'd left, and the check they added so it couldn't happen quietly again.",
    weak: "They blamed the data provider and switched to another one.",
  },
  {
    id: "cost",
    ask: "What did it cost each month to run, and what would you cut?",
    strong:
      "They know the spend, filter out bad-fit accounts before paying to enrich them, and can say what one usable contact cost.",
    weak: "They don't know, or the company paid for it so it didn't come up.",
  },
  {
    id: "handover",
    ask: "If you left tomorrow, who could run what you built?",
    strong: "A named person on the team, and documents they can show you.",
    weak: "“I'd still be around,” or the answer is that it lives in their head.",
  },
];

export const scorecardScoring = {
  scale: "Score each row 1 for a weak answer, 2 for mixed and 3 for a strong one.",
  rule: "Whatever the total, two weak answers among questions 1, 4 and 7 is a no. Those cover what they built, where a person checks it and who runs it without them, which is what you live with after they leave.",
  tools:
    "Don't screen on tool names. The tools change every year. Someone who can answer these seven questions will learn whichever ones you use.",
};

export const scorecardPdf = "/downloads/gtm-engineer-interview-scorecard.pdf";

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

// Headings and connecting copy for the page and the PDF.
export const hireGuideCopy = {
  questionsHeading: "Three questions first",
  verdictsHeading: "What your answers mean",
  verdictHireLink: "Go to the scorecard",
  scorecardHeading: "The interview scorecard",
  scorecardIntro:
    "Seven questions I'd want to be asked if you were hiring me, with what a strong and a weak answer sound like.",
  scoreHeading: "Reading the score",
  toolsHeading: "Leave the tool list out",
  download: "Download the scorecard (PDF)",
  downloadNote: "Two pages, free, no email needed.",
  closeHeading: "Take it into the interview.",
  closeBody:
    "The PDF has the seven questions on two pages, with a box to score each answer and room for notes. If your answers said one build would do, I can do that build and hand it over written down.",
};
