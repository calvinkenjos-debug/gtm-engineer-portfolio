export interface ProcessStep {
  name: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  {
    name: "We talk for 30 minutes",
    body: "You tell me what keeps going wrong. If an audit won't help, I'll say so on the call.",
  },
  {
    name: "I read your setup",
    body: "I follow real leads from the form to the rep with read-only access, and note every rule they hit on the way.",
  },
  {
    name: "We go through the list",
    body: "You see each problem, the records behind it, and the one I'd fix first.",
  },
  {
    name: "You choose who fixes it",
    body: "It can be your team, me or another contractor. The report gives any of them enough to start.",
  },
];
