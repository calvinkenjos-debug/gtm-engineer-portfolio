// `icon` names key into the PROBLEM_ICONS map in Problems.tsx (phosphor-icons/react).
export type ProblemIcon = "CopySimple" | "Shuffle" | "ClipboardText" | "LinkBreak" | "HandTap" | "Plugs";

export interface Problem {
  code: string;
  title: string;
  body: string;
  icon: ProblemIcon;
  /** Optional hover-preview image (src path). Falls back to the icon tile when unset. */
  image?: string;
}

export const problems: Problem[] = [
  {
    code: "GTM-01",
    title: "A lead arrives. The record is a ghost.",
    body: "Fields are blank, duplicated, or filled with junk by the time an AE opens the record.",
    icon: "CopySimple",
  },
  {
    code: "GTM-02",
    title: "Round robin sends your biggest lead to whoever is next.",
    body: "Round robin assignment, no scoring, reps waiting on leads that should have been disqualified on arrival.",
    icon: "Shuffle",
  },
  {
    code: "GTM-03",
    title: "Fields nobody fills, so reports get guessed.",
    body: "Nobody enforces them, so reporting becomes a translation exercise before it becomes an analysis.",
    icon: "ClipboardText",
  },
  {
    code: "GTM-04",
    title: "The note that mattered stayed in someone's inbox.",
    body: "Marketing to SDR to AE, and the notes that actually mattered stay in someone's inbox.",
    icon: "LinkBreak",
  },
  {
    code: "GTM-05",
    title: "Somebody is copy-pasting a list at 11pm.",
    body: "Lists built in spreadsheets, sequences started manually, no signal for who to contact first.",
    icon: "HandTap",
  },
  {
    code: "GTM-06",
    title: "Five tools. Zero system.",
    body: "The stack has a CRM, an enrichment tool, and three automation platforms, but nothing connects them on a schedule anyone trusts.",
    icon: "Plugs",
  },
];