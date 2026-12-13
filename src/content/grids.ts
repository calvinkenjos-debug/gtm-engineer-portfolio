export interface Grid {
  id: string;
  gridNumber: string;
  name: string;
  /** Company revenue the grid is designed for. */
  stage: string;
  purpose: string;
  /** What the grid does, in order. */
  steps: string[];
  /** Where it stops and waits, or refuses to act. */
  stops: string;
  columns: string[];
  /** Walkthrough at /videos/<slug>.mp4 with a poster at /videos/<slug>.jpg. */
  video?: { slug: string; length: string };
}

export const grids: Grid[] = [
  {
    id: "foundation",
    gridNumber: "Grid 00",
    name: "Shared Account and Contact Foundation",
    stage: "Every other grid uses this one",
    purpose: "Gives every later grid the same clean account and contact record to work from.",
    steps: [
      "Checks that the domain and the email are valid.",
      "Flags duplicate accounts and contacts.",
      "Gives each record one status, such as Ready, Duplicate or Needs Review.",
    ],
    stops: "A record that fails these checks never reaches a paid enrichment call.",
    columns: [
      "Company Domain",
      "Valid Domain",
      "Duplicate Account Key",
      "Work Email",
      "Email Status",
      "Duplicate Contact Key",
      "Consent or Opt-Out Status",
      "Data Quality Status",
    ],
    video: { slug: "grid00", length: "2:37" },
  },
  {
    id: "early-stage-outbound",
    gridNumber: "Grid 01",
    name: "Early-Stage Outbound",
    stage: "Up to $10M in revenue",
    purpose: "Turns a raw company list into outbound that's ready for someone to approve.",
    steps: [
      "Imports companies from Apollo, Sales Navigator, a CSV or the CRM.",
      "Marks each one Qualified, Review or Disqualified, with the reason.",
      "Finds one or two contacts, verifies their emails and drafts a message from real evidence.",
    ],
    stops: "A person approves every contact before it goes to Smartlead, Instantly or another sender.",
    columns: [
      "ICP Fit",
      "Target Persona",
      "Business Trigger",
      "Personalization Evidence",
      "Email Status",
      "Approval Status",
      "Outreach Campaign",
    ],
  },
  {
    id: "late-stage-icp",
    gridNumber: "Grid 02",
    name: "Late-Stage ICP and Inbound Enrichment",
    stage: "$10M to $50M in revenue",
    purpose: "Scores new leads against the customers you've already won and lost.",
    steps: [
      "Compares industry, size and tech stack with your closed-won accounts.",
      "Returns a similarity score, the traits that match and the evidence that's missing.",
      "Enriches each inbound lead, gives it a tier and an owner, and updates the CRM.",
    ],
    stops: "Sales only gets a notification when the lead passes the priority threshold.",
    columns: ["Closed-Won Similarity", "ICP Score", "Account Tier", "Lead Intent", "Recommended Owner", "Routing Reason"],
    video: { slug: "grid002", length: "2:57" },
  },
  {
    id: "growth-signals",
    gridNumber: "Grid 03",
    name: "Growth-Stage Signals and Routing",
    stage: "$50M to $200M in revenue",
    purpose: "Turns hiring, funding and intent signals into a lead for the right rep while the signal is fresh.",
    steps: [
      "Pulls hiring, funding, tech changes, website visits and intent into their own columns.",
      "Rates how strong each signal is and how old. After 90 days it counts as stale.",
      "Routes strong, fresh signals by country, company size and named account.",
    ],
    stops: "It never overwrites an account's current owner. Anything that matches no rule goes to manual review.",
    columns: ["Signal Strength", "Signal Freshness", "Territory", "Rep Owner", "Routing Status"],
  },
  {
    id: "midmarket-hygiene-copilot",
    gridNumber: "Grid 04",
    name: "Midmarket CRM Hygiene and GTM Copilot",
    stage: "$200M to $1B in revenue",
    purpose: "Cleans up the CRM, then prepares an account brief for the rep.",
    steps: [
      "Normalizes names, domains and emails, and rates how likely each duplicate is.",
      "Flags job changes, inactive contacts and conflicting owners.",
      "Researches a chosen account and drafts the next step and message.",
    ],
    stops: "It won't merge records because the names look alike. A person reviews every brief and CRM change first.",
    columns: ["Duplicate Group", "Data Quality Score", "Recommended Action", "Lifecycle Conflict", "CRM Update Status"],
  },
  {
    id: "enterprise-governance",
    gridNumber: "Grid 05",
    name: "Enterprise Governance and Compliance",
    stage: "Over $1B in revenue",
    purpose: "Adds consent, approval and an audit trail to every step.",
    steps: [
      "Records the source, owner, consent status and retention date for each record.",
      "Moves leads from marketing to sales in fixed stages.",
      "Sends rejected leads back to marketing with a reason.",
    ],
    stops:
      "Nothing reaches the CRM or a sender until consent, opt-out, vendor and human approval are all confirmed. Don't start with this one.",
    columns: ["Consent Status", "Data Owner", "Confidence Score", "CRM Sync Status", "Approval Required", "Audit Note"],
  },
];
