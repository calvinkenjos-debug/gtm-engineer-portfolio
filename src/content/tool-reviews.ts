// Editorial review pages at /tools/[slug]. Only tools with an entry here get a
// page; the rest of the directory links straight to the vendor.
//
// Rules for this file:
// - Facts (pricing model, free option, integrations, data handling) should come
//   from vendor pages or official CRM marketplaces listed in `sources`.
//   Reputable independent sources may support only the facts they directly
//   establish; do not use them to infer pricing, security, or native CRM status.
// - A CRM integration is "native" only when the vendor (or the CRM's official
//   marketplace) documents it. Anything else is "not-documented", never "no".
// - Judgments (verdict, best fit, skip if) are opinion and read as opinion.

export type CrmName = "hubspot" | "salesforce" | "attio";

export interface CrmCompat {
  status: "native" | "not-documented" | "self";
  /** Plan or condition the integration depends on, e.g. "Growth plan and above". */
  detail?: string;
}

export interface ToolReview {
  slug: string;
  verdict: string;
  bestFor: string[];
  skipIf: string[];
  /** Platform-terms or legal caveat, shown as a callout. */
  caution?: string;
  pricing: string;
  pricingUrl?: string;
  pricingLabel?: string;
  crm: Record<CrmName, CrmCompat>;
  data: string;
  alternatives: string[];
  lastReviewed: string;
  sources: string[];
}

const ND: CrmCompat = { status: "not-documented" };

export const toolReviews: ToolReview[] = [
  {
    slug: "hubspot",
    verdict:
      "The safe default CRM for a B2B team between seed and mid-market. Plan the seat and contact costs before they grow.",
    bestFor: [
      "Teams that want marketing email, forms, the sales pipeline and service tickets on one contact database.",
      "Founders setting up a first CRM who need it working this month without hiring an admin.",
    ],
    skipIf: [
      "Your data model needs many custom objects and relationships. Attio and Salesforce bend further.",
      "Contact volume will grow fast on a tight budget. Pro and Enterprise charge for marketing-contact tiers and credits on top of seats.",
    ],
    pricing:
      "Free plan for up to 2 users. Starter is priced per seat. Pro and Enterprise include core seats, then charge for extra seats, marketing-contact tiers and HubSpot Credits, plus a one-time onboarding fee.",
    pricingUrl: "https://www.hubspot.com/pricing",
    crm: {
      hubspot: { status: "self" },
      salesforce: { status: "native", detail: "Built and certified by HubSpot" },
      attio: ND,
    },
    data: "HubSpot links to its SOC 2 Type II and SOC 3 reports and security overview. Hosting-region options and ISO 27001 status were not confirmed on the public security page.",
    alternatives: ["salesforce", "attio", "pipedrive"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.hubspot.com/pricing",
      "https://ecosystem.hubspot.com/marketplace/apps/salesforce",
      "https://legal.hubspot.com/security",
      "https://trust.hubspot.com",
    ],
  },
  {
    slug: "attio",
    verdict:
      "A flexible CRM for teams that want the data model shaped around their motion, with fewer built-in marketing tools than HubSpot.",
    bestFor: [
      "Motions that don't fit a standard pipeline, like partnerships, investor relations or product-led accounts, and need custom objects.",
      "Builders who plan to drive the CRM through its API and automations.",
    ],
    skipIf: [
      "You want to send marketing email and run forms from the CRM itself.",
      "HubSpot or Salesforce has to stay in sync alongside it. Attio documents imports from both, not an ongoing sync, so you would need a third-party sync tool.",
    ],
    pricing:
      "Free plan for up to 3 seats and a 14-day Pro trial. Paid plans are per seat, with limits on records and objects. AI and workflow features draw on credits.",
    pricingUrl: "https://attio.com/pricing",
    crm: {
      hubspot: { status: "not-documented", detail: "Import only" },
      salesforce: { status: "not-documented", detail: "Import only" },
      attio: { status: "self" },
    },
    data: "The public Trust Center did not expose certification or hosting-region details in this review. Ask Attio for its current security package and hosting options.",
    alternatives: ["hubspot", "salesforce", "folk"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://attio.com/pricing",
      "https://trust.attio.com",
      "https://attio.com/help/reference/apps/data-and-enrichment-apps/clay-app",
    ],
  },
  {
    slug: "clay",
    verdict:
      "The most flexible enrichment workbench in this directory, if someone on the team will own the tables and watch the credit spend.",
    bestFor: [
      "Waterfall enrichment across many providers, with rules for which source to trust.",
      "Account research with AI columns before a record reaches the CRM.",
    ],
    skipIf: [
      "Nobody has time to build and maintain tables. Clay needs an operator, and neglected tables keep spending credits.",
      "You need CRM auto-sync on the free plan. Clay lists auto-sync and enrichment on Growth.",
    ],
    pricing:
      "Free includes 500 actions and 100 data credits a month, with tables capped at 200 rows. A 14-day trial is available. Growth adds CRM auto-sync and enrichment.",
    pricingUrl: "https://www.clay.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Auto-sync and enrichment on Growth" },
      salesforce: { status: "native", detail: "Auto-sync and enrichment on Growth" },
      attio: { status: "native", detail: "Documented by Attio" },
    },
    data: "Clay states SOC 2 Type II, ISO 27001 and ISO 42001 certification and CCPA compliance.",
    alternatives: ["bitscale", "fullenrich", "apollo"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.clay.com/pricing",
      "https://university.clay.com/docs/hubspot-integration-overview",
      "https://university.clay.com/docs/salesforce-integration-overview",
      "https://attio.com/help/reference/apps/data-and-enrichment-apps",
    ],
  },
  {
    slug: "bitscale",
    verdict:
      "A grid-based enrichment and research workspace that charges credits only when a result comes back. The Grid Room builds run on it.",
    bestFor: [
      "Teams that want enrichment grids without paying for empty lookups.",
      "Small teams and agencies that want to test enrichment on a free plan before committing.",
    ],
    skipIf: [
      "You need Salesforce sync on a lower plan. It sits on the Booster plan.",
      "Your security review needs SOC 2 below enterprise. Bitscale lists it under Enterprise.",
    ],
    pricing:
      "Lifetime free plan with 200 credits, no card needed. Paid plans combine credits with a monthly search quota, and credits are charged only on valid results.",
    pricingUrl: "https://www.bitscale.ai/pricing",
    crm: {
      hubspot: { status: "native", detail: "Two-way sync, Growth plan" },
      salesforce: { status: "native", detail: "Booster plan" },
      attio: ND,
    },
    data: "Bitscale lists SOC 2 on Enterprise and displays GDPR compliance. Its public security page did not confirm a hosting region.",
    alternatives: ["clay", "fullenrich", "blitzapi"],
    lastReviewed: "2026-11-11",
    sources: ["https://www.bitscale.ai/pricing", "https://bitscale.ai/security"],
  },
  {
    slug: "blitzapi",
    verdict:
      "A B2B data API for teams that build their own pipelines in code or agents, priced by monthly record volume instead of per lookup.",
    bestFor: [
      "GTM engineers building enrichment in Python, TypeScript or an MCP-capable agent.",
      "High-volume people and company search, where per-credit pricing gets expensive.",
    ],
    skipIf: [
      "You want a no-code interface. BlitzAPI is an API with SDKs and an MCP server.",
      "You need it to write to the CRM by itself. Its site documents no native CRM integration, so that step is yours to build.",
    ],
    pricing:
      "1,000 free records, no card needed. Plans set a monthly fair-use record quota and a per-second rate limit, and calls pause at the quota until the next cycle or an upgrade. Every endpoint is available on every plan.",
    pricingUrl: "https://www.blitz-api.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "BlitzAPI SAS is identified as the data controller in Paris, France. The top plan offers a DPA and zero data retention. SOC 2 status and hosting region were not confirmed.",
    alternatives: ["peopledatalabs", "crustdata", "clay"],
    lastReviewed: "2026-11-11",
    sources: ["https://blitz-api.ai", "https://www.blitz-api.ai/pricing", "https://blitz-api.ai/legal/privacy"],
  },
  {
    slug: "treg",
    verdict:
      "One key and pay-per-call billing for thousands of data endpoints, built for coding agents that need SEO, enrichment or ad data in the middle of a task.",
    bestFor: [
      "Agent builders in Claude Code or similar tools who would rather not sign up with dozens of data vendors.",
      "One-off research jobs where a subscription to each provider would cost more than the calls.",
    ],
    skipIf: [
      "Your team works in no-code tools. treg is meant to be called from an agent or from code.",
      "You need CRM writes out of the box. treg is an access layer, and the CRM step is yours to build.",
    ],
    pricing:
      "No subscription. $1.00 of free credit to start, then pay per call at the provider's rate with no markup. Calls made with your own provider key are not metered.",
    pricingUrl: "https://treg.to/catalog",
    pricingLabel: "Per-call prices in the catalog",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Open source under Apache 2.0. Superdesign Dev Pty Ltd operates the hosted service. The privacy policy says request and response bodies passing through the proxy are not stored. Country, hosting region and compliance details were not confirmed.",
    alternatives: ["blitzapi", "apify", "clay"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://treg.to",
      "https://treg.to/catalog",
      "https://treg.to/privacy",
      "https://treg.to/terms",
    ],
  },
  {
    slug: "n8n",
    verdict:
      "The automation platform to choose when you want code steps, AI agent nodes and the option to self-host, and someone can maintain it.",
    bestFor: [
      "Teams with an engineer or technical operator who wants JavaScript or Python inside workflows.",
      "Companies that need workflows and data on their own infrastructure.",
    ],
    skipIf: [
      "Nobody will look after a self-hosted instance. Self-hosting means you own upgrades, backups and uptime.",
      "You need the largest catalog of prebuilt app connectors. Zapier has more.",
    ],
    pricing:
      "The self-hosted Community edition is free. Cloud plans are priced per workflow execution, with unlimited users and workflows, and include a free trial.",
    pricingUrl: "https://n8n.io/pricing/",
    crm: {
      hubspot: { status: "native", detail: "Built-in node" },
      salesforce: { status: "native", detail: "Built-in node" },
      attio: { status: "not-documented", detail: "No built-in or specific community node confirmed" },
    },
    data: "n8n Cloud stores data in Frankfurt, Germany. Its security program aligns with SOC 2, and n8n provides a SOC 3 report. Self-hosting keeps workflow data on your own servers, but encryption at rest is then your responsibility.",
    alternatives: ["make", "zapier", "pipedream"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://n8n.io/pricing/",
      "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hubspot/",
      "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.salesforce/",
      "https://docs.n8n.io/integrations/builtin/app-nodes.md",
      "https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes.md",
      "https://n8n.io/legal/security/",
    ],
  },
  {
    slug: "smartlead",
    verdict:
      "Cold email at volume across many inboxes, priced by contacts and sends instead of by mailbox.",
    bestFor: [
      "Agencies and teams sending from many mailboxes, with rotation and warmup in one tool.",
      "Outbound where replies need to land in one inbox and sync to HubSpot.",
    ],
    skipIf: [
      "You send low volume from one or two inboxes. A simpler sender will do.",
      "You need documented Salesforce sync details before rollout. Smartlead describes a native two-way sync, but object coverage was not confirmed.",
    ],
    caution:
      "Cold email rules differ by country. Check CAN-SPAM, GDPR, PECR and the laws where your prospects are before you send.",
    pricing:
      "Free trial on every plan, no card needed. Plans scale by active contacts and emails sent per month, and mailboxes are unlimited.",
    pricingUrl: "https://www.smartlead.ai/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native", detail: "Vendor describes bi-directional sync; object coverage not confirmed" },
      attio: ND,
    },
    data: "Smartlead publishes a GDPR-focused DPA. It names 521 Products Pty Ltd as the contracting entity. Hosting region and security certifications were not confirmed.",
    alternatives: ["instantly", "lemlist", "woodpecker"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.smartlead.ai/pricing",
      "https://www.smartlead.ai/integrations",
      "https://smartlead.ai/dpa",
    ],
  },
  {
    slug: "heyreach",
    verdict:
      "LinkedIn outreach from several sender accounts with one shared inbox. Read the platform risk below before you connect an account.",
    bestFor: [
      "Teams that have already accepted the risk of LinkedIn automation and need several senders in one inbox.",
      "Outbound built in Clay or Smartlead that adds a LinkedIn step.",
    ],
    skipIf: [
      "You can't afford a restricted LinkedIn account.",
      "You need a Salesforce sync. It is not documented in HeyReach's integration catalog.",
    ],
    caution:
      "LinkedIn's User Agreement (section 8.2) prohibits bots and other unauthorized automated methods to access the service, add or download contacts, or send messages, and LinkedIn can restrict accounts that break it. Read the agreement and the privacy rules that apply to your prospects before using any LinkedIn automation.",
    pricing:
      "14-day trial with 3 LinkedIn accounts, no card needed. Billing is per LinkedIn sender, and team members are free.",
    pricingUrl: "https://www.heyreach.io/pricing",
    crm: {
      hubspot: { status: "native", detail: "Listed on the pricing page" },
      salesforce: ND,
      attio: ND,
    },
    data: "HeyReach's privacy policy identifies HeyReach Inc OÜ as the company. Hosting region, security certifications and DPA terms were not confirmed in its public pages reviewed.",
    alternatives: ["linkedin", "lagrowthmachine", "expandi"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.heyreach.io/pricing",
      "https://www.heyreach.io/privacy-policy",
      "https://www.linkedin.com/legal/user-agreement",
    ],
  },
  {
    slug: "default",
    verdict:
      "A Salesforce-focused inbound routing and meeting platform for teams that want qualification, assignment and booking in one workflow.",
    bestFor: [
      "Your inbound team needs new leads matched to Salesforce Accounts or HubSpot Companies by email domain.",
      "You want matched people assigned to the account owner and unmatched people sent to a round-robin queue.",
    ],
    skipIf: [
      "A human must approve or override each route before assignment. That step was not confirmed in the public docs reviewed.",
      "You need Attio as the CRM today. Default lists its Attio integration as coming soon.",
    ],
    pricing:
      "Paid plans combine an annual platform subscription and per-seat fees, with optional enrichment credits. The public pricing page does not list a free plan.",
    pricingUrl: "https://www.default.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Creates, matches and updates HubSpot records" },
      salesforce: { status: "native", detail: "Reads and writes standard and custom objects" },
      attio: { status: "not-documented", detail: "Integration listed as coming soon" },
    },
    data: "Default states SOC 2 Type II and provides its report on request. Hosting region and DPA terms were not confirmed in the public docs reviewed.",
    alternatives: ["chilipiper", "leandata", "revenuehero"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.default.com/pricing",
      "https://www.default.com/integrations",
      "https://docs.os.default.com/guides/demo-request-routing.md",
      "https://docs.os.default.com/guides/account-based-routing.md",
      "https://docs.os.default.com/settings/connections/salesforce.md",
      "https://docs.os.default.com/settings/integrations/hubspot.md",
      "https://docs.os.default.com/overview/security.md",
    ],
  },
  {
    slug: "chilipiper",
    verdict:
      "Inbound routing and scheduling for Salesforce teams that want to assign a lead and book a meeting from the same conversion flow.",
    bestFor: [
      "Your team needs form and chat leads routed against Salesforce fields, including custom objects.",
      "You want round-robin distribution and booking links in one inbound workflow.",
    ],
    skipIf: [
      "You need pricing or implementation without a sales conversation. The listed plans direct buyers to book a demo.",
      "You need a documented human approval step before a route fires. The public pages reviewed do not describe one.",
    ],
    pricing:
      "Paid plans include seats and annual AI-credit allowances. Pricing is presented through a demo-led sales process, with a separate scheduling product also listed.",
    pricingUrl: "https://www.chilipiper.com/pricing",
    crm: {
      hubspot: ND,
      salesforce: { status: "native", detail: "Reads and writes Salesforce data, including custom objects" },
      attio: ND,
    },
    data: "Chili Piper states SOC 2 Type 2, ISO 27001, GDPR and CCPA compliance. It says operations run on Google Cloud, but does not state the hosting region on the public security page. Detailed controls and reports are in its Security Portal.",
    alternatives: ["default", "leandata", "revenuehero"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.chilipiper.com/pricing",
      "https://www.chilipiper.com/integrations/salesforce",
      "https://www.chilipiper.com/security",
      "https://trust.chilipiper.com",
    ],
  },
  {
    slug: "leandata",
    verdict:
      "A Salesforce routing and matching platform for teams with complex territories, account ownership rules or multi-object workflows.",
    bestFor: [
      "Your Salesforce team needs lead-to-account matching and basic round-robin assignment.",
      "You route contacts, accounts or custom objects and can pay for higher-tier orchestration.",
    ],
    skipIf: [
      "You use a CRM other than Salesforce as your system of record. The reviewed routing features are Salesforce-specific.",
      "You need a public free tier or self-serve price. LeanData directs buyers to sales for plan details.",
    ],
    pricing:
      "Plans are packaged around orchestration and scheduling capabilities. Exact prices are not listed publicly, and the pricing page does not list a free plan.",
    pricingUrl: "https://www.leandata.com/platform/pricing/",
    crm: { hubspot: ND, salesforce: { status: "native" }, attio: ND },
    data: "LeanData's Trust Center lists SOC 2 Type 2, GDPR and CCPA. Its privacy policy names LeanData, Inc. Hosting region and DPA terms were not confirmed in the public materials reviewed.",
    alternatives: ["default", "chilipiper", "revenuehero"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.leandata.com/platform/pricing/",
      "https://trust.leandata.com",
      "https://www.leandata.com/privacy/",
    ],
  },
  {
    slug: "revenuehero",
    verdict:
      "Inbound lead routing for teams that want CRM matching, round robin and meeting booking with the assignment reason recorded.",
    bestFor: [
      "Your forms need to match leads against Salesforce accounts, contacts and owners before offering a meeting.",
      "Your team wants round robin, fallbacks and meeting activity written back to Salesforce.",
    ],
    skipIf: [
      "You need advanced territory and named-account rules on the entry plan. Those controls are listed under Advanced.",
      "A person must approve or override each assignment before it fires. That workflow was not confirmed in the public docs reviewed.",
    ],
    pricing:
      "Plans combine a platform fee with per-seat billing, and admins are free. The pricing page lists round robin, domain matching and CRM write-back, with more advanced matching on a higher tier.",
    pricingUrl: "https://www.revenuehero.io/pricing",
    crm: {
      hubspot: ND,
      salesforce: { status: "native", detail: "Reads and writes leads, contacts, accounts and activities" },
      attio: ND,
    },
    data: "RevenueHero's privacy policy identifies RevenueHero Inc. as a data controller. Hosting region, security certifications and DPA terms were not confirmed in the public pages reviewed.",
    alternatives: ["default", "chilipiper", "leandata"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.revenuehero.io/pricing",
      "https://www.revenuehero.io/integrations/salesforce",
      "https://www.revenuehero.io/privacy-policy",
    ],
  },
  {
    slug: "calcom",
    verdict:
      "A flexible scheduling product with a free individual plan and team routing features on paid tiers.",
    bestFor: [
      "An individual needs unlimited booking links and CRM sync without paying for a team plan.",
      "A sales team needs round robin and routing forms alongside shared availability.",
    ],
    skipIf: [
      "You need confirmed CRM object routing or account matching. Cal.com's pricing page lists scheduling and round robin but not those details.",
      "You need a route approval workflow before a booking is assigned. That feature was not confirmed in the pricing page reviewed.",
    ],
    pricing:
      "Free plan for one user includes unlimited links and Salesforce and HubSpot sync. Team scheduling, round robin and routing forms are on paid team plans.",
    pricingUrl: "https://cal.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "CRM sync is included in Free" },
      salesforce: { status: "native", detail: "CRM sync is included in Free" },
      attio: ND,
    },
    data: "Cal.com lists SOC 2 Type II, ISO 27001, HIPAA, GDPR and CCPA compliance. Its security page provides compliance documents and DPAs. Hosting-region options were not confirmed.",
    alternatives: ["calendly", "chilipiper", "revenuehero"],
    lastReviewed: "2026-11-11",
    sources: ["https://cal.com/pricing", "https://cal.com/security"],
  },
  {
    slug: "salesforce",
    verdict:
      "A customizable CRM for teams that can support the admin work behind its data model, automation and permissions.",
    bestFor: [
      "Your sales process needs custom objects, complex permissions or account-level data structures.",
      "Your team has Salesforce administration capacity and wants routing and automation close to the CRM.",
    ],
    skipIf: [
      "You need a lightweight CRM that a small team can administer without specialist help.",
      "Your budget depends on a permanently free CRM plan. Salesforce lists trials, not a free ongoing CRM plan.",
    ],
    pricing:
      "Sales suites are priced per user, with a free trial available on several editions. Security and advanced capacity vary by edition.",
    pricingUrl: "https://www.salesforce.com/sales/pricing/",
    crm: { hubspot: ND, salesforce: { status: "self" }, attio: ND },
    data: "Salesforce provides security and compliance documentation through its Trust site. Confirm the hosting region, DPA and certifications that apply to your selected cloud and contract.",
    alternatives: ["hubspot", "attio", "pipedrive"],
    lastReviewed: "2026-11-09",
    sources: [
      "https://www.salesforce.com/sales/pricing/",
      "https://trust.salesforce.com/",
    ],
  },
  {
    slug: "pipedrive",
    verdict:
      "A pipeline-first CRM for small sales teams that want a short setup path and can work within its standard deal model.",
    bestFor: [
      "Your reps need a clear deal pipeline, contact timeline and meeting workflow in one CRM.",
      "You want to test the product through a no-card trial before choosing a plan.",
    ],
    skipIf: [
      "Your process depends on deep customization of objects and relationships.",
      "You need a free ongoing plan. Pipedrive lists a 14-day trial rather than a free plan.",
    ],
    pricing:
      "Per-seat plans with a 14-day free trial and no credit card required. Plan features add email automation, sequencing and lead capture.",
    pricingUrl: "https://www.pipedrive.com/en/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Pipedrive publishes a Data Processing Addendum and subprocessor list through its Trust Center. Specific security certifications and hosting region were not confirmed in the public materials reviewed.",
    alternatives: ["hubspot", "close", "attio"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.pipedrive.com/en/pricing",
      "https://trustcenter.pipedrive.com/",
      "https://www.pipedrive.com/en/privacy/dpa",
      "https://www.pipedrive.com/en/subprocessors",
    ],
  },
  {
    slug: "close",
    verdict:
      "A sales CRM with calling, email and SMS built into the workspace for teams that run a high-touch inside-sales motion.",
    bestFor: [
      "Your reps want to call, message and manage leads without moving between separate sales tools.",
      "You need automated workflows and can choose a tier that includes them.",
    ],
    skipIf: [
      "You need workflows on the lowest paid plan. Close lists them on Growth and above.",
      "Your team needs a broad CRM ecosystem or custom-object model before adopting a sales-focused CRM.",
    ],
    pricing:
      "Per-seat plans include a free trial. Workflow automation is listed on Growth and higher plans, while lower plans focus on core CRM and communication tools.",
    pricingUrl: "https://close.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Close states SOC 2 Type II, GDPR and CCPA compliance. Its SOC 2 report is available on request through the Trust Center. Hosting region and DPA terms were not confirmed.",
    alternatives: ["pipedrive", "hubspot", "salesforce"],
    lastReviewed: "2026-11-11",
    sources: ["https://close.com/pricing", "https://close.com/security", "https://trust.close.com/controls"],
  },
  {
    slug: "apollo",
    verdict:
      "A prospecting database with sequencing and CRM features for teams that want contact search and outbound in one account.",
    bestFor: [
      "A small team needs a free starting tier for prospecting before moving to paid credit limits.",
      "Your reps want contact research and outbound sequencing in the same workflow.",
    ],
    skipIf: [
      "You need confirmed no-result billing rules before buying. Apollo's reviewed pricing page did not specify them.",
      "Your security review requires a documented data-source or GDPR legal-basis statement before a pilot.",
    ],
    pricing:
      "A free plan is available. Paid plans vary by seat and credit capacity, and higher tiers list additional CRM integrations and security options.",
    pricingUrl: "https://www.apollo.io/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Apollo identifies itself as a B2B data broker and says it obtains business contact data from public sources and vetted third-party providers. It lists ISO 27001 and SOC 2 certification, GDPR compliance and encryption at rest and in transit. Hosting region and retention terms were not confirmed.",
    alternatives: ["clay", "fullenrich", "peopledatalabs"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.apollo.io/pricing",
      "https://www.apollo.io/privacy-policy",
      "https://www.apollo.io/company/privacy-center",
    ],
  },
  {
    slug: "fullenrich",
    verdict:
      "A contact-data waterfall that charges credits for verified email and phone results, with an API for teams that build their own flow.",
    bestFor: [
      "Your enrichment workflow should try several providers behind one credit system.",
      "You want verified contact data delivered through an API, webhook or CRM workflow.",
    ],
    skipIf: [
      "You need a confirmed free credit allowance before signing up. The public plan table did not make that limit clear.",
      "You need a confirmed GDPR legal basis or full provider-level source list before processing data.",
    ],
    pricing:
      "Free signup is available. Paid plans use credits, with different credit amounts for work email, personal email and mobile numbers. The free credit allowance is not stated.",
    pricingUrl: "https://fullenrich.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "FullEnrich Corp is based in San Francisco. It states SOC 2 Type 2 certification and GDPR/CCPA compliance. Its DPA describes temporary storage with deletion after three months; hosting region was not confirmed.",
    alternatives: ["clay", "dropcontact", "apollo"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://fullenrich.com/pricing",
      "https://fullenrich.com/integrations",
      "https://fullenrich.com/trust",
      "https://fullenrich.com/privacy-policy",
      "https://fullenrich.com/data-processing-agreement",
    ],
  },
  {
    slug: "peopledatalabs",
    verdict:
      "A person and company data API for teams that want to build enrichment into their own product or pipeline.",
    bestFor: [
      "Your engineers need API or bulk access to person and company records.",
      "You can start with a small free record allowance and pay as data volume grows.",
    ],
    skipIf: [
      "You need usable contact details on the free plan. PDL obfuscates email, phone and address fields there.",
      "You need a turnkey CRM write-back workflow instead of API integration work.",
    ],
    pricing:
      "The free plan allows up to 100 records per month, with contact data obfuscated. Paid access uses volume-based pricing.",
    pricingUrl: "https://www.peopledatalabs.com/pricing/person",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "PDL states that data is encrypted at rest and in transit and backed up across regions. Exact hosting regions, certifications, DPA terms and GDPR legal basis were not confirmed.",
    alternatives: ["blitzapi", "crustdata", "apollo"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.peopledatalabs.com/pricing/person",
      "https://www.peopledatalabs.com/security",
    ],
  },
  {
    slug: "crustdata",
    verdict:
      "A real-time company and people data API for developers who want to search, enrich and monitor records by usage.",
    bestFor: [
      "Your team needs fresh company events or people data delivered through APIs.",
      "You want to test a use case with starter credits before committing to a larger plan.",
    ],
    skipIf: [
      "You need a ready-made CRM sync or write-back workflow. The reviewed docs focus on API access.",
      "You need to approve every search cost in advance. Search and enrichment use different credit amounts.",
    ],
    pricing:
      "New accounts receive $20 in free credits. Usage is credit-based, and searches that return no results are not charged.",
    pricingUrl: "https://crustdata.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Crustdata Technologies Inc. identifies itself as the operator. Its privacy policy lists GDPR legal bases including consent, contract and legitimate interests. Hosting region, certifications and DPA terms were not confirmed.",
    alternatives: ["peopledatalabs", "blitzapi", "apollo"],
    lastReviewed: "2026-11-11",
    sources: ["https://crustdata.com/pricing", "https://crustdata.com/api-documentation", "https://crustdata.com/privacy"],
  },
  {
    slug: "commonroom",
    verdict:
      "A signal platform for teams that want community, product and CRM activity tied to people and accounts.",
    bestFor: [
      "Your team needs to combine community or product activity with account and contact context.",
      "You want qualification signals and engagement written back to Salesforce records.",
    ],
    skipIf: [
      "You need documented person-level identification of anonymous website visitors. That capability was not confirmed.",
      "You need an inexpensive self-serve price. Common Room directs buyers to select a plan through sales.",
    ],
    pricing:
      "Essential, Advanced and Enterprise plans are described, with usage and features scaling by tier. The public page does not list prices.",
    pricingUrl: "https://www.commonroom.io/pricing",
    crm: { hubspot: ND, salesforce: { status: "native", detail: "Bidirectional sync on all plans" }, attio: ND },
    data: "Common Room states SOC 2 Type 2, GDPR and CCPA compliance and offers a programmatic path to remove personally identifiable information. Hosting region and DPA terms were not confirmed.",
    alternatives: ["unify", "rb2b", "warmly"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.commonroom.io/pricing",
      "https://www.commonroom.io/integrations",
      "https://www.commonroom.io/docs/signals/business-integrations/salesforce-crm/",
      "https://www.commonroom.io/security/",
    ],
  },
  {
    slug: "unify",
    verdict:
      "Signal-led prospecting for teams that want to find accounts, enrich contacts and run outbound from one workspace.",
    bestFor: [
      "Your team wants to use job changes or intent signals to decide which accounts to contact.",
      "You need a free starting tier and CRM workflows for Salesforce or HubSpot.",
    ],
    skipIf: [
      "You need confirmed person-level identification of anonymous website visitors or its geographic limits.",
      "You need a detailed data-source and privacy basis statement before sending enriched contacts into sequences.",
    ],
    pricing:
      "A free plan is available, with paid per-seat pricing and credits for additional capabilities. The reviewed pricing page lists up to three seats on its free tier.",
    pricingUrl: "https://www.unifygtm.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Unify's Trust Center describes SOC 2 Type II compliance, threat monitoring and regular penetration testing. Hosting region, DPA terms and the legal basis for its contact data were not confirmed.",
    alternatives: ["commonroom", "apollo", "rb2b"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.unifygtm.com/pricing",
      "https://www.unifygtm.com/integrations/salesforce",
      "https://www.unifygtm.com/integrations/hubspot",
      "https://trust.unifygtm.com",
    ],
  },
  {
    slug: "rb2b",
    verdict:
      "Website visitor identification for US-focused teams that want company-level signals globally and person-level results in the US.",
    bestFor: [
      "Your team wants to route identified US visitors to Slack or a CRM for follow-up.",
      "You can start with company-level identification and add person-level features on a paid plan.",
    ],
    skipIf: [
      "You need person-level visitor identification outside the US. RB2B states that this feature is US-only.",
      "Your privacy review cannot accept individual visitor identification under GDPR, CCPA or ePrivacy rules.",
    ],
    caution:
      "RB2B lists person-level site identification as US-only and company-level identification as global. Assess GDPR, CCPA and ePrivacy requirements before identifying or contacting site visitors.",
    pricing:
      "A free plan includes company-level identification and a monthly resolution allowance. Person-level identification is US-only and appears on paid plans.",
    pricingUrl: "https://www.rb2b.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "RB2B states SOC 2 Type 2 and CCPA compliance. Its public pricing page limits person-level identification to the US; hosting region and DPA terms were not confirmed.",
    alternatives: ["warmly", "commonroom", "unify"],
    lastReviewed: "2026-11-11",
    sources: ["https://www.rb2b.com", "https://www.rb2b.com/pricing", "https://www.rb2b.com/security"],
  },
  {
    slug: "warmly",
    verdict:
      "Visitor identification and inbound follow-up for teams that want to act on person- and company-level website activity.",
    bestFor: [
      "Your inbound team wants visitor identification, alerts and routing tied to a CRM workflow.",
      "You want to combine visitor signals with chat and automated follow-up.",
    ],
    skipIf: [
      "You need a low-cost trial before annual commitment. The listed visitor-identification plan is sold annually.",
      "You need confirmed regional suppression for person-level identification. The public pages reviewed did not state geographic limits.",
    ],
    caution:
      "Warmly describes person-level visitor identification but does not state geographic limits on the pages reviewed. Assess GDPR, CCPA and ePrivacy requirements and ask the vendor about regional suppression before enabling it.",
    pricing:
      "AI Web-Deanonymization is sold on an annual plan with monthly credits. The pricing page also lists CRM sync, alerts and lead routing.",
    pricingUrl: "https://www.warmly.ai/p/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Warmly states GDPR compliance. Its public pages reviewed did not confirm hosting region, certifications, DPA terms or geographic limits on person-level identification.",
    alternatives: ["rb2b", "commonroom", "unify"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.warmly.ai",
      "https://www.warmly.ai/p/pricing",
      "https://www.warmly.ai/p/privacy-policy",
    ],
  },
  {
    slug: "hightouch",
    verdict:
      "A warehouse-connected marketing platform whose current docs include audience activation and campaigns alongside data sync.",
    bestFor: [
      "Your team wants to use warehouse data for audiences, lifecycle campaigns or paid-media activation.",
      "Your marketers need approval flows and a review step before campaigns launch.",
    ],
    skipIf: [
      "Your use case needs more than 2 active syncs per month on the free Reverse ETL plan.",
      "You are evaluating only reverse ETL. Hightouch's current documentation presents a wider agentic marketing product.",
    ],
    pricing:
      "The free Reverse ETL plan allows 2 active syncs per month, unlimited destinations and seats. Self-serve allows 10 active syncs per month; both plans sync hourly. Business plans use a platform fee and usage-based pricing.",
    pricingUrl: "https://hightouch.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Hightouch lists ISO 27001, SOC 2 and SOC 3, HIPAA and GDPR compliance, and EU or multi-region deployment options. A custom security review can include a DPA and full SOC 2 report. Retention details were not confirmed.",
    alternatives: ["census", "make", "zapier"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://docs.hightouch.com/getting-started/welcome.md",
      "https://hightouch.com/pricing",
      "https://docs.hightouch.com/pricing/ss-pricing",
      "https://docs.hightouch.com/pricing/bt-pricing",
      "https://docs.hightouch.com/security/overview",
    ],
  },
  {
    slug: "octave",
    verdict:
      "A GTM context and workflow platform for teams that want to connect product knowledge, sales plays and CRM activity.",
    bestFor: [
      "Your team wants managed agents and Salesforce context connected to its product and buyer messaging.",
      "You want a short implementation engagement with an explicit two-week decision window.",
    ],
    skipIf: [
      "You need transparent self-serve pricing. Octave lists a flat annual platform subscription and metered credits without public rates.",
      "You need a free plan or a no-call onboarding path. Neither was confirmed on the pricing page.",
    ],
    pricing:
      "Pricing combines a flat annual platform subscription with metered usage credits. The vendor describes a two-week walk-away period but does not list rates.",
    pricingUrl: "https://www.octavehq.com/pricing",
    crm: { hubspot: ND, salesforce: { status: "native" }, attio: ND },
    data: "Octave Technologies, Inc. identifies itself as the service provider in its privacy policy. Hosting region, security certifications and DPA terms were not confirmed in the public pages reviewed.",
    alternatives: ["relevanceai", "lindy", "commonroom"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.octavehq.com/pricing",
      "https://www.octavehq.com/integrations",
      "https://www.octavehq.com/privacy-policy",
    ],
  },
  {
    slug: "make",
    verdict:
      "A visual workflow builder for teams that want to connect apps and control automation without writing every integration themselves.",
    bestFor: [
      "Your team needs visual workflows with triggers and actions across its CRM and other apps.",
      "You want to test an automation before paying for higher-volume usage.",
    ],
    skipIf: [
      "You need predictable costs without monitoring workflow actions. Each action can consume credits.",
      "Your security review needs SOC 2 below the plan that includes it. Check the current plan gate before rollout.",
    ],
    pricing:
      "The Free plan includes 1,000 credits per month. Most scenario actions use one credit; additional credits are available for purchase.",
    pricingUrl: "https://www.make.com/en/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Make states SOC 2 Type II and SOC 3 on its security page. Hosting region and DPA terms were not confirmed in the pages reviewed.",
    alternatives: ["zapier", "n8n", "pipedream"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.make.com/en/pricing",
      "https://www.make.com/en/integrations",
      "https://www.make.com/integrations/salesforce",
      "https://www.make.com/en/security",
    ],
  },
  {
    slug: "zapier",
    verdict:
      "A broad no-code automation platform for teams that want to connect common SaaS apps without maintaining custom integrations.",
    bestFor: [
      "Your team needs a fast workflow between CRM, email and operations apps.",
      "You can keep simple automations within the free monthly task allowance.",
    ],
    skipIf: [
      "Your workflows run many successful steps. Each successful action consumes tasks and can raise usage.",
      "You need fine-grained control over where execution data is stored. Confirm location and retention terms first.",
    ],
    pricing:
      "The free plan includes 100 tasks per month. Paid self-serve plans combine a feature tier with a monthly task allowance.",
    pricingUrl: "https://zapier.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Zapier's privacy page references GDPR, UK GDPR and CCPA. Hosting region and the DPA terms that apply to a specific plan were not confirmed in this review.",
    alternatives: ["make", "n8n", "workato"],
    lastReviewed: "2026-11-09",
    sources: [
      "https://zapier.com/pricing",
      "https://zapier.com/apps",
      "https://zapier.com/apps/salesforce/integrations",
      "https://zapier.com/legal/data-privacy",
    ],
  },
  {
    slug: "zoominfo",
    verdict:
      "A subscription B2B data and GTM platform for teams that can evaluate a sales-led package before committing.",
    bestFor: [
      "Your team wants contact and company data alongside buying-intent and engagement products.",
      "You are prepared to request a quote and confirm package limits with the vendor.",
    ],
    skipIf: [
      "You need a self-serve price comparison. ZoomInfo directs buyers to request pricing.",
      "You need public confirmation of CRM compatibility before evaluating the product. The pages reviewed do not identify a specific CRM integration.",
    ],
    pricing:
      "ZoomInfo sells subscription packages across data and GTM products. The pricing page requires a request for pricing, while the homepage offers a free trial without stating its limits.",
    pricingUrl: "https://www.zoominfo.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "ZoomInfo's security overview says its information security management system meets ISO 27001 and reports an AICPA SOC 2 attestation. Hosting region, DPA access and retention terms were not confirmed in the public pages reviewed.",
    alternatives: ["apollo", "cognism", "demandbase"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.zoominfo.com/",
      "https://www.zoominfo.com/pricing",
      "https://www.zoominfo.com/legal/security-overview",
      "https://www.zoominfo.com/legal/privacy-policy",
    ],
  },
  {
    slug: "outreach",
    verdict:
      "A sales engagement and revenue platform for teams that want sequencing alongside AI-assisted prospecting and deal workflows.",
    bestFor: [
      "Your sales team wants prospecting, sequences, meeting follow-up and deal workflows in one platform.",
      "You can evaluate seat costs and AI-credit consumption with the vendor before rollout.",
    ],
    skipIf: [
      "You need public plan rates or a self-serve free tier. Outreach asks buyers to request pricing.",
      "You need trust documentation without a sales contact. Outreach directs customers to request Trust Center access.",
    ],
    pricing:
      "Pricing combines per-seat access with consumption-based AI credits. Outreach publishes package features but requires a pricing request for rates; a free plan was not confirmed.",
    pricingUrl: "https://www.outreach.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Outreach lists SOC 2 Type II, ISO 27001, ISO 27701, ISO 42001, HIPAA and CSA STAR. It says EU citizen data is hosted in the EU and provides configurable retention controls. Trust Center access requires contacting an account executive.",
    alternatives: ["salesloft", "instantly", "smartlead"],
    lastReviewed: "2026-11-11",
    sources: [
      "https://www.outreach.ai/pricing",
      "https://www.outreach.ai/platform/trust",
      "https://www.outreach.ai/platform/privacy",
    ],
  },
  {
    slug: "instantly",
    verdict:
      "A cold-email platform that combines mailbox campaigns with lead data and CRM workflows for teams that will manage deliverability.",
    bestFor: [
      "You want campaign sending and lead research under one account, with limits that scale by plan.",
      "Your team can monitor sender reputation and keep outreach compliant with applicable email rules.",
    ],
    skipIf: [
      "You need a documented free tier. The reviewed pricing page lists paid tiers and does not state a free plan.",
      "You need confirmed security certifications or hosting locations before a pilot. The public trust page did not expose those details.",
    ],
    caution:
      "Instantly supports outbound email campaigns. Follow the FTC CAN-SPAM Act requirements for commercial email, including sender identification and opt-out handling.",
    pricing:
      "Plans are grouped around outreach, Instantly credits and VIP features. The pricing page lists monthly sending and contact allowances by plan; it does not state a free tier.",
    pricingUrl: "https://instantly.ai/pricing",
    crm: {
      hubspot: { status: "native", detail: "Documented in Instantly's integration marketplace" },
      salesforce: ND,
      attio: ND,
    },
    data: "Instantly identifies its operator as Foo Monk, LLC dba Instantly.ai. The public trust page did not expose certification or hosting-region details, and the reviewed pages did not confirm DPA terms.",
    alternatives: ["smartlead", "lemlist", "mailshake"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://instantly.ai/pricing",
      "https://instantly.ai/marketplace",
      "https://instantly.ai/privacy",
      "https://trust.instantly.ai/",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
    ],
  },
  {
    slug: "salesloft",
    verdict:
      "A revenue platform for sales teams that want buyer engagement, conversation intelligence and deal workflows on shared revenue data.",
    bestFor: [
      "Your team wants engagement and revenue workflows on a shared platform.",
      "You need documented US and EU hosting options and can request detailed assurance reports from its Trust Portal.",
    ],
    skipIf: [
      "You need public self-serve pricing. Salesloft directs buyers to book time with its sales team.",
      "You need to verify CRM integration behavior from the public pages reviewed. Those pages did not document a specific CRM connection.",
    ],
    pricing:
      "Salesloft directs prospective buyers to request a conversation and does not publish plan rates on the reviewed page. A free plan was not confirmed.",
    pricingUrl: "https://www.salesloft.com/see-it-live",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Salesloft says its platform runs in AWS and Google Cloud data centers in the US and EU. Its Trust Portal lists SOC 2 Type II, ISO 27001, ISO 27701, GDPR and CCPA materials; access to detailed reports may require a Trust Portal account.",
    alternatives: ["outreach", "instantly", "smartlead"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.salesloft.com/platform-overview",
      "https://www.salesloft.com/see-it-live",
      "https://www.salesloft.com/security-compliance",
      "https://trust.salesloft.com/",
      "https://www.salesloft.com/legal/privacy-policies",
    ],
  },
  {
    slug: "workato",
    verdict:
      "An enterprise automation platform for teams that need governed workflows across SaaS apps, data pipelines and APIs.",
    bestFor: [
      "Your operations team needs managed automation across business systems and environments.",
      "You want CRM workflows that can be built from Workato's documented HubSpot, Salesforce or Attio app pages.",
    ],
    skipIf: [
      "You need public plan rates before speaking with sales. Workato presents editions but asks buyers to schedule a demo.",
      "You need a confirmed free-trial duration or free-tier quota. The reviewed pages do not state either.",
    ],
    pricing:
      "Workato presents Standard, Business MCP and Enterprise MCP editions with different capabilities. The pricing page asks buyers to schedule a demo; a free-start link is available, but its duration and limits were not stated.",
    pricingUrl: "https://www.workato.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: { status: "native" },
    },
    data: "Workato documents TLS 1.2 or higher in transit and AES-256 encryption at rest, with hourly key rotation. Public pages reviewed did not confirm certifications, hosting regions or DPA terms.",
    alternatives: ["trayai", "zapier", "make"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.workato.com/pricing",
      "https://www.workato.com/platform/security",
      "https://www.workato.com/integrations/hubspot",
      "https://www.workato.com/integrations/salesforce",
      "https://www.workato.com/integrations/attio",
    ],
  },
  {
    slug: "claude",
    verdict:
      "An AI assistant with a free individual tier and paid plans for heavier daily use, plus a separate API for custom workflows.",
    bestFor: [
      "You want a general assistant for research, writing, analysis and work across connected apps.",
      "Your team can choose between individual plans and business terms based on its data requirements.",
    ],
    skipIf: [
      "You need a public assurance report or hosting-region commitment before using a consumer plan. The reviewed pages do not expose those details.",
      "You need predictable high-volume model access on an individual subscription. API usage is a separate offering.",
    ],
    pricing:
      "Claude offers a limited free individual plan, paid individual tiers, team and enterprise plans, and separate API usage. Team and enterprise rates are presented through the sales flow.",
    pricingUrl: "https://claude.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Anthropic's commercial terms incorporate its Data Processing Addendum for business services. Its individual privacy policy applies to Claude.ai consumer services; the Trust Center page did not expose certification or hosting details in this review.",
    alternatives: ["openai", "gemini", "perplexity"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://claude.com/pricing",
      "https://www.anthropic.com/legal/commercial-terms",
      "https://www.anthropic.com/legal/privacy",
      "https://trust.anthropic.com/",
    ],
  },
  {
    slug: "openai",
    verdict:
      "A general AI assistant and model API for teams that want a shared workspace or a metered path to build custom workflows.",
    bestFor: [
      "Your team wants ChatGPT for research and collaboration with business data controls.",
      "You need a separate API offering for software or data workflows.",
    ],
    skipIf: [
      "You need enterprise data-residency controls on an individual plan. OpenAI lists those controls with Enterprise.",
      "You need detailed audit reports without a business agreement. OpenAI's services agreement provides reports on written request.",
    ],
    pricing:
      "ChatGPT Business uses per-seat plans, while Enterprise pricing is arranged with sales. API usage has separate token- or credit-based pricing.",
    pricingUrl: "https://openai.com/business/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "OpenAI lists SOC 2 Type 2 compliance for Business and Enterprise and says business data is not used to train models by default. Enterprise includes data residency options; the Services Agreement incorporates a DPA and provides audit reports on written request.",
    alternatives: ["claude", "gemini", "perplexity"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://openai.com/business/pricing/",
      "https://openai.com/security-and-privacy/",
      "https://openai.com/policies/services-agreement/",
      "https://trust.openai.com/",
    ],
  },
  {
    slug: "clearbit",
    verdict:
      "The Clearbit site now identifies the product as part of HubSpot, so treat this listing as a pointer to its successor rather than a standalone tool review.",
    bestFor: [
      "You are looking for the Clearbit data and visitor-identification product that now sits within HubSpot.",
      "You are willing to confirm current availability, packaging and migration options with HubSpot.",
    ],
    skipIf: [
      "You need a separately sold Clearbit plan. The public Clearbit site does not list one.",
      "You need current legacy-service terms or security details. The reviewed public pages do not establish which terms apply to existing deployments.",
    ],
    caution:
      "Clearbit describes identifying anonymous website visitors. Assess GDPR, CCPA and ePrivacy requirements before enabling person-level identification; the reviewed pages do not state regional limits.",
    pricing:
      "Clearbit's public site says it has joined HubSpot and does not list separate Clearbit pricing. Confirm current Breeze packaging and migration terms with HubSpot.",
    pricingUrl: "https://clearbit.com/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Clearbit's site describes using public web data, proprietary data and language models. It does not publish a full source inventory or confirm hosting region, certifications, DPA terms or retention for the legacy service.",
    alternatives: ["hubspot", "zoominfo", "cognism"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://clearbit.com/",
      "https://www.hubspot.com/products/artificial-intelligence",
      "https://www.hubspot.com/pricing",
      "https://legal.hubspot.com/privacy-policy",
    ],
  },
  {
    slug: "linkedin",
    verdict:
      "A prospecting product built on LinkedIn's professional network for sellers who want buyer search and relationship context.",
    bestFor: [
      "Your sellers need to identify buyers by role, company and relationship context on LinkedIn.",
      "You can evaluate a free trial and request plan pricing from LinkedIn.",
    ],
    skipIf: [
      "You need public plan rates before starting an evaluation. LinkedIn routes buyers to a plan comparison and trial flow.",
      "You need confirmed CRM integration behavior from the public product pages reviewed.",
    ],
    pricing:
      "Sales Navigator offers a free trial and multiple plans, but the reviewed public page does not expose a rate for every buyer or region.",
    pricingUrl: "https://business.linkedin.com/sell/sales-navigator/compare-plans",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "LinkedIn's product page describes Sales Navigator as a tool built on its B2B network. Hosting regions, security certifications and DPA terms specific to Sales Navigator were not confirmed in the public product pages reviewed.",
    alternatives: ["apollo", "zoominfo", "crunchbase"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://business.linkedin.com/sell/sales-navigator",
      "https://business.linkedin.com/sell/sales-navigator/compare-plans",
      "https://www.linkedin.com/legal/privacy-policy",
      "https://www.linkedin.com/legal/user-agreement",
    ],
  },
  {
    slug: "bigquery",
    verdict:
      "A serverless analytics warehouse for teams that want to query data without provisioning warehouse instances.",
    bestFor: [
      "Your analysts need SQL analytics with separate compute and storage pricing.",
      "You need to select where data is stored and processed from documented BigQuery locations.",
    ],
    skipIf: [
      "You need a predictable bill without monitoring query and storage usage. BigQuery charges across both components.",
      "Your data must move between regions without additional design work. BigQuery location choices affect where data is stored and processed.",
    ],
    pricing:
      "Pricing separates query compute from storage, with on-demand and capacity-based compute options. Location and usage affect the bill; the public pricing page provides the current details.",
    pricingUrl: "https://cloud.google.com/bigquery/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "BigQuery documentation says data and compute can be located in supported regions or multi-regions selected for a dataset. Google Cloud publishes compliance resources; the reviewed pages did not confirm a product-specific certification set or DPA terms.",
    alternatives: ["snowflake", "databricks", "supabase"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://cloud.google.com/bigquery/pricing",
      "https://cloud.google.com/bigquery/docs/locations",
      "https://cloud.google.com/compliance",
    ],
  },
  {
    slug: "snowflake",
    verdict:
      "A managed cloud data platform with consumption-based pricing for teams that want governed analytics across cloud regions.",
    bestFor: [
      "Your data team wants to separate compute choices from managed storage and pay based on consumption.",
      "You can choose an edition and region after testing the free-start option.",
    ],
    skipIf: [
      "You need transparent total cost without monitoring usage. Snowflake's pricing model is consumption-based.",
      "You need public security-document details before creating a Trust Center account. The public Trust Center page did not expose its materials in this review.",
    ],
    pricing:
      "Snowflake describes consumption-based pricing across editions and regions. Its site offers a free-start path, but the reviewed pricing page does not state a universal trial allowance.",
    pricingUrl: "https://www.snowflake.com/en/pricing-options/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Snowflake's public pricing page includes region selection and edition features. Its Trust Center page did not expose certification, hosting or DPA details in this review, so confirm those directly with Snowflake.",
    alternatives: ["bigquery", "databricks", "supabase"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.snowflake.com/en/pricing-options/",
      "https://www.snowflake.com/",
      "https://trust.snowflake.com/",
    ],
  },
  {
    slug: "databricks",
    verdict:
      "A data and AI platform for teams that want analytics and machine-learning workloads across their preferred clouds.",
    bestFor: [
      "Your team needs a shared platform for data engineering, analytics and AI workloads.",
      "You want usage-based billing with an initial free-trial path.",
    ],
    skipIf: [
      "You need public fixed plan rates. Databricks asks buyers to request a pricing quote.",
      "You need exact trial-credit limits before signing up. The public page says credits may be offered but does not state a fixed amount.",
    ],
    pricing:
      "Databricks describes pay-as-you-go pricing and a free trial. Product use is billed by usage; the public pricing page does not provide a single fixed platform rate.",
    pricingUrl: "https://www.databricks.com/product/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Databricks has a public Security and Trust Center, but its overview page did not expose specific certifications, region choices or DPA terms in this review. Confirm the materials for your cloud and deployment.",
    alternatives: ["bigquery", "snowflake", "supabase"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.databricks.com/product/pricing",
      "https://www.databricks.com/trust",
    ],
  },
  {
    slug: "supabase",
    verdict:
      "A hosted Postgres platform with auth, storage and APIs for teams that want a managed backend for internal tools.",
    bestFor: [
      "You need a Postgres database with authentication and storage for a small app or prototype.",
      "You can keep a small project within the published free-tier limits before scaling.",
    ],
    skipIf: [
      "You need SOC 2 evidence on the free tier. Supabase says report access is available to Team and Enterprise customers.",
      "Your app exceeds the free plan's 50,000 monthly active-user allowance. Budget for a paid tier or additional usage.",
    ],
    pricing:
      "The free plan includes a monthly active-user allowance, database and storage limits. Paid tiers add project resources and support; usage-based charges may apply to compute add-ons.",
    pricingUrl: "https://supabase.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Supabase states SOC 2 Type 2 compliance and ISO 27001 certification. It supports GDPR deployments in EU regions and offers a Data Processing Agreement. The public pages reviewed did not confirm a single default hosting region.",
    alternatives: ["bigquery", "snowflake", "databricks"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://supabase.com/pricing",
      "https://supabase.com/security",
      "https://supabase.com/privacy",
    ],
  },
  {
    slug: "cognism",
    verdict:
      "A B2B prospecting and CRM-enrichment service for teams that buy contact data by subscription and credit usage.",
    bestFor: [
      "Your team needs prospecting data and verified mobile numbers for sales outreach.",
      "You want CRM enrichment as an add-on and can compare a vendor quote with your credit needs.",
    ],
    skipIf: [
      "You need a self-serve public price. Cognism asks buyers to request a personalised quote.",
      "You need to forecast contact reveal costs without checking the subscription's credit allowance.",
    ],
    pricing:
      "Cognism prices around prospecting or CRM-enrichment use and includes credits in subscriptions. Credits are used to reveal or enrich contacts; the public page asks buyers to request a quote.",
    pricingUrl: "https://www.cognism.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Cognism lists ISO 27001, ISO 27701, SOC 2 Type II, GDPR alignment and CCPA compliance. Hosting region and public DPA terms were not confirmed on the reviewed pricing and security pages.",
    alternatives: ["zoominfo", "lusha", "apollo"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.cognism.com/pricing",
      "https://www.cognism.com/security",
    ],
  },
  {
    slug: "demandbase",
    verdict:
      "An account-based marketing platform for teams that want intent, account selection and advertising managed in one GTM system.",
    bestFor: [
      "Your marketing and sales teams need account-level intent signals to focus campaign and sales activity.",
      "You need published security materials such as SOC 2 Type II and ISO 27001 reports.",
    ],
    skipIf: [
      "You need transparent self-serve pricing. Demandbase asks buyers to submit a form for a tailored plan.",
      "You are evaluating a small team and do not need an enterprise ABM platform.",
    ],
    pricing:
      "Demandbase describes flexible pricing and asks buyers to submit a form for a customized plan. Rates and a self-serve free option were not listed on the reviewed page.",
    pricingUrl: "https://www.demandbase.com/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Demandbase's Trust Site lists a SOC 2 Type II report and ISO/IEC 27001 materials. Access to reports requires Trust Site access; its public privacy notice explains personal-information handling but does not confirm hosting region.",
    alternatives: ["6sense", "bombora", "commonroom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.demandbase.com/pricing/",
      "https://www.demandbase.com/",
      "https://www.demandbase.com/privacy/",
      "https://www.demandbase.com/security-policy/",
      "https://trust.demandbase.com/",
    ],
  },
  {
    slug: "bombora",
    verdict:
      "A B2B intent-data provider whose Company Surge signals come from a publisher and media data co-op.",
    bestFor: [
      "Your team wants company-level research signals to prioritize accounts for sales or marketing.",
      "You need to understand the data collection model before activating intent in your GTM tools.",
    ],
    skipIf: [
      "You need public plan rates or a self-serve trial limit. The reviewed public pages do not list either.",
      "You need a public statement on person-level visitor identification. The reviewed pages focus on company-level Company Surge signals.",
    ],
    pricing:
      "The public product pages describe Company Surge intent data and direct buyers to speak with Bombora. Plan rates and a free option were not confirmed.",
    pricingUrl: "https://bombora.com/intent/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Bombora says its intent data comes from a publisher and B2B media co-op and describes consent-driven collection protocols. Its privacy policy names Bombora, Inc.; hosting region, certifications and DPA terms were not confirmed in the public pages reviewed.",
    alternatives: ["6sense", "demandbase", "commonroom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://bombora.com/intent/",
      "https://bombora.com/co-op/",
      "https://bombora.com/privacy-policy/",
      "https://bombora.com/",
    ],
  },
  {
    slug: "folk",
    verdict:
      "A relationship CRM for smaller teams that want contact enrichment and communication history without building a custom CRM.",
    bestFor: [
      "Your team needs a lightweight contact workspace with email, calendar and WhatsApp sync.",
      "You want to test premium features in a two-week trial before choosing a per-member plan.",
    ],
    skipIf: [
      "You need a permanent free plan. Folk says the trial ends unless you upgrade.",
      "You need documented HubSpot, Salesforce or Attio sync. The public integration page reviewed did not confirm those connections.",
    ],
    pricing:
      "Folk prices plans per workspace member and starts new workspaces with a two-week premium trial without requiring a card. It blocks the account after the trial if you do not upgrade.",
    pricingUrl: "https://www.folk.app/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Folk's privacy policy describes processing contact, email and calendar data. The public pages reviewed did not confirm security certifications, hosting region or DPA terms.",
    alternatives: ["attio", "pipedrive", "close"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.folk.app/pricing",
      "https://www.folk.app/products/integrations",
      "https://www.folk.app/privacy-policy",
    ],
  },
  {
    slug: "lusha",
    verdict:
      "A contact-data tool for sales teams that want verified emails and phones with credits for prospecting and enrichment.",
    bestFor: [
      "Your reps want to reveal contact data from Lusha's web app or browser extension.",
      "You want a free starting plan with a small monthly credit allowance.",
    ],
    skipIf: [
      "Your team needs many contact reveals on a free plan. Lusha limits its free tier to a small credit amount.",
      "You need to confirm the vendor's exact hosting region or data processing terms before a pilot.",
    ],
    pricing:
      "A free plan includes one seat and 40 credits per month. Paid plans allocate credits for contact and company data, with additional API and team features on higher tiers.",
    pricingUrl: "https://www.lusha.com/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Lusha's Trust Center lists SOC 2 Type II, ISO certifications, GDPR and CCPA. Its privacy notice describes professional contact information; hosting region and DPA terms were not confirmed in the public pages reviewed.",
    alternatives: ["zoominfo", "cognism", "leadiq"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.lusha.com/pricing/",
      "https://www.lusha.com/integrations/",
      "https://www.lusha.com/trust-center/",
      "https://www.lusha.com/legal/privacy-notice/",
    ],
  },
  {
    slug: "leadiq",
    verdict:
      "A prospecting platform for sales teams that want contact capture and data-quality workflows connected to their CRM.",
    bestFor: [
      "Your reps need contact research and prospect capture alongside Salesforce or HubSpot.",
      "You want to test a free plan with one user and a small credit allowance.",
    ],
    skipIf: [
      "You need broad CRM options documented before purchase. The reviewed integration page names HubSpot and Salesforce but not Attio.",
      "You need public confirmation of hosting region or security certifications.",
    ],
    pricing:
      "LeadIQ lists a free plan for one user with 50 credits and promotes a 30-day free trial. Paid plans vary by credit allowance and team features.",
    pricingUrl: "https://leadiq.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "LeadIQ's privacy policy references GDPR and links to a Data Processing Agreement. Hosting region and security certifications were not confirmed in the public pages reviewed.",
    alternatives: ["lusha", "cognism", "apollo"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://leadiq.com/pricing",
      "https://leadiq.com/integrations/overview",
      "https://leadiq.com/legal/privacy-policy",
    ],
  },
  {
    slug: "oceanio",
    verdict:
      "A lookalike account and contact-data platform for teams that want to build target lists from customer and market context.",
    bestFor: [
      "Your team wants company search and lookalike accounts with contact enrichment in one workflow.",
      "You want to test the product through its free trial before choosing a credit volume.",
    ],
    skipIf: [
      "You need a public fixed price without choosing an annual credit volume. Paid plans vary by credits and configuration.",
      "You need hosting-location or retention details that are not exposed in the public Trust Center.",
    ],
    pricing:
      "Ocean offers a free trial with trial credits, company search and contact enrichment. Paid plans include annual credits, and custom plans use a configurable credit volume.",
    pricingUrl: "https://www.ocean.io/pricing",
    crm: { hubspot: { status: "native" }, salesforce: ND, attio: ND },
    data: "Ocean's Trust Center lists SOC 2 Type I, SOC 2 Type II and SOC 3 materials, plus a Data Processing Agreement. Hosting region and retention details were not confirmed on the public pages reviewed.",
    alternatives: ["demandbase", "bombora", "6sense"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.ocean.io/pricing",
      "https://trust.ocean.io/",
      "https://www.ocean.io/privacy",
    ],
  },
  {
    slug: "findymail",
    verdict:
      "An email and phone finder for teams that want verified contact data and CRM enrichment in their prospecting workflow.",
    bestFor: [
      "Your reps need email verification and contact finding with direct CRM push options.",
      "You want documented SOC 2 Type 2 and GDPR statements before evaluating a data provider.",
    ],
    skipIf: [
      "You need a confirmed free-plan allowance before signing up. The reviewed pages do not make one clear.",
      "You need exact retention periods or hosting locations confirmed in public documents.",
    ],
    pricing:
      "Findymail presents paid plans and describes verified-data usage without relying on credit-based plans. A free allowance and exact plan limits were not confirmed in the public pricing page reviewed.",
    pricingUrl: "https://www.findymail.com/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Findymail states SOC 2 Type 2 and GDPR compliance on its pricing page. Its privacy policy describes GDPR rights and data retention, but the reviewed pages did not confirm a retention period, hosting region or DPA terms.",
    alternatives: ["prospeo", "hunter", "fullenrich"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.findymail.com/pricing/",
      "https://www.findymail.com/integrations/",
      "https://www.findymail.com/privacy-policy/",
    ],
  },
  {
    slug: "prospeo",
    verdict:
      "A B2B contact and company data service for teams that want search, enrichment and CRM write-back from one workflow.",
    bestFor: [
      "Your team needs contact search and verified email or phone data before records reach the CRM.",
      "You want to start with a free monthly credit allowance and add enrichment as usage grows.",
    ],
    skipIf: [
      "You need a large free credit pool. The free plan has 100 credits per month.",
      "You need independently confirmed hosting region or security certifications before a pilot.",
    ],
    pricing:
      "The free plan includes 100 credits per month. Paid plans add per-user credit allowances, with more credits and CRM enrichment on higher tiers.",
    pricingUrl: "https://prospeo.io/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Prospeo says it processes professional B2B data under lawful bases, supports data-subject rights and provides DPAs when required. Its public Trust Center did not confirm hosting region or security certifications.",
    alternatives: ["findymail", "hunter", "dropcontact"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://prospeo.io/pricing",
      "https://prospeo.io/integrations",
      "https://prospeo.io/trust-center-legal-GDPR",
    ],
  },
  {
    slug: "zerobounce",
    verdict:
      "An email validation and deliverability service for teams that need to clean lists before sending campaigns.",
    bestFor: [
      "Your team wants email validation alongside inbox tests and deliverability monitoring.",
      "You want a small free validation allowance before choosing a credit plan.",
    ],
    skipIf: [
      "You need the free allowance without a business or premium-domain signup. ZeroBounce ties its free credits to that signup condition.",
      "You need uploaded validation files retained longer than the stated 30-day period.",
    ],
    pricing:
      "A free account offers 100 monthly email-validation credits for business or premium-domain signups. Paid plans are credit-based, and unused credits do not expire.",
    pricingUrl: "https://www.zerobounce.net/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "ZeroBounce states SOC 2 Type 2, ISO 27001 and PCI-DSS compliance, plus GDPR and CCPA compliance. Customers can select a data region; uploaded files and results may be stored there for up to 30 days.",
    alternatives: ["neverbounce", "millionverifier", "mxtoolbox"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.zerobounce.net/pricing",
      "https://www.zerobounce.net/security",
      "https://www.zerobounce.net/privacy-policy",
    ],
  },
  {
    slug: "contactout",
    verdict:
      "A prospecting data tool for teams that want to find work emails and phone numbers from a browser extension or web app.",
    bestFor: [
      "Your reps need a small daily free allowance to look up contact details.",
      "You want email campaigns and contact search in the same sales workflow.",
    ],
    skipIf: [
      "Your team needs more than five free daily email or phone lookups. ContactOut limits the free plan.",
      "You need a confirmed hosting region or DPA before processing prospect data.",
    ],
    caution:
      "ContactOut includes email campaign features. Follow the FTC CAN-SPAM Act requirements for commercial email and applicable GDPR and CCPA obligations for personal data.",
    pricing:
      "The free plan includes five emails, five phone lookups and five exports per day. Paid plans add contact volume and team or API features.",
    pricingUrl: "https://contactout.com/pricing",
    crm: { hubspot: ND, salesforce: { status: "native" }, attio: ND },
    data: "ContactOut says it is SOC 2 certified and GDPR- and CCPA-compliant. Its public data page describes its contact-data product; hosting region and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["lusha", "leadiq", "apollo"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://contactout.com/pricing",
      "https://contactout.com/integrations-feature",
      "https://contactout.com/our-data",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
    ],
  },
  {
    slug: "millionverifier",
    verdict:
      "An email-list verification service for teams that want to clean addresses before sending campaigns.",
    bestFor: [
      "You want to start with 100 free verification credits and no credit card.",
      "You need a documented DPA for processing customer-submitted email lists.",
    ],
    skipIf: [
      "You need publicly documented security certifications or a confirmed hosting region.",
      "You need the free-credit offer without a business signup. MillionVerifier describes it as part of account creation.",
    ],
    pricing:
      "The public site offers 100 free credits when you create an account. Paid verification pricing is presented on the homepage rather than a separate pricing route.",
    pricingUrl: "https://www.millionverifier.com/#pricing",
    crm: { hubspot: { status: "native" }, salesforce: ND, attio: ND },
    data: "MillionVerifier's DPA names Southern Vector Limited and is governed by New Zealand law. The public privacy page describes processing customer-submitted personal data; security certifications and hosting region were not confirmed.",
    alternatives: ["zerobounce", "neverbounce", "mxtoolbox"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.millionverifier.com/",
      "https://www.millionverifier.com/why-millionverifier/ready-to-use-integrations/",
      "https://www.millionverifier.com/policies/privacy-policy/",
      "https://www.millionverifier.com/policies/data-processing-agreement/",
    ],
  },
  {
    slug: "dropcontact",
    verdict:
      "A GDPR-focused contact-enrichment service that charges when it returns usable data and supports direct CRM updates.",
    bestFor: [
      "Your team wants email enrichment and duplicate cleanup in HubSpot or Salesforce.",
      "You want a small free credit allowance and pay-on-success enrichment.",
    ],
    skipIf: [
      "You need a large free trial. Dropcontact lists 50 free credits.",
      "You need a public SOC 2 or ISO certification. The reviewed public documents did not list one.",
    ],
    pricing:
      "The free trial includes 50 credits. Plans use credit allowances and Dropcontact says it charges on successful results; higher tiers add enrichment and workflow features.",
    pricingUrl: "https://www.dropcontact.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Dropcontact describes its processing as GDPR-compliant. Its DPA lists subprocessors with servers in France, Ireland and Germany or the EU; security certifications were not confirmed on the reviewed pages.",
    alternatives: ["prospeo", "hunter", "fullenrich"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.dropcontact.com/pricing",
      "https://www.dropcontact.com/native-integrations",
      "https://www.dropcontact.com/personal-data-charter",
      "https://www.dropcontact.com/data-protection-agreement",
    ],
  },
  {
    slug: "trayai",
    verdict:
      "An enterprise integration platform for teams that want governed automation, data movement and AI workflows across business systems.",
    bestFor: [
      "Your team needs application, data and API workflows under shared governance.",
      "You need regional hosting options across the US, EU or APAC.",
    ],
    skipIf: [
      "You need transparent self-serve pricing before a vendor conversation. Tray asks buyers to request a quote.",
      "You need a no-cost ongoing plan. The public page offers a free trial but does not state a free tier.",
    ],
    pricing:
      "Tray offers plan-based pricing for integration, automation and AI workflows, with a free trial. The public pricing page asks buyers to request a quote and does not publish plan rates.",
    pricingUrl: "https://tray.ai/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Tray says it undergoes SOC 1 and SOC 2 Type 2 audits, annual penetration tests and supports US, EU and APAC data-residency regions. Its Trust page also lists HIPAA, GDPR and CCPA; confirm DPA terms with the vendor.",
    alternatives: ["workato", "make", "zapier"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://tray.ai/pricing/",
      "https://tray.ai/trust/",
      "https://tray.ai/legal/privacy-policy/",
    ],
  },
  {
    slug: "pipedream",
    verdict:
      "A developer workflow platform for teams that want to connect APIs with managed triggers and code steps.",
    bestFor: [
      "Your engineers need to build and test integrations before running them in production.",
      "You want a free starting tier and can monitor usage credits as workflows scale.",
    ],
    skipIf: [
      "You need production runs on the free tier. Pipedream separates free development from paid production use.",
      "You need public confirmation of hosting regions or security certifications.",
    ],
    pricing:
      "Pipedream offers a free plan for building and testing without a credit card. Production plans include usage credits and external-user allowances; Enterprise adds custom terms and support.",
    pricingUrl: "https://pipedream.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Pipedream's privacy statement identifies it as a Workday company and describes personal information collected when users interact with its services. Hosting region, security certifications and DPA terms were not confirmed in the reviewed public pages.",
    alternatives: ["n8n", "workato", "trayai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://pipedream.com/pricing",
      "https://pipedream.com/privacy",
    ],
  },
  {
    slug: "bardeen",
    verdict:
      "A browser automation tool for teams that want to build scrapers and move information between web apps.",
    bestFor: [
      "Your team needs browser-based workflows and web scraping with a small monthly credit allowance.",
      "You want SOC 2 Type 2 and GDPR statements before connecting work apps.",
    ],
    skipIf: [
      "You need a high-volume scraper without monitoring credit use. Bardeen charges credits for scraper and enrichment rows.",
      "Your use case cannot accept site-specific terms and privacy review before scraping.",
    ],
    caution:
      "Bardeen supports building web scrapers. Check each source site's terms and assess GDPR and CCPA obligations before collecting website or personal data.",
    pricing:
      "Bardeen provides 100 free credits, with unused credits expiring at the end of the billing period. Scraper actions and enrichment rows use credits; importing and CSV export are listed as free.",
    pricingUrl: "https://www.bardeen.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Bardeen states SOC 2 Type 2 and GDPR compliance and lists CASA Tier 2 and Tier 3. Its security page says app data is persisted in the local browser cache for the described product flow; hosting region and DPA terms were not confirmed.",
    alternatives: ["phantombuster", "apify", "pipedream"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.bardeen.ai/pricing",
      "https://www.bardeen.ai/security",
      "https://www.bardeen.ai/privacy-policy",
      "https://www.bardeen.ai/terms-of-service",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "hex",
    verdict:
      "A collaborative analytics workspace for teams that want SQL, Python and interactive data apps in one environment.",
    bestFor: [
      "Your team wants analysts to share notebooks and publish data apps from the same project.",
      "You need SOC 2 Type II documentation and can choose a single-tenant region on an eligible deployment.",
    ],
    skipIf: [
      "You need unlimited published apps on a free plan. Hex limits published apps on its free tier.",
      "You need to keep compute and security controls entirely self-managed. Confirm deployment options before purchase.",
    ],
    pricing:
      "Hex has a free plan for individuals and paid team plans with different publishing, compute and credit limits. Enterprise pricing is arranged with sales.",
    pricingUrl: "https://hex.tech/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Hex's Trust Center lists SOC 2 Type II, HIPAA, GDPR and CCPA materials and links to a DPA. Hex says a single-tenant deployment can be placed in a geographic region chosen by the customer.",
    alternatives: ["bigquery", "metabase", "equals"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://hex.tech/pricing/",
      "https://hex.tech/security/",
      "https://trust.hex.tech/",
      "https://learn.hex.tech/docs/legal/dpa",
    ],
  },
  {
    slug: "metabase",
    verdict:
      "A business intelligence tool for teams that want dashboards and self-service questions over their databases.",
    bestFor: [
      "Your analysts need dashboards, a query builder and SQL access in one reporting tool.",
      "You want to choose between managing your own deployment and using Metabase Cloud.",
    ],
    skipIf: [
      "You need a free hosted plan. The pricing page lists a 14-day Cloud trial, not an ongoing free Cloud tier.",
      "You need a published certification or exact regional-hosting location before purchase. Those details were not confirmed on the reviewed pages.",
    ],
    pricing:
      "Metabase offers Cloud and self-hosted deployments. Its pricing page lists a 14-day free Cloud trial; paid plans vary by deployment and product features.",
    pricingUrl: "https://www.metabase.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Metabase describes Cloud regional hosting and security controls including SSO, two-factor authentication and row-level security. Product-specific certifications, DPA terms and the available regions were not confirmed in the reviewed public pages.",
    alternatives: ["hex", "bigquery", "equals"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.metabase.com/pricing",
      "https://www.metabase.com/security",
      "https://www.metabase.com/privacy-policies",
    ],
  },
  {
    slug: "equals",
    verdict:
      "A connected spreadsheet and AI analytics tool for teams that want to explore business data without rebuilding every report.",
    bestFor: [
      "Your team wants spreadsheet-style analysis connected to warehouse and business data.",
      "You want scheduled data refresh and can evaluate usage-based AI spend with the vendor.",
    ],
    skipIf: [
      "You need a public free tier. Equals presents paid plans and a demo flow on its pricing page.",
      "You need to forecast total cost without checking connector fees, refresh frequency and AI usage.",
    ],
    pricing:
      "Equals presents paid plans with different refresh schedules and usage-based AI spend. Additional data connectors may be priced separately; the reviewed page does not state a free plan.",
    pricingUrl: "https://equals.com/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The public pricing page describes data connectors and scheduled refresh, but did not confirm security certifications, hosting regions, retention terms or a DPA. Review the current privacy policy before connecting sensitive data.",
    alternatives: ["hex", "metabase", "bigquery"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://equals.com/",
      "https://equals.com/pricing/",
      "https://equals.com/policies/privacy-policy.pdf",
    ],
  },
  {
    slug: "webflow",
    verdict:
      "A visual site builder and CMS for marketing teams that want to publish without routing every edit through engineering.",
    bestFor: [
      "Your marketing team wants to own site layout, CMS content and publishing in one workspace.",
      "You need a free starting plan and can choose a paid site plan as traffic or CMS needs grow.",
    ],
    skipIf: [
      "You need documented native HubSpot, Salesforce or Attio sync. Those connections were not confirmed on the reviewed pages.",
      "You need a single fixed hosting region. Webflow describes hosting across multiple regions and availability zones.",
    ],
    pricing:
      "Webflow offers a free Starter plan. Paid site and workspace plans are structured around site hosting, CMS and team needs.",
    pricingUrl: "https://webflow.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Webflow lists SOC 2 and ISO 27001, 27017, 27018 and 42001. Its DPA states SOC 2 Type II and says infrastructure runs on AWS in multiple regions and availability zones. Review the DPA for processing terms.",
    alternatives: ["framer", "tally", "fillout"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://webflow.com/pricing",
      "https://webflow.com/security",
      "https://webflow.com/legal/dpa",
    ],
  },
  {
    slug: "framer",
    verdict:
      "A design-led site builder for teams that value fast visual iteration and can work within its publishing and CMS plan limits.",
    bestFor: [
      "You want to design and publish a marketing site without maintaining a separate front-end stack.",
      "You want to start on a free plan, then pay for a custom domain and higher site limits.",
    ],
    skipIf: [
      "You need documented native CRM sync with HubSpot, Salesforce or Attio. It was not confirmed on the reviewed pages.",
      "Your security review requires a specific hosting region or immediately available audit reports. Framer directs customers to its Trust Center for some documents.",
    ],
    pricing:
      "Framer has a free plan with a Framer domain, 500 AI credits per month and 1 GB of bandwidth. Paid site plans add custom domains and higher publishing limits.",
    pricingUrl: "https://www.framer.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Framer reports a SOC 2 Type 2 audit and ISO 27001 certification. Its security page describes AWS hosting in the United States, with additional infrastructure in Europe and Asia-Pacific. The DPA is linked from its legal pages; confirm the applicable region and available reports with Framer.",
    alternatives: ["webflow", "tally", "fillout"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.framer.com/pricing",
      "https://www.framer.com/legal/security",
      "https://www.framer.com/legal/privacy-statement",
      "https://www.framer.com/legal/dpa",
    ],
  },
  {
    slug: "typeform",
    verdict:
      "A polished form and survey builder for guided lead capture, with response-based plan limits to watch as volume grows.",
    bestFor: [
      "You want to qualify leads or collect feedback through one-question-at-a-time forms.",
      "Your workflow benefits from documented HubSpot or Salesforce connections and can fit the response limits of a plan.",
    ],
    skipIf: [
      "You need a permanently free plan for high response volume. The reviewed pricing page promotes a 14-day trial that requires a credit card.",
      "You require EU-only hosting by default. Typeform identifies its main servers in Virginia and says to check plan details for data-center options.",
    ],
    pricing:
      "Plans are tiered by included responses and users. Typeform promotes a 14-day trial that requires a credit card; check the current plan limits before choosing.",
    pricingUrl: "https://www.typeform.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native", detail: "Typeform documents real-time data sync" },
      attio: ND,
    },
    data: "Typeform lists SOC 2 Type II, ISO 27001:2022 and ISO 27018:2019. Its security article says its main servers are in Virginia, while its pricing page advertises US or EU data-center options. Confirm which plan and processing scope apply; DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["tally", "fillout", "hubspot"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.typeform.com/pricing",
      "https://www.typeform.com/connect",
      "https://help.typeform.com/hc/en-us/articles/360029259552-Security-at-Typeform",
    ],
  },
  {
    slug: "tally",
    verdict:
      "A lightweight form builder for teams that want generous free submissions and can stay within Tally's fair-use guidelines.",
    bestFor: [
      "You need to publish forms with conditional logic without adding a per-response bill at ordinary volumes.",
      "You want a direct Attio integration alongside common form embeds and automation tools.",
    ],
    skipIf: [
      "You need to exceed Tally's fair-use guidelines on its free plan or require detailed controls such as automatic retention limits.",
      "Your security review needs a publicly confirmed hosting region or DPA. The reviewed policy does not settle those specifics.",
    ],
    pricing:
      "Tally offers unlimited forms and submissions for free within its fair-use guidelines. Paid plans add branding, collaboration and administration features; Business adds controls for submission retention.",
    pricingUrl: "https://tally.so/pricing",
    crm: {
      hubspot: ND,
      salesforce: ND,
      attio: { status: "native" },
    },
    data: "Tally identifies its legal entity as Tally BV in Belgium and describes the service as made and hosted in the EU. Its privacy policy references hosting providers but the reviewed pages did not confirm exact storage regions or DPA terms. Ask Tally for those details before sending sensitive data.",
    alternatives: ["typeform", "fillout", "hubspot"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://tally.so/pricing",
      "https://tally.so/help/integrations",
      "https://tally.so/help/attio-integration",
      "https://tally.so/help/privacy-policy",
    ],
  },
  {
    slug: "fillout",
    verdict:
      "A flexible form builder for teams that need CRM writes and can work within response-based plan limits.",
    bestFor: [
      "You want forms to create or update HubSpot, Salesforce or Attio records through documented integrations.",
      "You need unlimited seats and can start with the free plan's monthly response allowance.",
    ],
    skipIf: [
      "You need more than 1,000 monthly responses without moving to a higher plan.",
      "You require EU hosting by default. Fillout says EU servers are used only when requested.",
    ],
    pricing:
      "The free plan includes unlimited forms and seats with 1,000 responses per month. Paid plans raise response limits and add features; plan capacity is the main pricing constraint.",
    pricingUrl: "https://www.fillout.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: { status: "native" },
    },
    data: "Fillout says it is SOC 2 Type 2 compliant and hosted on AWS via Render in the United States and European Union, with EU servers available on request. Its privacy policy links a subprocessor list and describes transfers to the US or EU. Confirm the region and DPA terms with Fillout.",
    alternatives: ["tally", "typeform", "hubspot"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.fillout.com/pricing",
      "https://www.fillout.com/integrations",
      "https://www.fillout.com/help/security",
      "https://www.fillout.com/privacy",
      "https://www.fillout.com/help/subprocessors",
    ],
  },
  {
    slug: "koala",
    verdict:
      "A product and website-intent platform for teams that can turn account activity into timely sales follow-up.",
    bestFor: [
      "Your sales team wants account-level signals alongside its HubSpot or Salesforce workflow.",
      "You want to start with a free plan and can manage a monthly credit allowance.",
    ],
    skipIf: [
      "You need more than the free plan's included credits or seats without moving to a higher tier.",
      "You need a confirmed hosting region before tracking or enriching visitor data. The reviewed public pages did not specify one.",
    ],
    caution:
      "Koala processes website and visitor data. Review GDPR and CCPA requirements for notice, lawful basis and opt-out before enabling visitor identification.",
    pricing:
      "Koala offers a free plan and paid tiers with different monthly credit and seat allowances. The pricing page also lists advanced integrations on higher tiers.",
    pricingUrl: "https://getkoala.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Koala states SOC 2 Type II certification and GDPR and CCPA compliance. Its security and privacy pages did not confirm hosting region or a public DPA. Ask Koala about regional processing before sending visitor data.",
    alternatives: ["6sense", "trigify", "g2"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://getkoala.com/pricing",
      "https://getkoala.com/security",
      "https://getkoala.com/legal/privacy",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "lemlist",
    verdict:
      "A multichannel sales engagement tool for teams that will manage its email and LinkedIn steps against clear outreach rules.",
    bestFor: [
      "You want email sequences and LinkedIn steps coordinated in one campaign workflow.",
      "You need documented HubSpot, Salesforce or Attio connections and a central view of replies.",
    ],
    skipIf: [
      "You need to keep outbound email and social activity inside a single channel.",
      "Your team cannot review the platform terms and local marketing rules that apply to automated outreach.",
    ],
    caution:
      "LinkedIn automation may conflict with the LinkedIn User Agreement, section 8.2. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "Lemlist offers plan-based pricing for outbound features, with email, LinkedIn and other channels described as plan features or add-ons. Check the current pricing page for plan limits.",
    pricingUrl: "https://www.lemlist.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: { status: "native" },
    },
    data: "Lemlist's Trust Center provides a SOC 2 Type 2 report, and its legal pages publish a DPA. Hosting-region options were not confirmed in the reviewed public material.",
    alternatives: ["replyio", "mailshake", "woodpecker"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.lemlist.com/pricing",
      "https://www.lemlist.com/integrations",
      "https://trust.lemlist.com/",
      "https://www.lemlist.com/legal/dpa",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "replyio",
    verdict:
      "A sales engagement platform for teams coordinating email with LinkedIn, calls or SMS across channel-specific plans.",
    bestFor: [
      "You want to combine email sequences with other outreach channels in one workspace.",
      "You need an advertised trial before deciding which channel features to adopt.",
    ],
    skipIf: [
      "You need predictable spend without checking channel, mailbox and contact limits first.",
      "You require a public CRM integration or security attestation that was not confirmed in the reviewed pages.",
    ],
    caution:
      "Reply offers LinkedIn automation and commercial email. Check LinkedIn User Agreement section 8.2 and applicable CAN-SPAM, GDPR and PECR rules before using those features.",
    pricing:
      "Reply advertises a 14-day trial and separates pricing by outreach channels and usage. Review current mailbox, contact and channel limits before purchase.",
    pricingUrl: "https://reply.io/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Reply's privacy policy describes GDPR-related processing and lists provider categories. Its public Trust Center did not expose certification or hosting-region details in this review. Ask for the security package and DPA.",
    alternatives: ["lemlist", "mailshake", "woodpecker"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://reply.io/pricing/",
      "https://reply.io/integrations/",
      "https://reply.io/privacy-policy/",
      "https://trust.reply.io/",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "mailshake",
    verdict:
      "A sales engagement tool for email-first teams that want campaign follow-up and a dialer under one account.",
    bestFor: [
      "Your team needs email sequences with optional calling and lead-finder credits.",
      "You already use HubSpot or Salesforce and want a documented Mailshake integration.",
    ],
    skipIf: [
      "You need a published free plan rather than paid tiers with included credits and channel features.",
      "Your team cannot review deliverability, consent and opt-out requirements before sending commercial email.",
    ],
    caution:
      "Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email, consent and personal data. Mailshake does not replace your compliance review.",
    pricing:
      "Mailshake uses paid tiers with different lead-finder credits and email or calling features. It also lists free lead-finder credits; check the current plan limits before purchase.",
    pricingUrl: "https://mailshake.com/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Mailshake's public security page was last revised in 2021. The reviewed security and privacy pages did not confirm current certifications, hosting region or DPA terms. Request current documentation before connecting prospect data.",
    alternatives: ["replyio", "lemlist", "woodpecker"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://mailshake.com/pricing/",
      "https://mailshake.com/integrations/",
      "https://mailshake.com/security/",
      "https://mailshake.com/privacy/",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "woodpecker",
    verdict:
      "A cold-email platform with optional LinkedIn steps for teams that want campaign limits and warm-up features in one place.",
    bestFor: [
      "You want to test a 14-day trial without a credit card before configuring outbound campaigns.",
      "You need a documented HubSpot connection and can use Woodpecker's channel-based plan structure.",
    ],
    skipIf: [
      "You need confirmed CRM support beyond HubSpot before onboarding.",
      "You need hosting, DPA or security certification details confirmed before connecting prospect data.",
    ],
    caution:
      "Woodpecker offers LinkedIn automation and commercial email. Check LinkedIn User Agreement section 8.2 and applicable CAN-SPAM, GDPR and PECR rules before using these features.",
    pricing:
      "Woodpecker offers a 14-day trial with no credit card required. Paid plans vary by email volume and whether LinkedIn outreach is included.",
    pricingUrl: "https://woodpecker.co/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: ND,
      attio: ND,
    },
    data: "The reviewed pricing, integration and terms pages did not confirm security certifications, hosting region or DPA details. Woodpecker's privacy and security pages were blocked during this review; request its current security documentation directly.",
    alternatives: ["lemlist", "mailshake", "replyio"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://woodpecker.co/pricing/",
      "https://woodpecker.co/integrations/",
      "https://woodpecker.co/integrations/hubspot/",
      "https://woodpecker.co/terms-of-service/",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "mailforge",
    verdict:
      "A provisioning service for teams that need many outbound email domains and inboxes set up without configuring each one by hand.",
    bestFor: [
      "You need email infrastructure provisioned in bulk for separate outreach programs.",
      "You want prewarmed inboxes and an API as part of your sending setup.",
    ],
    skipIf: [
      "You need a documented native HubSpot, Salesforce or Attio connection. None was confirmed on the reviewed pages.",
      "Your security review requires a specific SOC 2 report type, hosting region or DPA terms before purchase.",
    ],
    caution:
      "Mailforge is marketed for cold-email infrastructure. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "Mailforge charges by mailbox and offers paid provisioning plans. It advertises a free trial; confirm the current mailbox limits and included services on the pricing page.",
    pricingUrl: "https://www.mailforge.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Mailforge advertises SOC 2 compliance but does not state the report type on its public pages. Hosting-region and DPA terms were not confirmed. Ask for its current security package before provisioning accounts.",
    alternatives: ["maildoso", "warmupinbox", "mailreach"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.mailforge.ai/",
      "https://www.mailforge.ai/pricing",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "warmupinbox",
    verdict:
      "An inbox warm-up service for teams that want to connect existing mailboxes over SMTP and monitor sending readiness.",
    bestFor: [
      "You need to connect mailboxes from different providers through a common SMTP workflow.",
      "You want to trial the service for seven days without entering a credit card.",
    ],
    skipIf: [
      "You need a contact database, CRM workflow or sales engagement platform rather than mailbox warm-up.",
      "You require a public security certification or hosting-region statement before connecting mailboxes.",
    ],
    pricing:
      "Warmup Inbox offers a seven-day free trial with no credit card required. Paid plans vary by the number of mailboxes and warm-up capacity.",
    pricingUrl: "https://www.warmupinbox.com/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Warmup Inbox publishes a privacy policy and DPA. The reviewed public pages did not confirm security certifications or hosting regions. Review the DPA and ask where mailbox credentials and message metadata are processed.",
    alternatives: ["mailreach", "mailforge", "maildoso"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.warmupinbox.com/pricing/",
      "https://www.warmupinbox.com/integrations/",
      "https://www.warmupinbox.com/legal/privacy/",
      "https://www.warmupinbox.com/legal/data-processing/",
    ],
  },
  {
    slug: "expandi",
    verdict:
      "A cloud-based LinkedIn automation tool for teams that want outreach sequences connected to their sales workflow.",
    bestFor: [
      "You want to coordinate LinkedIn outreach steps and pass activity into a CRM.",
      "You want a seven-day trial before choosing an account plan.",
    ],
    skipIf: [
      "Your sales motion does not depend on LinkedIn outreach.",
      "Your team cannot accept the platform-terms and account-risk review required for LinkedIn automation.",
    ],
    caution:
      "Expandi automates LinkedIn activity. Review LinkedIn User Agreement section 8.2 before use; automation may conflict with its restrictions.",
    pricing:
      "Expandi offers a seven-day free trial. Paid plans are organized by account and team needs; check the current page for seat and feature limits.",
    pricingUrl: "https://expandi.io/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: ND,
      attio: ND,
    },
    data: "The reviewed pricing and integration pages did not confirm security certifications, hosting region or DPA terms. Request current security and data-processing documentation from Expandi.",
    alternatives: ["dripify", "lagrowthmachine", "waalaxy"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://expandi.io/pricing/",
      "https://expandi.io/integrations/",
      "https://www.linkedin.com/legal/user-agreement",
    ],
  },
  {
    slug: "lagrowthmachine",
    verdict:
      "A multichannel outreach platform for teams that want to coordinate LinkedIn, email and other steps by contact identity.",
    bestFor: [
      "You want two-way HubSpot sync alongside multichannel sequences.",
      "You prefer pricing organized by identity and want to test the workflow first.",
    ],
    skipIf: [
      "You need a native Salesforce integration. The reviewed vendor page links Salesforce through Zapier.",
      "Your team cannot review the platform terms and local laws that apply to automated social and email outreach.",
    ],
    caution:
      "La Growth Machine automates LinkedIn activity and commercial email. Check LinkedIn User Agreement section 8.2 and applicable CAN-SPAM, GDPR and PECR rules before using these features.",
    pricing:
      "La Growth Machine offers a 14-day free trial and charges by identity. Plans cover different outreach and enrichment features; check the current limits before purchase.",
    pricingUrl: "https://lagrowthmachine.com/pricing/",
    crm: {
      hubspot: { status: "native", detail: "Documented two-way sync" },
      salesforce: {
        status: "not-documented",
        detail: "The reviewed vendor page links a Salesforce connection through Zapier",
      },
      attio: ND,
    },
    data: "La Growth Machine's privacy policy discusses GDPR processing, and the vendor publishes a DPA. The reviewed pages did not confirm security certifications or hosting regions.",
    alternatives: ["lemlist", "replyio", "expandi"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://lagrowthmachine.com/pricing/",
      "https://lagrowthmachine.com/integrations/",
      "https://lagrowthmachine.com/privacy-policy/",
      "https://cdn.prod.website-files.com/6866d7c6ccdb9f9f82800626/6aabe8580b2719f677362b29_DPA%20La%20Growth%20Machine.pdf",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "mixmax",
    verdict:
      "A Gmail-native sales engagement tool for teams that want sequences, scheduling and CRM activity from their inbox.",
    bestFor: [
      "Your reps work in Google Workspace and want to run follow-up sequences without switching inboxes.",
      "You need documented HubSpot or Salesforce connections and can manage recipient-based limits.",
    ],
    skipIf: [
      "You need unlimited recipients on a free plan. Mixmax's pricing page limits the free tier.",
      "Your team does not use Gmail as its main sales workspace.",
    ],
    caution:
      "Mixmax supports commercial email sequences. Follow applicable CAN-SPAM, GDPR and PECR rules for outreach, personal data and opt-outs.",
    pricing:
      "Mixmax offers a limited free tier and a 14-day trial of paid features. Paid plans vary by monthly recipient volume and features.",
    pricingUrl: "https://www.mixmax.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Mixmax reports SOC 2 Type II, GDPR compliance and ISO 27001, 27017 and 27018 through its AWS and MongoDB infrastructure partners. It describes TLS encryption in transit and AES-256 at rest. Hosting region and DPA terms were not confirmed.",
    alternatives: ["klenty", "replyio", "mailshake"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.mixmax.com/pricing",
      "https://www.mixmax.com/integrations",
      "https://www.mixmax.com/security",
      "https://www.mixmax.com/legal/privacy-policy/",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "klenty",
    verdict:
      "A sales engagement platform for teams that want email sequences and calling features tied to CRM activity.",
    bestFor: [
      "You need a sales workflow that brings email engagement and calls into the same rep process.",
      "Your team uses HubSpot or Salesforce and wants CRM-linked sales activity.",
    ],
    skipIf: [
      "You need clearly published self-serve pricing before booking a vendor conversation.",
      "You need documented native Attio support. It was not confirmed on the reviewed pages.",
    ],
    caution:
      "Klenty supports outbound sales email. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "Klenty lists sales-engagement plans and a free-trial and demo route. Public plan limits and pricing were not confirmed on the reviewed page; ask Klenty for a current quote.",
    pricingUrl: "https://www.klenty.com/sales-engagement-platform/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Klenty's privacy policy describes processing of client data, but the reviewed pages did not confirm security certifications, hosting region or DPA terms. Request current security and data-processing documentation.",
    alternatives: ["outreach", "salesloft", "replyio"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.klenty.com/sales-engagement-platform/pricing/",
      "https://www.klenty.com/crm-acceleration/",
      "https://www.klenty.com/privacy-policy/",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "fireflies",
    verdict:
      "A meeting assistant for teams that want searchable transcripts and CRM updates from recorded conversations.",
    bestFor: [
      "You want meeting notes and transcripts synced to HubSpot or Salesforce.",
      "You need a free starting plan and can work within its AI-summary and storage limits.",
    ],
    skipIf: [
      "You cannot obtain participant consent or meet the recording requirements in your market.",
      "You need a confirmed hosting region or a specific DPA term before recording customer conversations.",
    ],
    caution:
      "Tell meeting participants when recording or transcription is active and follow applicable call-recording laws, including GDPR requirements for personal data.",
    pricing:
      "Fireflies has a free plan with limited AI summaries and storage. Paid plans are per seat and increase transcription, summary and storage limits.",
    pricingUrl: "https://fireflies.ai/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Fireflies states SOC 2 Type II certification and GDPR compliance, and lists HIPAA-ready features on Enterprise. Its public security and privacy pages did not confirm hosting regions or DPA terms.",
    alternatives: ["fathom", "avoma", "granola"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://fireflies.ai/pricing",
      "https://fireflies.ai/integrations",
      "https://fireflies.ai/security",
      "https://fireflies.ai/privacy-policy",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    ],
  },
  {
    slug: "artisan",
    verdict:
      "A sales AI platform for teams that want prospecting and outbound campaigns managed alongside CRM sync.",
    bestFor: [
      "You want an AI SDR workflow with Salesforce or HubSpot updates included in the platform.",
      "You can evaluate a sales-led plan and decide separately whether to add the per-seat dialer.",
    ],
    skipIf: [
      "You need self-serve pricing before booking a sales conversation.",
      "You need a documented native Attio integration or confirmed hosting region before onboarding.",
    ],
    caution:
      "Artisan supports outbound campaigns. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "Artisan scopes pricing to the plan and directs buyers to sales. Its pricing page says the AI dialer is a per-seat add-on and lists core platform capabilities across plans.",
    pricingUrl: "https://www.artisan.co/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Artisan states SOC 2 Type II and GDPR compliance and links a DPA and Trust Center. Hosting-region options were not confirmed in the reviewed public pages.",
    alternatives: ["11x", "aisdr", "regieai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.artisan.co/",
      "https://www.artisan.co/pricing",
      "https://www.artisan.co/privacy-policy",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "amplemarket",
    verdict:
      "A prospecting and sales engagement platform for teams that want contact data, signals and multichannel outreach together.",
    bestFor: [
      "You need Salesforce or HubSpot sync for contacts, activities and pipeline data.",
      "You want to compare plan-based contact allowances with engagement and intent features.",
    ],
    skipIf: [
      "You need a public fixed price without a sales conversation.",
      "You need Attio support or a specific hosting region confirmed before sharing prospect data.",
    ],
    caution:
      "Amplemarket supports commercial outreach. Follow applicable CAN-SPAM, GDPR and PECR rules for email and personal data.",
    pricing:
      "Amplemarket lists plan tiers with different contact allowances and sales features. It offers a trial and requires buyers to select a plan or contact sales for details.",
    pricingUrl: "https://www.amplemarket.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Real-time activity and contact sync" },
      salesforce: { status: "native", detail: "Two-way sync for contacts, leads, activities and pipeline data" },
      attio: ND,
    },
    data: "Amplemarket states SOC 2 Type II certification and GDPR and CCPA compliance. Its security and privacy pages did not confirm hosting-region options or DPA terms; request the current security package.",
    alternatives: ["apollo", "6sense", "demandbase"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.amplemarket.com/pricing",
      "https://www.amplemarket.com/integrations",
      "https://www.amplemarket.com/legal/security",
      "https://www.amplemarket.com/legal/privacy",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "cargo",
    verdict:
      "A GTM workflow platform for operators who want data providers, CRM updates and AI agents assembled into owned processes.",
    bestFor: [
      "You want to connect GTM data sources and run repeatable workflows without maintaining custom scripts.",
      "Your team uses Attio and wants the vendor-documented ability to search, create and update CRM records.",
    ],
    skipIf: [
      "You need predictable spend without modeling the monthly credit use of tools, agents and workflow steps.",
      "You need a confirmed data-residency region before connecting customer systems.",
    ],
    pricing:
      "Cargo uses monthly credits across tools, AI agents, workflow steps, storage and hosting. The pricing page describes credit-based plans; check current allowances before building production workflows.",
    pricingUrl: "https://www.getcargo.ai/pricing",
    crm: {
      hubspot: ND,
      salesforce: ND,
      attio: { status: "native" },
    },
    data: "Cargo reports a SOC 2 Type II report and links a DPA from its site. The reviewed security page did not confirm hosting regions; request region options and current processing terms.",
    alternatives: ["trayai", "pipedream", "workato"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.getcargo.ai/pricing",
      "https://www.getcargo.ai/security",
      "https://www.getcargo.ai/integrations",
    ],
  },
  {
    slug: "relevanceai",
    verdict:
      "An AI agent platform for teams that want to build and coordinate assistants around existing business tools.",
    bestFor: [
      "You want to create agent workflows with a credit-based plan and no per-seat charge.",
      "Your team needs Salesforce documented as a connection for its agent workflows.",
    ],
    skipIf: [
      "You need usage costs that do not depend on credits or agent activity.",
      "You need a specific hosting region or a confirmed native HubSpot or Attio connection before purchase.",
    ],
    pricing:
      "Relevance AI uses a credit-based model and lists free usage alongside paid tiers. Plans include unlimited agents, tools, users and projects, with usage governed by credits.",
    pricingUrl: "https://relevanceai.com/pricing",
    crm: {
      hubspot: ND,
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Relevance AI's site states SOC 2 Type II and GDPR compliance and refers to data residency. The exact regions and DPA terms were not confirmed in the reviewed pages; ask the vendor for the applicable options.",
    alternatives: ["lindy", "cargo", "trayai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://relevanceai.com/",
      "https://relevanceai.com/pricing",
      "https://relevanceai.com/integrations",
    ],
  },
  {
    slug: "lindy",
    verdict:
      "A no-code AI assistant platform for teams that want to automate inbox, meeting and GTM tasks across connected apps.",
    bestFor: [
      "You want to test automations with free credits before committing to ongoing agent usage.",
      "Your workflows need documented HubSpot or Salesforce connections.",
    ],
    skipIf: [
      "You need a flat predictable cost for workflows that can consume varying amounts of credits.",
      "You need a specific hosting region or public DPA terms confirmed before connecting sensitive work data.",
    ],
    pricing:
      "Lindy offers free credits to try the product without a credit card. Paid plans are based on monthly credits and usage; verify current limits for the workflows you plan to run.",
    pricingUrl: "https://www.lindy.ai/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Lindy states SOC 2 Type II certification and GDPR compliance. Its security page offers supporting documentation for vendor reviews, but hosting regions and DPA terms were not confirmed in the pages reviewed.",
    alternatives: ["relevanceai", "cargo", "bardeen"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.lindy.ai/pricing",
      "https://www.lindy.ai/integrations",
      "https://www.lindy.ai/security",
    ],
  },
  {
    slug: "firecrawl",
    verdict:
      "A web-data API for developers who need to search, crawl or extract pages for downstream applications and agents.",
    bestFor: [
      "You need a metered API that turns web pages into data for an application or agent.",
      "You want to start with a free monthly allowance before scaling crawl volume.",
    ],
    skipIf: [
      "Your workflow cannot operate within request limits or a usage-based credit budget.",
      "You need a specific hosting region confirmed before sending data through the service.",
    ],
    caution:
      "Check each source site's terms and applicable GDPR and CCPA obligations before scraping personal data or republishing site content.",
    pricing:
      "Firecrawl offers a free plan with monthly search and page allowances. Paid plans increase credits and concurrency; usage is measured by searches and pages.",
    pricingUrl: "https://www.firecrawl.dev/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Firecrawl states SOC 2 Type II, zero data retention and DPA availability on its security page. The reviewed pages did not confirm hosting-region options.",
    alternatives: ["apify", "browseai", "phantombuster"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.firecrawl.dev/pricing",
      "https://www.firecrawl.dev/security",
      "https://www.firecrawl.dev/integrations",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "texau",
    verdict:
      "A credit-based prospecting and enrichment platform whose current site emphasizes search, verification and CRM push workflows.",
    bestFor: [
      "You want to pay for successful lookups and use credits to enrich and score prospects.",
      "You need HubSpot in the workflow and can wait for Salesforce, which the integration page marks as coming soon.",
    ],
    skipIf: [
      "You rely on the older LinkedIn and web-scraping positioning. The current site describes a search and enrichment product.",
      "You need a published security certification or a fixed hosting region before sending personal data.",
    ],
    pricing:
      "TexAu offers free credits and charges by successful lookup, with no charge for failed lookups. The pricing page lists monthly and annual options.",
    pricingUrl: "https://texau.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "not-documented", detail: "The integration page says Salesforce is coming soon" },
      attio: ND,
    },
    data: "TexAu's privacy policy describes GDPR processing and international transfer safeguards. Security certifications and hosting-region options were not confirmed in the reviewed public pages.",
    alternatives: ["phantombuster", "apify", "browseai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://texau.com/",
      "https://texau.com/pricing",
      "https://texau.com/integrations",
      "https://texau.com/privacy-policy",
    ],
  },
  {
    slug: "browseai",
    verdict:
      "A no-code web monitor for teams that need structured data from selected pages without building a custom scraper.",
    bestFor: [
      "You want to extract or monitor website data and send it into other apps through listed integrations.",
      "You want to test a free plan with a monthly page or row allowance before paying for more usage.",
    ],
    skipIf: [
      "You need high-volume monitoring without tracking credits and refresh frequency.",
      "You need a published security certification, DPA or hosting region confirmed before collecting data.",
    ],
    caution:
      "Check each source site's terms and applicable GDPR and CCPA obligations before scraping personal data or republishing site content.",
    pricing:
      "Browse AI offers a free plan with 50 monthly credits, described as up to 50 pages or 500 data rows. Paid plans scale with data extraction and monitoring usage.",
    pricingUrl: "https://www.browse.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The reviewed pricing and integration pages did not confirm security certifications, hosting region or DPA terms. Ask Browse AI for its current security documentation before collecting sensitive data.",
    alternatives: ["apify", "firecrawl", "phantombuster"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.browse.ai/pricing",
      "https://www.browse.ai/integrations",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "builtwith",
    verdict:
      "A technographic lookup and lead-data source for teams that want to identify companies by the software on their websites.",
    bestFor: [
      "You want to build a prospect list from technology adoption signals.",
      "You need a quick free technology lookup before considering paid lead-data plans.",
    ],
    skipIf: [
      "You need a public, confirmed price for a particular lead-list or data export volume.",
      "You need documented native CRM sync with HubSpot, Salesforce or Attio.",
    ],
    pricing:
      "BuiltWith provides free technology lookups and lists paid plans and lead-data products. The reviewed pricing page did not confirm the limits or price for a specific data package.",
    pricingUrl: "https://builtwith.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "BuiltWith's privacy policy describes GDPR processing, retention and international transfers. The reviewed security page did not confirm a certification or hosting region; ask BuiltWith for current data-handling details.",
    alternatives: ["zoominfo", "crunchbase", "g2"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://builtwith.com/",
      "https://builtwith.com/pricing",
      "https://builtwith.com/security",
      "https://builtwith.com/privacy",
    ],
  },
  {
    slug: "claudecode",
    verdict:
      "A terminal-based coding agent for developers who want Claude to inspect a codebase and carry out tasks from a command line.",
    bestFor: [
      "You want an agent that can work across files and tools from your development environment.",
      "You already use Claude and can check the plan's usage limits for coding sessions.",
    ],
    skipIf: [
      "You need a coding tool with no usage limits or external model processing.",
      "You need a specific hosting region or enterprise data term confirmed before submitting code.",
    ],
    pricing:
      "Claude offers free and paid plans with different usage limits. Review the current plan comparison to confirm Claude Code access and any additional usage charges.",
    pricingUrl: "https://claude.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Anthropic's public Trust Center did not expose certification or hosting-region details in this review. Its consumer privacy policy says business offerings are governed by customer agreements, so review the applicable enterprise terms before sharing code.",
    alternatives: ["cursor", "replit", "bolt"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://claude.com/product/claude-code",
      "https://claude.com/pricing",
      "https://www.anthropic.com/legal/privacy",
      "https://trust.anthropic.com/",
    ],
  },
  {
    slug: "cursor",
    verdict:
      "An AI code editor for developers who want agent and completion features inside a familiar desktop coding workflow.",
    bestFor: [
      "You want code editing and AI assistance in one editor, with usage limits that scale by plan.",
      "Your security review values documented privacy controls and a current compliance program.",
    ],
    skipIf: [
      "You require unlimited agent usage on a free plan.",
      "You need a confirmed hosting region or DPA term before sending source code to model providers.",
    ],
    pricing:
      "Cursor has a free plan with limited AI use and agent requests. Paid plans add usage and team features; review the current limits before selecting a tier.",
    pricingUrl: "https://cursor.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Cursor reports ISO/IEC 27001:2022 and ISO/IEC 42001:2023 certifications and a SOC 2 Type II attestation. Its security page describes Privacy Mode and enterprise controls. Hosting-region and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["claudecode", "v0", "bolt"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://cursor.com/",
      "https://cursor.com/pricing",
      "https://cursor.com/security",
      "https://cursor.com/privacy",
    ],
  },
  {
    slug: "lovable",
    verdict:
      "A prompt-to-app builder for teams that want to generate full-stack web projects and manage code and data in one workspace.",
    bestFor: [
      "You want to prototype an application from prompts and can work within a credit-based plan.",
      "Your organization needs a choice of regional data hosting for supported Lovable Cloud projects.",
    ],
    skipIf: [
      "You need unmetered generation or credits that never expire.",
      "You need a published security certification confirmed before connecting production data.",
    ],
    pricing:
      "Lovable offers a free plan with credits that expire. Paid plans provide additional credits and workspace features; confirm the current allowance before starting a large build.",
    pricingUrl: "https://lovable.dev/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Lovable says Lovable Cloud supports regional data hosting in the EU, US and Asia Pacific, with data remaining in the selected region by default. Its privacy page describes GDPR coverage; the reviewed pages did not confirm a security certification or DPA terms.",
    alternatives: ["v0", "bolt", "replit"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://lovable.dev/pricing",
      "https://lovable.dev/security",
      "https://lovable.dev/privacy",
    ],
  },
  {
    slug: "v0",
    verdict:
      "A Vercel app builder for teams that want to generate React and Next.js interfaces and deploy them into a Vercel workflow.",
    bestFor: [
      "You want to create and revise web interfaces with prompts, then deploy or sync the work to GitHub.",
      "You can manage a credit-based plan and prefer a one-time free credit allowance to test the product.",
    ],
    skipIf: [
      "You need ongoing free usage beyond the initial credits without monitoring spend.",
      "You require a specific data-residency region before submitting proprietary source material.",
    ],
    pricing:
      "v0 offers new users a one-time free credit allowance. Paid plans include monthly credits and charge for additional usage; review the current terms for team billing.",
    pricingUrl: "https://v0.app/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The pricing page says data is not used for training and lists training opt-out by default for its team offering, along with SSO and role-based controls. The reviewed pages did not confirm hosting-region options or DPA terms.",
    alternatives: ["lovable", "bolt", "replit"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://v0.app/",
      "https://v0.app/pricing",
      "https://v0.app/security",
      "https://v0.app/privacy",
    ],
  },
  {
    slug: "bolt",
    verdict:
      "A browser-based app builder for teams that want to prototype and deploy web projects from prompts without local setup.",
    bestFor: [
      "You want to try an app-building workflow in the browser with a free monthly token allowance.",
      "You need integrated hosting and databases for a prototype or small application.",
    ],
    skipIf: [
      "You need unlimited generation or a predictable cost without tracking token usage.",
      "You need a confirmed security certification, DPA or hosting region before connecting sensitive data.",
    ],
    pricing:
      "Bolt offers a free plan with daily and monthly token limits. Paid plans increase token and hosting allowances; track usage as projects grow.",
    pricingUrl: "https://bolt.new/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The reviewed pricing and security pages did not confirm certifications, hosting-region options or DPA terms. Review Bolt's current privacy and terms documents before entering confidential project data.",
    alternatives: ["v0", "lovable", "replit"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://bolt.new/",
      "https://bolt.new/pricing",
      "https://bolt.new/~/security",
    ],
  },
  {
    slug: "perplexity",
    verdict:
      "A search-first answer engine for teams that want sourced responses and can choose between individual and enterprise use.",
    bestFor: [
      "You want web research answers with citations that can be checked against their sources.",
      "Your organization needs enterprise security materials and can use a sales-led plan.",
    ],
    skipIf: [
      "You need every answer to replace review of its cited primary sources.",
      "You need a public fixed enterprise price or a confirmed CRM integration.",
    ],
    pricing:
      "Perplexity offers individual and enterprise products. The reviewed enterprise page is sales-led and does not publish plan prices; confirm the current consumer and team limits before purchase.",
    pricingUrl: "https://www.perplexity.ai/enterprise",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Perplexity states SOC 2 Type 2 certification and GDPR compliance, and describes HIPAA-aligned safeguards for enterprise use. Hosting-region options and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["gemini", "claude", "openai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.perplexity.ai/enterprise",
      "https://www.perplexity.ai/hub/security",
    ],
  },
  {
    slug: "census",
    verdict:
      "A warehouse activation tool now offered within Fivetran for teams that need modeled data synced back to business applications.",
    bestFor: [
      "Your warehouse is the source of truth and you need to activate its data in downstream tools.",
      "You want a usage-based data platform with a free plan for lower-volume workloads.",
    ],
    skipIf: [
      "You need Census-specific plan limits or CRM sync details confirmed separately from Fivetran's current offering.",
      "You need to process data outside Fivetran's supported destinations or regions.",
    ],
    pricing:
      "Census is now part of Fivetran Activations. Fivetran offers a free plan for lower-volume data movement and usage-based pricing; confirm how those limits apply to the current Activations product.",
    pricingUrl: "https://www.fivetran.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Fivetran describes SOC 1 and SOC 2 audits, ISO 27001 and destination-level data-region selection. Confirm the current Activations DPA and which controls apply to your deployment.",
    alternatives: ["hightouch", "trayai", "workato"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.fivetran.com/pricing",
      "https://www.fivetran.com/security",
      "https://www.fivetran.com/connectors",
    ],
  },
  {
    slug: "intercom",
    verdict:
      "A customer support platform that combines a shared inbox with Fin, its AI agent, under usage-based support plans.",
    bestFor: [
      "Your team wants human and AI support in one inbox with Salesforce or HubSpot context.",
      "You can forecast per-seat support costs alongside Fin's per-outcome charges.",
    ],
    skipIf: [
      "You need fixed AI-support costs without monitoring outcome volume.",
      "You require a specific hosting region confirmed before connecting customer conversations.",
    ],
    pricing:
      "Intercom offers a 14-day trial. Helpdesk plans charge per seat, with Fin AI Agent charged per outcome; compare current plan features and volumes before purchase.",
    pricingUrl: "https://www.intercom.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Intercom states SOC 2 Type II compliance and ISO 27001 certification. Its security page describes encryption and monitoring; hosting-region options and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["front", "pylon", "vitally"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.intercom.com/pricing",
      "https://www.intercom.com/integrations",
      "https://www.intercom.com/security",
    ],
  },
  {
    slug: "vitally",
    verdict:
      "A customer success platform for teams that need account health, renewal workflows and customer data synced into one workspace.",
    bestFor: [
      "You need bidirectional account, contact and activity sync with HubSpot or Salesforce.",
      "Your customer success team wants to evaluate the product in a trial sandbox before rollout.",
    ],
    skipIf: [
      "You need public self-serve pricing before talking with the vendor.",
      "You need a confirmed hosting region or DPA term before loading customer data.",
    ],
    pricing:
      "Vitally directs teams to a demo and trial sandbox. Public plan pricing and limits were not confirmed in the reviewed pages.",
    pricingUrl: "https://www.vitally.io/pricing",
    crm: {
      hubspot: { status: "native", detail: "Bidirectional account, contact and activity sync" },
      salesforce: { status: "native", detail: "Bidirectional account, contact and activity sync" },
      attio: ND,
    },
    data: "Vitally states SOC 2 and GDPR compliance. The reviewed security page did not confirm hosting-region options or DPA terms; request the current security package.",
    alternatives: ["churnzero", "pylon", "intercom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.vitally.io/pricing",
      "https://www.vitally.io/integrations",
      "https://www.vitally.io/security",
    ],
  },
  {
    slug: "userflow",
    verdict:
      "An in-app onboarding platform for product teams that want to guide users with flows, checklists and contextual help.",
    bestFor: [
      "You need to improve onboarding without waiting for a front-end release for each small change.",
      "You want to send onboarding and adoption data into HubSpot or Salesforce.",
    ],
    skipIf: [
      "Your product has too few active users to justify a monthly-active-user plan.",
      "You need a published security certification or hosting region confirmed before loading user data.",
    ],
    pricing:
      "Userflow's plans scale with monthly active users. Its pricing page lists a 1,000-MAU tier and a free trial; confirm the current package limits before rollout.",
    pricingUrl: "https://www.userflow.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Userflow's privacy policy describes customer and end-user data handling. The reviewed pages did not confirm security certifications, hosting region or DPA terms.",
    alternatives: ["vitally", "intercom", "churnzero"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.userflow.com/pricing",
      "https://www.userflow.com/integrations",
      "https://www.userflow.com/policies/privacy",
    ],
  },
  {
    slug: "loom",
    verdict:
      "An asynchronous video tool for teams that want to explain customer context or internal work through short recordings.",
    bestFor: [
      "You want to share a visual walkthrough without scheduling a live meeting.",
      "Your enterprise workflow needs the Salesforce integration and administrative controls listed on Loom's plan page.",
    ],
    skipIf: [
      "Your recording workflow needs a confirmed privacy, retention or hosting-region term before rollout.",
      "You need a documented native HubSpot or Attio connection.",
    ],
    caution:
      "Tell participants when calls are recorded and follow applicable recording-consent and privacy rules, including GDPR requirements for personal data.",
    pricing:
      "Loom offers a Starter plan and paid per-user tiers. The Enterprise plan lists Salesforce integration and additional administrative controls; check current plan limits.",
    pricingUrl: "https://www.loom.com/pricing",
    crm: {
      hubspot: ND,
      salesforce: { status: "native", detail: "Listed on the Enterprise plan" },
      attio: ND,
    },
    data: "The reviewed pricing page lists SSO, SCIM and an uptime SLA on Enterprise. Loom's security and privacy pages did not load during this review, so certifications, hosting regions and DPA terms remain unconfirmed.",
    alternatives: ["fathom", "fireflies", "granola"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.loom.com/pricing",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    ],
  },
  {
    slug: "fathom",
    verdict:
      "A meeting assistant with a generous free plan for teams that want searchable recordings, summaries and CRM updates.",
    bestFor: [
      "You want unlimited meeting recordings and summaries without starting with a paid plan.",
      "Your team needs meeting notes connected to HubSpot or Salesforce.",
    ],
    skipIf: [
      "You cannot obtain participant consent or meet recording rules in your market.",
      "You need a confirmed hosting region or retention schedule before recording customer conversations.",
    ],
    caution:
      "Tell meeting participants when recording or transcription is active and follow applicable call-recording laws, including GDPR requirements for personal data.",
    pricing:
      "Fathom offers a free plan with unlimited recordings and instant summaries. Team plans are per user and add shared workspaces, controls and more AI features.",
    pricingUrl: "https://www.fathom.ai/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Fathom states SOC 2 Type II and GDPR compliance, and lists HIPAA support and a standard BAA for team use. Hosting-region and retention options were not confirmed in the reviewed pages.",
    alternatives: ["fireflies", "avoma", "granola"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.fathom.ai/pricing",
      "https://www.fathom.ai/integrations",
      "https://www.fathom.ai/",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    ],
  },
  {
    slug: "granola",
    verdict:
      "An AI meeting notepad for people who want to combine their own notes with a transcript without adding a meeting bot.",
    bestFor: [
      "You want meeting notes you can search and send to supported CRM records.",
      "You want a free plan and can accept its 30-day history limit.",
    ],
    skipIf: [
      "You need automatic audio storage or a custom retention period on the free plan.",
      "You need native Salesforce sync. The reviewed Granola page points to Salesforce through Zapier.",
    ],
    caution:
      "Tell participants how meeting content is transcribed and stored, and follow applicable recording-consent and privacy laws, including GDPR.",
    pricing:
      "Granola has a free plan with limited meeting history. Paid per-user plans add longer history and advanced integrations, including Attio and HubSpot.",
    pricingUrl: "https://www.granola.ai/pricing",
    crm: {
      hubspot: { status: "native", detail: "Advanced integration on paid plans" },
      salesforce: {
        status: "not-documented",
        detail: "The reviewed page points to a Salesforce connection through Zapier",
      },
      attio: { status: "native", detail: "Advanced integration on paid plans" },
    },
    data: "Granola states SOC 2 Type 2 and GDPR compliance and offers a DPA on request. Notes and transcripts are stored indefinitely by default unless deleted; meeting audio is not stored. Hosting is on AWS, but the reviewed page did not specify a region.",
    alternatives: ["fathom", "fireflies", "avoma"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.granola.ai/pricing",
      "https://www.granola.ai/integrations",
      "https://www.granola.ai/security",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    ],
  },
  {
    slug: "aircall",
    verdict:
      "A cloud phone system for sales and support teams that want call workflows and CRM records connected in one interface.",
    bestFor: [
      "You need native HubSpot, Salesforce or Attio connections for calling and customer context.",
      "Your team wants AI voice features with usage and license costs reviewed up front.",
    ],
    skipIf: [
      "You need public fixed pricing for all AI voice usage and add-ons.",
      "You need a data region other than the hosting options confirmed by Aircall for your account.",
    ],
    caution:
      "Tell participants when calls are recorded and follow applicable call-recording consent and privacy rules, including GDPR requirements.",
    pricing:
      "Aircall prices plans by license and offers AI voice features with usage limits. The pricing page provides plan comparisons and a get-access flow; confirm regional calling and add-on terms.",
    pricingUrl: "https://aircall.io/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: { status: "native" },
    },
    data: "Aircall states SOC 2 Type 2 compliance and GDPR alignment. It says its infrastructure runs on AWS and describes TLS 1.2 and AES-256 encryption. Confirm available processing regions and DPA terms with Aircall.",
    alternatives: ["dialpad", "justcall", "kixie"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://aircall.io/pricing/",
      "https://aircall.io/integrations/",
      "https://aircall.io/security/",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    ],
  },
  {
    slug: "kixie",
    verdict:
      "A sales calling and messaging tool for teams that want dialer activity logged in a supported CRM.",
    bestFor: [
      "Your team uses HubSpot or Salesforce and wants a documented two-way CRM connection.",
      "You want to trial a power dialer before selecting a calling plan.",
    ],
    skipIf: [
      "You need public security certifications or hosting details confirmed before connecting call data.",
      "You need a documented native Attio integration.",
    ],
    pricing:
      "Kixie offers a free trial with no credit card required. Paid plans are organized around calling, messaging and dialer features; confirm current seat and usage limits.",
    pricingUrl: "https://www.kixie.com/pricing/",
    crm: {
      hubspot: { status: "native", detail: "One-click bidirectional CRM integration" },
      salesforce: { status: "native", detail: "One-click bidirectional CRM integration" },
      attio: ND,
    },
    data: "Kixie's security page says it does not claim certifications, audit results or hosting details that have not been confirmed for publication. Ask Kixie for its current security and data-processing documentation.",
    alternatives: ["aircall", "dialpad", "justcall"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.kixie.com/pricing/",
      "https://www.kixie.com/integrations/",
      "https://www.kixie.com/security/",
    ],
  },
  {
    slug: "dialpad",
    verdict:
      "A business communications platform for teams that want calling, customer profiles and AI-assisted conversation workflows.",
    bestFor: [
      "Your team needs caller context from Salesforce or HubSpot when handling a conversation.",
      "You want to meter AI agent actions through credits rather than pay for unused work.",
    ],
    skipIf: [
      "You need published security certification and hosting details before evaluating a call platform.",
      "You require a specific CRM integration beyond the documented Salesforce and HubSpot connections.",
    ],
    pricing:
      "Dialpad lists communication plans and AI Agent credit usage. Credits are charged when the AI completes billable work; check current plan and seat terms with the vendor.",
    pricingUrl: "https://www.dialpad.com/pricing/",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "The reviewed pricing and integration pages did not confirm security certifications, hosting-region options or DPA terms. Request the current security package before connecting customer conversations.",
    alternatives: ["aircall", "justcall", "kixie"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.dialpad.com/pricing/",
      "https://www.dialpad.com/integrations/",
    ],
  },
  {
    slug: "pitch",
    verdict:
      "A collaborative presentation workspace for teams that want reusable decks and CRM data in customer-facing materials.",
    bestFor: [
      "You want unlimited presentations on a free plan and can work within its one-time AI credit allowance.",
      "Your team wants to use HubSpot data to create on-brand sales decks.",
    ],
    skipIf: [
      "You need a recurring free AI-generation allowance rather than one-time credits.",
      "You need a SOC 2 Type II report. Pitch's security page describes a Type I report.",
    ],
    pricing:
      "Pitch offers a free plan with unlimited presentations and 100 one-time AI credits for up to five users. Paid plans add collaboration and brand controls.",
    pricingUrl: "https://pitch.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: ND,
      attio: ND,
    },
    data: "Pitch states GDPR and CCPA compliance and describes a SOC 2 Type I report. Its legal pages link a DPA; hosting-region options were not confirmed in the reviewed pages.",
    alternatives: ["gamma", "notion", "loom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://pitch.com/pricing",
      "https://pitch.com/integrations",
      "https://pitch.com/security",
    ],
  },
  {
    slug: "notion",
    verdict:
      "A shared workspace for teams that want documents, databases and project notes in one connected knowledge system.",
    bestFor: [
      "You need a flexible home for playbooks, project notes and lightweight operational databases.",
      "Your enterprise security review requires a choice of data-residency region.",
    ],
    skipIf: [
      "You need a structured CRM with documented HubSpot, Salesforce or Attio sync.",
      "You need enterprise data residency on a lower-tier plan.",
    ],
    pricing:
      "Notion offers a free plan for individuals and paid per-member plans for teams. AI and automation capabilities can use credits; Enterprise adds additional governance controls.",
    pricingUrl: "https://www.notion.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Notion lists SOC 2, ISO 27001, ISMAP and BSI C5, and describes GDPR and CCPA controls. Data residency is available to Enterprise customers; review the Trust Center and DPA for current terms.",
    alternatives: ["pitch", "gamma", "loom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.notion.com/pricing",
      "https://www.notion.com/security",
      "https://www.notion.com/connections",
      "https://www.notion.com/trust",
    ],
  },
  {
    slug: "mailreach",
    verdict:
      "An inbox warm-up and spam-testing service for teams that want to monitor deliverability across sender mailboxes.",
    bestFor: [
      "You want mailbox-based warm-up capacity and a free spam-checking tool.",
      "Your team needs a service that can connect to common email providers.",
    ],
    skipIf: [
      "You need a CRM, prospect database or sequence platform rather than deliverability testing.",
      "You require a public security certification or hosting-region statement before connecting mailboxes.",
    ],
    pricing:
      "MailReach charges by warmed mailbox and provides a free spam checker. Warm-up capacity and mailbox count determine the paid plan cost.",
    pricingUrl: "https://www.mailreach.co/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "MailReach's privacy and terms pages describe account and mailbox processing. The reviewed public pages did not confirm security certifications, hosting region or a DPA.",
    alternatives: ["warmupinbox", "mailforge", "maildoso"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.mailreach.co/",
      "https://www.mailreach.co/pricing",
      "https://www.mailreach.co/privacy-policy",
      "https://www.mailreach.co/terms-of-use",
    ],
  },
  {
    slug: "waalaxy",
    verdict:
      "A prospecting platform for teams that want LinkedIn steps and email outreach connected to CRM records.",
    bestFor: [
      "You want to combine LinkedIn campaigns with a documented HubSpot connection.",
      "You need inbound connections to Salesforce or Attio and can accept their listed direction limits.",
    ],
    skipIf: [
      "You need two-way sync with Salesforce or Attio. Waalaxy lists those connections as inbound.",
      "Your team cannot accept the account and compliance risks of LinkedIn automation.",
    ],
    caution:
      "Waalaxy automates LinkedIn activity. Review LinkedIn User Agreement section 8.2 before use, and follow applicable commercial-email laws.",
    pricing:
      "Waalaxy offers a 14-day free trial. Paid plans vary by LinkedIn outreach volume and add-ons; review the current limits before selecting a tier.",
    pricingUrl: "https://www.waalaxy.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Two-way integration" },
      salesforce: { status: "native", detail: "Inbound connection" },
      attio: { status: "native", detail: "Inbound connection" },
    },
    data: "The reviewed pricing, integration and terms pages did not confirm security certifications, hosting region or DPA terms. Request current security documentation before connecting prospect data.",
    alternatives: ["expandi", "dripify", "lagrowthmachine"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.waalaxy.com/pricing",
      "https://www.waalaxy.com/integrations",
      "https://www.waalaxy.com/terms-of-use",
      "https://www.linkedin.com/legal/user-agreement",
    ],
  },
  {
    slug: "dripify",
    verdict:
      "A LinkedIn campaign tool for teams that want to coordinate connection steps, messages and email follow-ups.",
    bestFor: [
      "You want to manage multistep LinkedIn campaigns and their follow-up tasks in one dashboard.",
      "You need email actions alongside social outreach and can review each channel's limits.",
    ],
    skipIf: [
      "Your prospecting process does not depend on LinkedIn.",
      "Your team cannot assess platform terms and commercial-email rules before automating outreach.",
    ],
    caution:
      "Dripify automates LinkedIn activity. Review LinkedIn User Agreement section 8.2 before use, and follow applicable CAN-SPAM, GDPR and PECR rules for email.",
    pricing:
      "Dripify lists subscription plans for LinkedIn and email automation. The reviewed pricing page did not expose current plan limits or prices in its accessible content.",
    pricingUrl: "https://dripify.com/pricing/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Dripify links a Trust Center and privacy policy, but their accessible content did not confirm security certifications, hosting regions or DPA terms in this review.",
    alternatives: ["waalaxy", "expandi", "linkedhelper"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://dripify.com/",
      "https://dripify.com/pricing/",
      "https://dripify.com/integrations/",
      "https://dripify.com/trust-center/",
      "https://dripify.com/privacy-policy/",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "orum",
    verdict:
      "A parallel dialer for sales teams that want to connect live calls with CRM context and coaching workflows.",
    bestFor: [
      "Your reps make enough calls to benefit from parallel dialing and live-call prioritization.",
      "You use Salesforce or HubSpot and want sales activity connected to those systems.",
    ],
    skipIf: [
      "Your team does not have the call volume or operating process to support a parallel dialer.",
      "You need a public fixed price. Orum directs buyers to request pricing.",
    ],
    pricing:
      "Orum offers sales-led plans and asks buyers to request pricing. Plans include the dialer and data-enrichment capabilities, with optional coaching features.",
    pricingUrl: "https://www.orum.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Orum lists SOC 2 Type 2, ISO 27001, 27017, 27018 and 27701 certifications and GDPR readiness. It links a DPA; confirm data residency and the applicable processing terms.",
    alternatives: ["nooks", "dialpad", "kixie"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.orum.com/",
      "https://www.orum.com/pricing",
      "https://www.orum.com/platform/security",
      "https://www.orum.com/privacy-policy",
    ],
  },
  {
    slug: "apify",
    verdict:
      "A platform and marketplace for running web data Actors when your team can own the source, schedule and output quality.",
    bestFor: [
      "You need reusable web extraction jobs and can manage their compute usage.",
      "You want to try the platform with free usage before scaling Actors or scheduled runs.",
    ],
    skipIf: [
      "You need scraping workflows without checking source-site terms and data-protection obligations.",
      "You require public security certifications or hosting-region terms confirmed before sending sensitive data.",
    ],
    caution:
      "Check each source site's terms and applicable GDPR and CCPA obligations before scraping personal data or republishing site content.",
    pricing:
      "Apify offers a free plan with platform credit and no credit card required. Paid plans include monthly platform usage plus pay-as-you-go compute.",
    pricingUrl: "https://apify.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Apify links a Trust Center and publishes privacy and terms documents. Their accessible content did not confirm specific certifications, hosting regions or DPA terms in this review.",
    alternatives: ["firecrawl", "browseai", "phantombuster"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://apify.com/pricing",
      "https://apify.com/integrations",
      "https://trust.apify.com/",
      "https://docs.apify.com/legal/privacy-policy",
      "https://docs.apify.com/legal/general-terms-and-conditions",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "gamma",
    verdict:
      "An AI presentation builder for teams that want to turn prompts and source material into shareable slides or pages.",
    bestFor: [
      "You want to draft a presentation quickly and refine it in a browser-based workspace.",
      "You need a free plan for small projects and can work within its generation limits.",
    ],
    skipIf: [
      "You need extensive brand controls or high-volume generation without a paid plan.",
      "You need a specific hosting region confirmed before uploading confidential presentation material.",
    ],
    pricing:
      "Gamma offers a free plan with limited slide generation. Paid plans raise generation limits and remove Gamma branding; the pricing page links to a DPA and Trust Center.",
    pricingUrl: "https://gamma.app/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Gamma states SOC 2 Type II compliance and links a DPA and Trust Center. The reviewed pages did not confirm hosting-region options.",
    alternatives: ["pitch", "notion", "loom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://gamma.app/pricing",
      "https://trust.gamma.app/",
      "https://gamma.app/dpa",
      "https://gamma.app/privacy",
    ],
  },
  {
    slug: "front",
    verdict:
      "A shared inbox and customer operations platform for teams that want support conversations and CRM context in one workspace.",
    bestFor: [
      "Your support team needs HubSpot or Salesforce context alongside shared customer conversations.",
      "You want to price seats separately from optional AI features.",
    ],
    skipIf: [
      "You need public confirmation of an Attio integration.",
      "You need a specific hosting region confirmed before loading customer conversations.",
    ],
    pricing:
      "Front offers per-seat plans and optional AI add-ons. Review the current plan comparison for seat, automation and AI limits.",
    pricingUrl: "https://front.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Front states SOC 2 Type II, ISO 27001, GDPR, CCPA and HIPAA compliance. Its security page describes encryption at rest; hosting-region options and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["intercom", "pylon", "vitally"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://front.com/pricing",
      "https://front.com/integrations",
      "https://front.com/security",
    ],
  },
  {
    slug: "pylon",
    verdict:
      "A B2B support platform for teams that handle customer requests across shared Slack or Teams channels and CRM records.",
    bestFor: [
      "Your support team works in customer Slack or Teams channels and needs Salesforce or HubSpot context.",
      "Your security review requires SOC 2 Type II, ISO 27001 and a choice of US or EU hosting.",
    ],
    skipIf: [
      "You need public plan prices and limits before booking a demo.",
      "You need documented native Attio support.",
    ],
    pricing:
      "Pylon's pricing page did not expose current plan details in this review. Contact the vendor for plan limits and pricing.",
    pricingUrl: "https://www.usepylon.com/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Pylon reports annual SOC 2 Type II audits and ISO/IEC 27001:2022 certification. It says its deployments run on AWS in the US or EU. Confirm DPA terms and the region selected for your workspace.",
    alternatives: ["intercom", "front", "vitally"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.usepylon.com/",
      "https://www.usepylon.com/pricing",
      "https://www.usepylon.com/security",
    ],
  },
  {
    slug: "calendly",
    verdict:
      "A scheduling platform for teams that want booking links, round-robin assignment and routing forms without building a calendar workflow.",
    bestFor: [
      "You need people to book across individual or pooled calendars with fewer manual handoffs.",
      "You want routing forms and scheduling workflows in one hosted service.",
    ],
    skipIf: [
      "You need public plan limits confirmed before selecting a tier. The pricing page did not expose them in this review.",
      "You need documented native HubSpot, Salesforce or Attio compatibility before rollout.",
    ],
    pricing:
      "Calendly offers individual, team and enterprise plans. Current plan limits and pricing details were not available in the reviewed page content.",
    pricingUrl: "https://calendly.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Calendly lists SOC 2 Type 2, SOC 3, CSA STAR, PCI compliance and ISO/IEC 27001 on its security page. It links a Trust Center; hosting-region options and DPA terms were not confirmed in this review.",
    alternatives: ["calcom", "chilipiper", "hubspot"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://calendly.com/pricing",
      "https://calendly.com/scheduling",
      "https://calendly.com/security",
    ],
  },
  {
    slug: "trigify",
    verdict:
      "Trigify is winding down its standalone platform, so this entry is a service-status note rather than a purchase recommendation.",
    bestFor: [
      "Existing customers need to confirm their individual transition date and export requirements.",
      "Teams evaluating account signals should compare currently available alternatives instead.",
    ],
    skipIf: [
      "You are selecting a new signal platform. Trigify says it is winding down the standalone service.",
      "You need an active product with current pricing, integrations or security documentation.",
    ],
    pricing:
      "Trigify's standalone platform is being wound down. Its official announcement says access for most customers ended on October 22, 2026; customers with different contract terms were contacted individually.",
    pricingUrl: "https://www.trigify.io/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The shutdown announcement does not provide current security, hosting or retention terms. Existing customers should use Trigify's transition contact for account-specific data handling and export details.",
    alternatives: ["koala", "6sense", "g2"],
    lastReviewed: "2026-11-12",
    sources: ["https://www.trigify.io/"],
  },
  {
    slug: "11x",
    verdict:
      "An AI sales-agent platform for revenue teams that want automated inbound and outbound work across several communication channels.",
    bestFor: [
      "You want AI agents to handle prospect research and outreach under a sales-led deployment.",
      "Your security review requires SOC 2 Type II, CASA Tier 3 and a DPA for EU customers.",
    ],
    skipIf: [
      "You need self-serve pricing or a public free tier before evaluating the product.",
      "You need a confirmed processing region or documented native CRM sync before onboarding.",
    ],
    caution:
      "11x automates commercial outreach. Follow applicable CAN-SPAM, GDPR and PECR rules for email and personal data.",
    pricing:
      "11x directs buyers to sales for pricing. Public self-serve plan limits and prices were not confirmed in the reviewed pages.",
    pricingUrl: "https://www.11x.ai/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "11x states SOC 2 Type II and CASA Tier 3 certifications, GDPR and CCPA compliance, and DPAs for EU customers. It says customer data resides in AWS facilities; the specific region was not confirmed.",
    alternatives: ["artisan", "aisdr", "regieai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.11x.ai/",
      "https://www.11x.ai/security",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "regieai",
    verdict:
      "A prospecting and sales workflow platform for teams that want account research, enrichment and outbound execution in one place.",
    bestFor: [
      "You want to start with a free credit pool and connect your own Gmail or Outlook.",
      "Your CRM is HubSpot or Salesforce and you want sync available across the listed plans.",
    ],
    skipIf: [
      "You need an unmetered AI workflow. Research, enrichment and dialing consume credits.",
      "You need SOC 2 controls on a non-Enterprise plan or a confirmed hosting region.",
    ],
    caution:
      "Regie supports outbound email. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "RegieGO has a free plan with one-time credits and no credit card requirement. Paid plans include monthly credits; Enterprise adds custom CRM sync and security features.",
    pricingUrl: "https://regie.ai/pricing",
    crm: {
      hubspot: { status: "native", detail: "Sync available on all plans" },
      salesforce: { status: "native", detail: "Sync available on all plans" },
      attio: ND,
    },
    data: "Regie lists SOC 2 and enterprise security on its Enterprise plan. The reviewed pricing page did not confirm hosting regions or DPA terms.",
    alternatives: ["aisdr", "artisan", "11x"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://regie.ai/pricing",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "aisdr",
    verdict:
      "An AI SDR service for teams that want prospect research, multichannel outreach and replies managed around a per-prospect model.",
    bestFor: [
      "You want pay-as-you-go prospecting and a two-way HubSpot sync.",
      "Your team wants email and LinkedIn outreach managed from one sequence workflow.",
    ],
    skipIf: [
      "You need predictable seat-based pricing for high prospect volumes.",
      "You need a documented native Salesforce or Attio connection.",
    ],
    caution:
      "AiSDR automates LinkedIn and commercial email. Review LinkedIn User Agreement section 8.2 and applicable CAN-SPAM, GDPR and PECR rules before use.",
    pricing:
      "AiSDR offers pay-as-you-go self-serve pricing based on people prospected. Team plans are sales-led and priced by volume.",
    pricingUrl: "https://aisdr.com/pricing/",
    crm: {
      hubspot: { status: "native", detail: "Two-way sync" },
      salesforce: ND,
      attio: ND,
    },
    data: "AiSDR's pricing page displays a SOC 2 Type 2 badge. Hosting-region and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["11x", "artisan", "regieai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://aisdr.com/pricing/",
      "https://aisdr.com/",
      "https://www.linkedin.com/legal/user-agreement",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "nooks",
    verdict:
      "A revenue platform combining parallel dialing, AI sequencing and sales-floor workflows for outbound teams.",
    bestFor: [
      "Your team needs a parallel dialer with Salesforce or HubSpot context and shared call workflows.",
      "You want calling, sequencing and signal features from one sales-led platform.",
    ],
    skipIf: [
      "You need a public fixed price. Nooks requires a sales conversation for a custom quote.",
      "You need a documented native Attio integration or published security certification before onboarding.",
    ],
    pricing:
      "Nooks uses custom, sales-led pricing. Its pricing page asks buyers to contact the team and describes dialer, sequencing and signal products.",
    pricingUrl: "https://www.nooks.ai/pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "The reviewed Nooks product and pricing pages did not confirm security certifications, hosting region or DPA terms. Request current security documentation before connecting call data.",
    alternatives: ["orum", "dialpad", "kixie"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.nooks.ai/",
      "https://www.nooks.ai/pricing",
    ],
  },
  {
    slug: "highspot",
    verdict:
      "A sales enablement platform for larger teams that need governed content, training and plays connected to seller workflows.",
    bestFor: [
      "Your sales organization needs content and training embedded into Salesforce and other seller tools.",
      "You can evaluate a sales-led platform with pricing scoped to team size and integrations.",
    ],
    skipIf: [
      "You need public self-serve pricing or a free plan.",
      "You need public security certifications or hosting-region details confirmed before rollout.",
    ],
    pricing:
      "Highspot asks buyers for team size, objectives and integration needs to provide pricing. Public plan limits and prices were not confirmed.",
    pricingUrl: "https://www.highspot.com/pricing/",
    crm: {
      hubspot: ND,
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "Highspot's public security page describes vulnerability reporting but did not confirm certifications, hosting-region options or DPA terms. Request its current Trust Center materials.",
    alternatives: ["showpad", "notion", "loom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.highspot.com/pricing/",
      "https://www.highspot.com/integrations/",
      "https://www.highspot.com/security/",
    ],
  },
  {
    slug: "showpad",
    verdict:
      "A sales enablement platform for teams that need governed content, training and buyer engagement in one program.",
    bestFor: [
      "Your sales and marketing teams need per-user access to content, training and buyer engagement features.",
      "You need GDPR and SOC 2 compliance statements and can work with configurable packages.",
    ],
    skipIf: [
      "You need published self-serve prices or a free plan.",
      "You need a specific hosting region or a SOC 2 report type confirmed before purchase.",
    ],
    pricing:
      "Showpad uses per-user licensing and customizable Professional, Advanced and Expert packages. Contact the vendor for plan pricing and limits.",
    pricingUrl: "https://www.showpad.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Showpad states GDPR and SOC 2 compliance and says customer data is not used to train third-party models. Its pricing page links a data security and privacy policy; the reviewed pages did not confirm hosting regions or DPA terms.",
    alternatives: ["highspot", "notion", "gamma"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.showpad.com/pricing",
      "https://www.showpad.com/security",
      "https://www.showpad.com/privacy-policy",
    ],
  },
  {
    slug: "gemini",
    verdict:
      "Google's consumer AI assistant for everyday research, writing and connected-app tasks, with usage limits that vary by subscription.",
    bestFor: [
      "You want a free assistant with Google account and connected-app workflows.",
      "You need higher usage limits and can compare Google AI subscription options for your market.",
    ],
    skipIf: [
      "You need one shared privacy contract across consumer Gemini, Workspace and Gemini API products.",
      "You need a confirmed CRM integration or a plan limit that is identical across regions.",
    ],
    pricing:
      "Gemini Apps has a free tier and paid Google AI subscription tiers with higher usage limits. Availability and plan details vary by market; check the current local plan page.",
    pricingUrl: "https://gemini.google/subscriptions/",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Google's Gemini Apps Privacy Hub documents activity controls, retention and human-review practices. Consumer Gemini terms differ from Workspace and API services; review the applicable privacy settings before sharing business data.",
    alternatives: ["perplexity", "claude", "openai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://gemini.google/subscriptions/",
      "https://support.google.com/gemini/answer/13594961?hl=en",
    ],
  },
  {
    slug: "maildoso",
    verdict:
      "A cold-email infrastructure service for teams that need domains and mailboxes provisioned in bulk.",
    bestFor: [
      "You want mailbox provisioning, account rotation and API access in one setup.",
      "You can forecast mailbox and domain costs before launching outreach.",
    ],
    skipIf: [
      "You need a documented native HubSpot, Salesforce or Attio connection.",
      "You need published security certifications or hosting-region terms before connecting inboxes.",
    ],
    caution:
      "Maildoso is marketed for cold-email infrastructure. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "Maildoso charges monthly by mailbox. Domains may be included on some plans or purchased separately; confirm current package details before ordering.",
    pricingUrl: "https://maildoso.ai/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Maildoso's accessible pricing and product pages did not confirm security certifications, hosting region or DPA terms. Request current security documentation before provisioning inboxes.",
    alternatives: ["mailforge", "instantly", "warmupinbox"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://maildoso.ai/",
      "https://maildoso.ai/pricing",
      "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://www.legislation.gov.uk/uksi/2003/2426/contents",
    ],
  },
  {
    slug: "linkedhelper",
    verdict:
      "A desktop LinkedIn automation tool for teams that want to run invitations, follow-ups and profile tasks from a local workspace.",
    bestFor: [
      "You need a LinkedIn workflow that runs on a desktop or VPS and can be evaluated against the platform's terms.",
      "You want to compare local and cloud workspace storage options before choosing a license.",
    ],
    skipIf: [
      "You need a documented native HubSpot, Salesforce or Attio sync.",
      "Your team cannot accept the account and compliance risks of LinkedIn automation.",
    ],
    caution:
      "Linked Helper automates LinkedIn activity. Review LinkedIn User Agreement section 8.2 before use; automation may conflict with its restrictions.",
    pricing:
      "Linked Helper offers a free option and paid per-license plans, with discounts based on term and license volume. Local and cloud storage are separate license choices.",
    pricingUrl: "https://www.linkedhelper.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Linked Helper says the LinkedIn session remains on the user's computer or VPS. Its pricing page distinguishes local and cloud workspace data; confirm backup, retention and processing terms for the selected license.",
    alternatives: ["waalaxy", "dripify", "expandi"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.linkedhelper.com/",
      "https://www.linkedhelper.com/pricing",
      "https://www.linkedin.com/legal/user-agreement",
    ],
  },
  {
    slug: "mxtoolbox",
    verdict:
      "A DNS and email diagnostics toolbox for teams that need to inspect MX, SPF, DKIM, DMARC and blacklist records.",
    bestFor: [
      "You need a quick lookup to diagnose mail routing or domain authentication problems.",
      "You want to run public DNS checks before choosing a monitoring workflow.",
    ],
    skipIf: [
      "You need a full email verification or enrichment product rather than DNS diagnostics.",
      "You need current paid-plan limits confirmed. A pricing page was not found in the reviewed public site.",
    ],
    pricing:
      "MXToolbox provides public MX lookups and diagnostic tools. The reviewed public pages did not confirm plan pricing or paid monitoring limits.",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "The reviewed MX lookup page describes querying a domain's authoritative DNS and mail-server records. It did not confirm security certifications, hosting region or DPA terms.",
    alternatives: ["mailreach", "zerobounce", "neverbounce"],
    lastReviewed: "2026-11-12",
    sources: ["https://mxtoolbox.com/"],
  },
  {
    slug: "avoma",
    verdict:
      "A meeting assistant and revenue-intelligence tool for teams that want conversation notes and follow-up written into CRM records.",
    bestFor: [
      "You want meeting summaries and conversation signals synced to HubSpot or Salesforce records.",
      "You need a 14-day Organization trial and free seats for people who only view or collaborate.",
    ],
    skipIf: [
      "You need a public SOC 2 or ISO certification and hosting region confirmed before recording calls.",
      "You need the Enterprise DPA, retention controls or HIPAA terms without moving to the Enterprise plan.",
    ],
    pricing:
      "Avoma offers a 14-day Organization trial. Paid meeting-recorder seats are billed per seat, while viewers and collaborators are free; Enterprise adds compliance and access controls.",
    pricingUrl: "https://www.avoma.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Syncs notes and activities to CRM records" },
      salesforce: { status: "native", detail: "Syncs meeting notes and transcripts" },
      attio: ND,
    },
    data: "Avoma lists mutually signed DPAs, data-retention policies and HIPAA compliance on Enterprise. Its public security page describes security practices but does not confirm SOC or ISO certifications or hosting regions.",
    alternatives: ["fireflies", "fathom", "granola"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.avoma.com/pricing",
      "https://www.avoma.com/integrations/hubspot",
      "https://www.avoma.com/integrations/salesforce",
      "https://www.avoma.com/security",
    ],
  },
  {
    slug: "justcall",
    verdict:
      "A cloud phone and messaging platform for sales and support teams that want calling and call summaries inside their CRM.",
    bestFor: [
      "Your reps work in HubSpot or Salesforce and need calls and texts logged from the CRM.",
      "You want to trial AI call features before choosing a paid plan.",
    ],
    skipIf: [
      "You need a documented native Attio integration.",
      "You need a confirmed data-processing region or DPA from the reviewed public pages.",
    ],
    pricing:
      "JustCall sells paid plans and advertises a 14-day trial of JustCall AI. Plan options depend on calling region and selected features.",
    pricingUrl: "https://justcall.io/pricing/",
    crm: {
      hubspot: { status: "native", detail: "Calling, texting and activity logging in HubSpot" },
      salesforce: { status: "native", detail: "Calling, texting and activity logging in Salesforce" },
      attio: ND,
    },
    data: "JustCall's HubSpot and Salesforce pages display SOC 2 Type II, ISO 27001 and HIPAA claims. Its privacy policy names SaaS Labs US, Inc.; hosting regions and DPA terms were not confirmed in the reviewed pages.",
    alternatives: ["aircall", "dialpad", "kixie"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://justcall.io/pricing/",
      "https://justcall.io/integration/hubspot/",
      "https://justcall.io/integration/salesforce/",
      "https://justcall.io/privacy-policy/",
    ],
  },
  {
    slug: "churnzero",
    verdict:
      "A customer-growth platform for CS teams that need customer, product and workflow context connected to renewal and expansion work.",
    bestFor: [
      "Your customer team runs on Salesforce or HubSpot and needs customer-success workflows alongside CRM records.",
      "You can evaluate a sales-led platform and request current pricing and security documents.",
    ],
    skipIf: [
      "You need public self-serve pricing or a confirmed free plan.",
      "You need a specific AWS region or DPA terms confirmed from the public pages before onboarding.",
    ],
    pricing:
      "ChurnZero does not list public plan prices in the reviewed pages. Contact the vendor for a quote and current package details.",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "ChurnZero says it is hosted on AWS, and its security page displays SOC and ISO 27001 badges. The reviewed public page did not identify the SOC report type, hosting region or DPA terms.",
    alternatives: ["vitally", "intercom", "commonroom"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://churnzero.com/",
      "https://churnzero.com/integrations/",
      "https://churnzero.com/security/",
    ],
  },
  {
    slug: "phantombuster",
    verdict:
      "A cloud automation platform for teams that want to extract, enrich and route web or social data through scheduled workflows.",
    bestFor: [
      "You want to test automations with a free trial allowance before building recurring workflows.",
      "You need HubSpot as a documented CRM destination and can review each source site's rules.",
    ],
    skipIf: [
      "You need a published SOC 2 report, DPA or hosting region confirmed before processing prospect data.",
      "You cannot review platform and website terms for the LinkedIn and web-extraction workflows you plan to run.",
    ],
    caution:
      "PhantomBuster supports LinkedIn outreach and website extraction. Review LinkedIn User Agreement section 8.2, each source site's terms, and applicable GDPR and CCPA rules before collecting personal data.",
    pricing:
      "A free trial includes limited automation slots, execution time, email and AI credits, and exports. Paid plans add capacity for concurrent automations, execution time and enrichment.",
    pricingUrl: "https://phantombuster.com/pricing",
    crm: {
      hubspot: { status: "native", detail: "Vendor lists HubSpot CRM sync" },
      salesforce: ND,
      attio: ND,
    },
    data: "PhantomBuster says automations run in the cloud. Its public pricing page did not confirm security certifications, hosting region or DPA terms; request current documentation before processing personal data.",
    alternatives: ["texau", "apify", "browseai"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://phantombuster.com/pricing",
      "https://phantombuster.com/security",
      "https://www.linkedin.com/legal/user-agreement",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      "https://oag.ca.gov/privacy/ccpa",
    ],
  },
  {
    slug: "hunter",
    verdict:
      "An email-finding and verification tool for teams that can start with a domain or contact clue and want to validate addresses before outreach.",
    bestFor: [
      "You have a company or prospect in mind and need to find or verify a professional email address.",
      "You want to connect Hunter to other apps through an automation platform.",
    ],
    skipIf: [
      "You need current free-plan limits or paid pricing confirmed before trial. The vendor pricing page was inaccessible in this review.",
      "You need a documented native HubSpot, Salesforce or Attio connection before onboarding.",
    ],
    caution:
      "If you use Hunter results for commercial email, follow applicable CAN-SPAM, GDPR and PECR rules for outreach and personal data.",
    pricing:
      "Current plan limits and paid pricing were not confirmed from the accessible sources. Check Hunter's pricing page before relying on its free allowance.",
    pricingUrl: "https://hunter.io/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Security certifications, processing region and DPA terms were not confirmed from the accessible sources. Ask Hunter for its current security and privacy documentation before processing prospect data.",
    alternatives: ["prospeo", "findymail", "dropcontact"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://zapier.com/apps/hunter/integrations",
      "https://www.trustradius.com/products/hunter/reviews",
    ],
  },
  {
    slug: "6sense",
    verdict:
      "An enterprise ABM and intent platform for teams with a defined account program and owners who can turn signals into sales and marketing actions.",
    bestFor: [
      "Your team needs account intent, buying-stage signals and coordinated advertising or sales workflows.",
      "You have an ABM owner who can operationalize the signals and connected CRM data.",
    ],
    skipIf: [
      "You need a public self-serve price. 6sense asks buyers to work with its sales team.",
      "You need a confirmed hosting region or a documented Attio integration before evaluation.",
    ],
    pricing:
      "6sense uses custom, sales-led pricing. Its platform lists add-ons and plan components such as credits, data packs and advanced security; public plan limits and prices were not confirmed.",
    pricingUrl: "https://6sense.com/pricing/",
    pricingLabel: "Request pricing",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "6sense states SOC 2 Type 2, ISO 27001 and ISO 42001 certifications and GDPR and CCPA/CPRA compliance. The reviewed public page did not confirm hosting regions or DPA terms.",
    alternatives: ["demandbase", "commonroom", "koala"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://6sense.com/pricing/",
      "https://6sense.com/trust",
      "https://www.revenuehoop.com/tools/6sense",
    ],
  },
  {
    slug: "crunchbase",
    verdict:
      "A private-company research and prospecting source for teams that use funding, leadership and company activity to prioritize accounts.",
    bestFor: [
      "You need company profiles, funding history and market signals for account research.",
      "You want to test the Pro product before deciding whether its data depth fits your workflow.",
    ],
    skipIf: [
      "You need public plan prices or usage limits confirmed before starting a trial.",
      "You need a documented native CRM integration or security report before onboarding.",
    ],
    pricing:
      "Crunchbase Pro offers a free trial. The product and purchase pages reviewed did not confirm current paid plan prices or trial limits.",
    pricingUrl: "https://www.crunchbase.com/buy/select-product",
    pricingLabel: "Start free trial",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Crunchbase's product page describes data from proprietary systems, external sources, analyst validation and live signals. Its privacy policy includes an EEA and UK notice; public hosting regions, certifications and DPA terms were not confirmed.",
    alternatives: ["apollo", "zoominfo", "6sense"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://about.crunchbase.com/products/crunchbase-pro",
      "https://about.crunchbase.com/terms-of-service/",
      "https://about.crunchbase.com/terms-of-service/privacy-policy/",
      "https://about.crunchbase.com/terms-of-service/gdpr-privacy-policy/",
      "https://www.trustradius.com/products/crunchbase/reviews",
    ],
  },
  {
    slug: "g2",
    verdict:
      "A buyer-intent data product for B2B software teams that want to prioritize accounts based on active product and category research on G2.",
    bestFor: [
      "Your sales and marketing teams want first-party signals from product views, comparisons, pricing-page activity and reviews.",
      "You need signals routed into Salesforce or HubSpot workflows.",
    ],
    skipIf: [
      "You need public pricing or a free self-serve tier. G2 directs buyers to request a demo.",
      "You need a documented Attio connection, hosting region or security certification confirmed before purchase.",
    ],
    pricing:
      "G2 Buyer Intent is sold through a sales-led demo. The public product page does not list prices or self-serve plan limits.",
    pricingUrl: "https://sell.g2.com/data",
    pricingLabel: "Request a demo",
    crm: {
      hubspot: { status: "native" },
      salesforce: { status: "native" },
      attio: ND,
    },
    data: "G2 describes its signals as activity on G2 product and category pages, including comparisons, pricing engagement and reviews. The reviewed product page did not confirm security certifications, hosting regions or DPA terms.",
    alternatives: ["6sense", "demandbase", "commonroom"],
    lastReviewed: "2026-11-12",
    sources: ["https://sell.g2.com/data"],
  },
  {
    slug: "neverbounce",
    verdict:
      "An email verification service for teams that want to check addresses at signup or clean lists before sending.",
    bestFor: [
      "You need real-time or bulk verification through a dashboard, API or widget.",
      "You want to connect verification to other tools through a workflow platform.",
    ],
    skipIf: [
      "You need current pricing, plan limits or a recurring free-credit allowance confirmed before buying.",
      "You need a specific native HubSpot, Salesforce or Attio integration documented before connecting a CRM.",
    ],
    caution:
      "Email verification does not establish permission to send. Follow applicable CAN-SPAM, GDPR and PECR rules for commercial email and personal data.",
    pricing:
      "NeverBounce offers a free email checker and paid plans, but the public pricing content reviewed did not expose current plan prices or limits. Confirm the current allowance with the vendor.",
    pricingUrl: "https://www.neverbounce.com/pricing",
    pricingLabel: "Check pricing options",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "NeverBounce's public integration and API pages describe verification workflows, but the accessible material did not confirm security certifications, hosting region, retention terms or DPA availability.",
    alternatives: ["zerobounce", "millionverifier", "mxtoolbox"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.neverbounce.com/email-verification",
      "https://www.neverbounce.com/integrations",
      "https://developers.neverbounce.com/docs/api-getting-started",
      "https://developers.neverbounce.com/docs/verifying-an-email",
      "https://www.trustradius.com/products/neverbounce/reviews",
      "https://zapier.com/apps/neverbounce/integrations",
    ],
  },
  {
    slug: "gong",
    verdict:
      "An enterprise conversation-intelligence platform for teams that run structured call coaching, deal review and forecasting programs.",
    bestFor: [
      "Your sales leaders need call recordings and conversation insights to support coaching and deal review.",
      "Your team can operationalize call data and prefers a sales-led proposal to published prices.",
    ],
    skipIf: [
      "You need a fixed public price. Gong combines per-user licenses with a platform fee and custom proposals.",
      "You need a specific hosting region or DPA term confirmed before processing recordings.",
    ],
    pricing:
      "Gong charges per user and adds a platform fee based on supported users. The vendor provides custom proposals; its pricing page says existing tech-stack integrations are included.",
    pricingUrl: "https://www.gong.io/pricing/",
    pricingLabel: "Request a proposal",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Gong states SOC 2 Type 2, ISO 27001, ISO 27701, ISO 42001 and other attestations. It offers controls for retention and privacy settings; confirm the hosting region and DPA terms for your contract.",
    alternatives: ["avoma", "fathom", "fireflies"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://www.gong.io/pricing/",
      "https://www.gong.io/platform/trust",
      "https://www.revenuehoop.com/tools/gong",
      "https://www.revenuehoop.com/tools/conversation-intelligence",
    ],
  },
  {
    slug: "replit",
    verdict:
      "A browser-based development environment with an AI agent for learning, prototyping and shipping small applications without local setup.",
    bestFor: [
      "You want to start coding in a browser and publish a small app without configuring a local environment.",
      "You are learning or prototyping and can monitor usage-based AI and cloud-service credits.",
    ],
    skipIf: [
      "You need a fixed cost for AI work. Paid Agent modes and cloud services use credits or effort-based billing.",
      "You need a documented native HubSpot, Salesforce or Attio connection.",
    ],
    pricing:
      "Replit has a free Starter plan and paid memberships with monthly credits. AI and some cloud services use usage-based or effort-based billing; check current plan allowances before publishing.",
    pricingUrl: "https://replit.com/pricing",
    crm: { hubspot: ND, salesforce: ND, attio: ND },
    data: "Replit says it hosts customer data on Google Cloud Platform and holds SOC 2 Type II certification. Its privacy policy covers code, project files, prompts and other user content; a specific data residency region and DPA terms were not confirmed.",
    alternatives: ["cursor", "bolt", "claudecode"],
    lastReviewed: "2026-11-12",
    sources: [
      "https://replit.com/pricing",
      "https://replit.com/security",
      "https://replit.com/privacy-policy",
      "https://docs.replit.com/billing/ai-billing",
      "https://docs.replit.com/billing/plans/replit-core",
      "https://www.revenuehoop.com/tools/replit",
      "https://www.revenuehoop.com/tools/ai-coding-and-page-builders",
    ],
  },
];

export const reviewBySlug = new Map(toolReviews.map((r) => [r.slug, r]));
