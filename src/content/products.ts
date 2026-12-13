// The one free product on /digital-products. The checks mirror the problems in
// the sample audit, so a failed check has a worked example to read next.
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
