// Tool directory data for /tools. Kept import-free so scripts/fetch-logos.mjs
// can load it directly with Node's built-in type stripping.
//
// `domain` is what Brandfetch resolves the logo from; `url` overrides the
// outbound link when the product lives off the root domain. Slugs that also
// appear in stack.ts get the "Worked in it" marker on the page.

export interface DirectoryTool {
  name: string;
  slug: string;
  domain: string;
  url?: string;
  description: string;
}

export interface ToolCategory {
  id: string;
  name: string;
  blurb: string;
  /** Compliance or platform-terms caveat shown above the category's tools. */
  note?: string;
  tools: DirectoryTool[];
}

export function findTool(slug: string) {
  for (const category of toolCategories) {
    const tool = category.tools.find((t) => t.slug === slug);
    if (tool) return { tool, category };
  }
  return null;
}

// Shown on /tools as the method block. Bump `lastReviewed` whenever the
// listings are re-checked against vendor sites.
export const directoryMeta = {
  lastReviewed: "2026-11-08",
  criteria: [
    "It does one GTM job well enough that a lean team would pay for it on its own.",
    "It is still sold and supported, with a public site and documentation.",
    "It connects to the rest of the stack through a native integration, an API or a common automation platform.",
  ],
  sources:
    "Descriptions come from each vendor's own site and documentation, checked on the date above. Vendors change features and plans often, so confirm anything that matters on their site before you buy.",
  disclosure:
    "Editorial only. No vendor paid to be listed or reviewed, and no link on this page is an affiliate link.",
};

export const toolCategories: ToolCategory[] = [
  {
    id: "crm",
    name: "CRM and system of record",
    blurb: "Where accounts, contacts and deals live. Everything else writes back here",
    tools: [
      { name: "HubSpot", slug: "hubspot", domain: "hubspot.com", description: "CRM with marketing, sales and service hubs on one database. The usual default for B2B teams from seed to mid-market." },
      { name: "Salesforce", slug: "salesforce", domain: "salesforce.com", description: "Enterprise CRM with the deepest customization and app ecosystem, and the admin overhead that comes with it." },
      { name: "Attio", slug: "attio", domain: "attio.com", description: "Flexible, API-first CRM with custom objects and a data model that bends to the motion instead of the other way round." },
      { name: "Pipedrive", slug: "pipedrive", domain: "pipedrive.com", description: "Pipeline-first CRM built around deal stages. Quick to stand up for small, sales-led teams." },
      { name: "Folk", slug: "folk", domain: "folk.app", description: "Lightweight relationship CRM with LinkedIn capture, suited to agencies, investors and partnership work." },
      { name: "Close", slug: "close", domain: "close.com", description: "CRM with calling, SMS and email sequences built in, made for inside sales teams that live on the phone." },
    ],
  },
  {
    id: "enrichment",
    name: "Data and enrichment",
    blurb: "Turning a domain or a name into a record you can route and message",
    tools: [
      { name: "Clay", slug: "clay", domain: "clay.com", description: "Spreadsheet-style orchestration over dozens of data providers, with AI research columns and waterfall enrichment." },
      { name: "Bitscale", slug: "bitscale", domain: "bitscale.ai", description: "Grid-based enrichment and AI research workspace. What the builds in the Grid Room run on." },
      { name: "Apollo", slug: "apollo", domain: "apollo.io", description: "Contact and company database bundled with sequencing and a dialer. A common first data source." },
      { name: "ZoomInfo", slug: "zoominfo", domain: "zoominfo.com", description: "Enterprise B2B database with deep North American coverage, org charts and intent add-ons." },
      { name: "Clearbit", slug: "clearbit", domain: "clearbit.com", description: "Firmographic enrichment and form shortening, now sold inside HubSpot as Breeze Intelligence." },
      { name: "Cognism", slug: "cognism", domain: "cognism.com", description: "GDPR-focused contact data with strong EMEA coverage and phone-verified mobile numbers." },
      { name: "Lusha", slug: "lusha", domain: "lusha.com", description: "Self-serve contact data with a browser extension, easy to trial and roll out to reps." },
      { name: "LeadIQ", slug: "leadiq", domain: "leadiq.com", description: "Prospecting extension that captures contacts from LinkedIn straight into the CRM or sequencer." },
      { name: "People Data Labs", slug: "peopledatalabs", domain: "peopledatalabs.com", description: "Raw person and company data delivered over API or bulk files, for teams building their own pipelines." },
      { name: "BlitzAPI", slug: "blitzapi", domain: "blitz-api.ai", description: "B2B data API for company and people search, work emails, US phone numbers and job postings, with an MCP server for agent workflows." },
      { name: "Crustdata",slug: "crustdata", domain: "crustdata.com", description: "Real-time company and people data API with headcount, hiring and web-traffic signals." },
      { name: "Ocean.io", slug: "oceanio", domain: "ocean.io", description: "Lookalike account search seeded from a list of your best customers." },
      { name: "Hunter", slug: "hunter", domain: "hunter.io", description: "Email finding and verification by domain, with a clean API and a generous free tier." },
      { name: "Prospeo", slug: "prospeo", domain: "prospeo.io", description: "Email and mobile finder that works from LinkedIn URLs, often used as a waterfall step." },
      { name: "FullEnrich", slug: "fullenrich", domain: "fullenrich.com", description: "Waterfall email and phone enrichment across many providers behind a single credit." },
      { name: "Findymail", slug: "findymail", domain: "findymail.com", description: "Verified work email finder aimed at keeping bounce rates low on cold campaigns." },
      { name: "Dropcontact", slug: "dropcontact", domain: "dropcontact.com", description: "European email enrichment and CRM deduplication that relies on algorithms rather than a stored database." },
      { name: "ContactOut", slug: "contactout", domain: "contactout.com", description: "Personal and work emails plus phone numbers from LinkedIn profiles, popular with recruiters and SDRs." },
    ],
  },
  {
    id: "signals",
    name: "Intent and signals",
    blurb: "Knowing who to contact this week, and why now",
    tools: [
      { name: "6sense", slug: "6sense", domain: "6sense.com", description: "Enterprise ABM platform with account-level intent, buying-stage prediction and ad orchestration." },
      { name: "Demandbase", slug: "demandbase", domain: "demandbase.com", description: "ABM suite that combines intent data, account identification and B2B advertising." },
      { name: "Bombora", slug: "bombora", domain: "bombora.com", description: "Topic-level intent data from a publisher co-op, sold into most of the ABM and data tools above." },
      { name: "RB2B", slug: "rb2b", domain: "rb2b.com", description: "Person-level identification of US website visitors, pushed to Slack or the CRM." },
      { name: "Common Room", slug: "commonroom", domain: "commonroom.io", description: "Collects signals from community, product, social and web activity and ties them to accounts." },
      { name: "Warmly", slug: "warmly", domain: "warmly.ai", description: "Website visitor identification with live chat and automated follow-up on high-intent sessions." },
      { name: "Koala", slug: "koala", domain: "getkoala.com", description: "Product and web intent scoring for PLG teams, showing which accounts are heating up." },
      { name: "Trigify", slug: "trigify", domain: "trigify.io", description: "Tracks LinkedIn engagement and job changes as triggers for outbound." },
      { name: "Unify", slug: "unify", domain: "unifygtm.com", description: "Signal-based outbound platform that watches intent, then enriches and sequences automatically." },
      { name: "Crunchbase", slug: "crunchbase", domain: "crunchbase.com", description: "Funding rounds, acquisitions and leadership changes. The classic trigger for timing a first touch." },
      { name: "G2", slug: "g2", domain: "g2.com", description: "Software review site whose buyer-intent data shows which accounts are researching your category." },
    ],
  },
  {
    id: "cold-email",
    name: "Cold email",
    blurb: "Sending at volume across many inboxes without burning the domain",
    tools: [
      { name: "Smartlead", slug: "smartlead", domain: "smartlead.ai", description: "Cold email with unlimited mailboxes, inbox rotation, warmup and a unified inbox. Built for agencies and high volume." },
      { name: "Instantly", slug: "instantly", domain: "instantly.ai", description: "Cold email sender with warmup and a lead database, known for a quick setup and a simple interface." },
      { name: "Lemlist", slug: "lemlist", domain: "lemlist.com", description: "Personalization-heavy sequences with custom images and video, plus LinkedIn and calling steps." },
      { name: "Reply.io", slug: "replyio", domain: "reply.io", description: "Email, LinkedIn and calling sequences in one tool, with an AI SDR add-on." },
      { name: "Mailshake", slug: "mailshake", domain: "mailshake.com", description: "One of the early cold email tools. Simple sequences and a phone dialer for small teams." },
      { name: "Woodpecker", slug: "woodpecker", domain: "woodpecker.co", description: "Cold email with deliverability safeguards and agency-friendly client workspaces." },
    ],
  },
  {
    id: "deliverability",
    name: "Deliverability and verification",
    blurb: "Domains, inboxes, warmup and list hygiene. The part nobody sees until it breaks",
    tools: [
      { name: "Mailforge", slug: "mailforge", domain: "mailforge.ai", description: "Bulk provisioning of domains and inboxes with DNS records configured for you." },
      { name: "Maildoso", slug: "maildoso", domain: "maildoso.com", description: "Domains, inboxes, DNS setup and warmup sold as one cold-email infrastructure bundle." },
      { name: "MailReach", slug: "mailreach", domain: "mailreach.co", description: "Inbox warmup plus spam tests that show where a message lands before a campaign goes out." },
      { name: "Warmup Inbox", slug: "warmupinbox", domain: "warmupinbox.com", description: "Standalone warmup network for keeping sender reputation healthy." },
      { name: "ZeroBounce", slug: "zerobounce", domain: "zerobounce.net", description: "Email verification and catch-all scoring to clean lists before they are sent." },
      { name: "NeverBounce", slug: "neverbounce", domain: "neverbounce.com", description: "Bulk and real-time email verification with CRM and form integrations." },
      { name: "MillionVerifier", slug: "millionverifier", domain: "millionverifier.com", description: "Low-cost bulk verification, common as the last cleaning step on large lists." },
      { name: "MxToolbox", slug: "mxtoolbox", domain: "mxtoolbox.com", description: "DNS, SPF, DKIM, DMARC and blacklist lookups for diagnosing sending problems." },
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn outreach",
    blurb: "Prospecting and messaging on LinkedIn, from its own Sales Navigator to third-party automation",
    note: "LinkedIn's User Agreement (section 8.2) prohibits bots and other unauthorized automated methods for accessing the site, adding contacts or sending messages, and accounts can be restricted for it. Read the platform terms and the privacy rules that apply to your prospects before you run any tool here other than Sales Navigator.",
    tools: [
      { name: "LinkedIn Sales Navigator", slug: "linkedin", domain: "linkedin.com", url: "https://business.linkedin.com/sales-solutions", description: "LinkedIn's own prospecting tool. Account and lead search, saved lists and job-change alerts." },
      { name: "HeyReach", slug: "heyreach", domain: "heyreach.io", description: "Multi-sender LinkedIn automation with a shared inbox and native Clay and Smartlead integrations." },
      { name: "Expandi", slug: "expandi", domain: "expandi.io", description: "Cloud LinkedIn automation with a dedicated IP per account and conditional sequences." },
      { name: "Dripify", slug: "dripify", domain: "dripify.io", description: "Cloud LinkedIn drip campaigns aimed at solo sellers and small teams." },
      { name: "La Growth Machine", slug: "lagrowthmachine", domain: "lagrowthmachine.com", description: "Multichannel sequences across LinkedIn, email and X, with voice messages on LinkedIn." },
      { name: "Linked Helper", slug: "linkedhelper", domain: "linkedhelper.com", description: "Desktop LinkedIn automation that runs from your own machine instead of the cloud." },
      { name: "Waalaxy", slug: "waalaxy", domain: "waalaxy.com", description: "Browser-based LinkedIn and email prospecting with a simple campaign builder." },
    ],
  },
  {
    id: "engagement",
    name: "Sales engagement",
    blurb: "Sequences, tasks and dialing for SDR and AE teams inside the CRM",
    tools: [
      { name: "Outreach", slug: "outreach", domain: "outreach.io", description: "Enterprise sales engagement with sequences, dialer, deal management and forecasting." },
      { name: "Salesloft", slug: "salesloft", domain: "salesloft.com", description: "Cadences, conversation intelligence and forecasting, with AI that prioritizes rep actions." },
      { name: "Amplemarket", slug: "amplemarket", domain: "amplemarket.com", description: "Contact data, signals and multichannel sequences in one AI-assisted platform." },
      { name: "Klenty", slug: "klenty", domain: "klenty.com", description: "Sales engagement for mid-market teams with CRM-synced cadences and a dialer." },
      { name: "Mixmax", slug: "mixmax", domain: "mixmax.com", description: "Gmail-native sequences, scheduling and email tracking for teams that live in Google Workspace." },
    ],
  },
  {
    id: "calling",
    name: "Dialers and calling",
    blurb: "Getting reps live conversations instead of voicemail",
    tools: [
      { name: "Nooks", slug: "nooks", domain: "nooks.ai", description: "AI parallel dialer with a virtual salesfloor and call coaching." },
      { name: "Orum", slug: "orum", domain: "orum.com", description: "Parallel dialer that filters voicemails and phone trees so reps only hear live answers." },
      { name: "Aircall", slug: "aircall", domain: "aircall.io", description: "Cloud phone system with CRM integrations, call routing and analytics." },
      { name: "Dialpad", slug: "dialpad", domain: "dialpad.com", description: "Business phone and contact center with live transcription and AI summaries." },
      { name: "Kixie", slug: "kixie", domain: "kixie.com", description: "Power dialer and SMS that sits inside HubSpot and Salesforce." },
      { name: "JustCall", slug: "justcall", domain: "justcall.io", description: "Cloud calling and SMS with predictive dialing, built for small sales and support teams." },
    ],
  },
  {
    id: "routing",
    name: "Routing and scheduling",
    blurb: "From form-fill to booked meeting with the right rep",
    tools: [
      { name: "Default", slug: "default", domain: "default.com", description: "Inbound form enrichment, qualification and routing straight into a booked meeting." },
      { name: "LeanData", slug: "leandata", domain: "leandata.com", description: "Lead-to-account matching and visual routing flows, the standard for Salesforce shops." },
      { name: "Chili Piper", slug: "chilipiper", domain: "chilipiper.com", description: "Instant booking from inbound forms, plus handoff scheduling between SDRs and AEs." },
      { name: "RevenueHero", slug: "revenuehero", domain: "revenuehero.io", description: "Inbound routing and scheduling with qualification rules, often weighed against Chili Piper." },
      { name: "Calendly", slug: "calendly", domain: "calendly.com", description: "General-purpose scheduling links with round-robin and routing forms on higher tiers." },
      { name: "Cal.com", slug: "calcom", domain: "cal.com", description: "Open-source scheduling you can self-host or embed and extend through its API." },
    ],
  },
  {
    id: "conversations",
    name: "Call recording and notes",
    blurb: "What was said on the call, captured and pushed to the CRM",
    tools: [
      { name: "Gong", slug: "gong", domain: "gong.io", description: "Conversation intelligence for recording, coaching, deal risk and forecasting." },
      { name: "Fathom", slug: "fathom", domain: "fathom.video", description: "Meeting recorder with instant summaries and CRM sync, with a free plan for individuals." },
      { name: "Avoma", slug: "avoma", domain: "avoma.com", description: "Meeting notes, call scoring and revenue intelligence for mid-market teams." },
      { name: "Granola", slug: "granola", domain: "granola.ai", description: "AI notepad that combines your own notes with the transcript, without a bot joining the call." },
      { name: "Fireflies", slug: "fireflies", domain: "fireflies.ai", description: "Recording, transcription and searchable meeting history across the whole company." },
    ],
  },
  {
    id: "agents",
    name: "AI agents and GTM builders",
    blurb: "Agents that research, write and act on accounts with less hand-holding",
    tools: [
      { name: "11x", slug: "11x", domain: "11x.ai", description: "Autonomous AI SDR and phone agents that prospect, write and follow up." },
      { name: "Artisan", slug: "artisan", domain: "artisan.co", description: "AI SDR agent bundled with its own B2B data and sending infrastructure." },
      { name: "Regie.ai", slug: "regieai", domain: "regie.ai", description: "AI prospecting agents and content generation that plug into existing sales engagement tools." },
      { name: "AiSDR", slug: "aisdr", domain: "aisdr.com", description: "AI SDR focused on inbound and outbound email for smaller teams." },
      { name: "Cargo", slug: "cargo", domain: "getcargo.io", description: "GTM orchestration with AI agents for enrichment, scoring and routing over your own data." },
      { name: "Octave", slug: "octave", domain: "octavehq.com", description: "Keeps ICP, personas and messaging in one place so agents and reps write from the same source." },
      { name: "Relevance AI", slug: "relevanceai", domain: "relevanceai.com", description: "Platform for building teams of AI agents with tools, triggers and approvals." },
      { name: "Lindy", slug: "lindy", domain: "lindy.ai", description: "No-code AI assistants for inbox, meetings and simple GTM workflows." },
      { name: "treg", slug: "treg", domain: "treg.to", description: "One API key and pay-per-call billing for thousands of data endpoints (SEO, enrichment, signals, ads) that coding agents can call directly." },
    ],
  },
  {
    id: "automation",
    name: "Workflow automation",
    blurb: "The connective tissue between every other category on this page",
    tools: [
      { name: "n8n", slug: "n8n", domain: "n8n.io", description: "Source-available, self-hostable automation with code nodes and AI agent steps." },
      { name: "Make", slug: "make", domain: "make.com", description: "Visual scenario builder with routers, iterators and cheaper operations than most rivals." },
      { name: "Zapier", slug: "zapier", domain: "zapier.com", description: "The largest app integration catalog. Fastest way to connect two SaaS tools." },
      { name: "Workato", slug: "workato", domain: "workato.com", description: "Enterprise integration and automation with governance, audit trails and IT controls." },
      { name: "Tray.ai", slug: "trayai", domain: "tray.ai", description: "Enterprise iPaaS for technical ops teams, with an AI agent layer on top." },
      { name: "Pipedream", slug: "pipedream", domain: "pipedream.com", description: "Developer-first workflows where any step can be Node or Python." },
      { name: "Bardeen", slug: "bardeen", domain: "bardeen.ai", description: "Browser automation for scraping and pushing data from the page you are on." },
    ],
  },
  {
    id: "scraping",
    name: "Scraping and list building",
    blurb: "Lists the databases don't have",
    note: "Scraping can break a site's terms of service, and collecting personal data brings duties under GDPR, CCPA and similar laws. Check both for every source before you build a list from it.",
    tools: [
      { name: "PhantomBuster", slug: "phantombuster", domain: "phantombuster.com", description: "Prebuilt automations for extracting leads from LinkedIn, Google Maps and other sites." },
      { name: "Apify", slug: "apify", domain: "apify.com", description: "Marketplace of ready-made scrapers plus a platform for running your own at scale." },
      { name: "Firecrawl", slug: "firecrawl", domain: "firecrawl.dev", description: "Turns any website into clean markdown or structured data through an API, built with LLMs in mind." },
      { name: "Browse AI", slug: "browseai", domain: "browse.ai", description: "Point-and-click scraping robots that monitor pages and export to sheets." },
      { name: "TexAu", slug: "texau", domain: "texau.com", description: "LinkedIn and web scraping with chained automations and enrichment steps." },
      { name: "BuiltWith", slug: "builtwith", domain: "builtwith.com", description: "Technographic lookup showing which tools a website runs, for building lists by tech stack." },
    ],
  },
  {
    id: "ai-models",
    name: "AI models",
    blurb: "The reasoning layer behind research columns, scoring and copy",
    tools: [
      { name: "Claude", slug: "claude", domain: "anthropic.com", url: "https://claude.ai", description: "Anthropic's models and assistant, with Projects, Skills and MCP connectors to outside tools." },
      { name: "ChatGPT", slug: "openai", domain: "openai.com", url: "https://chatgpt.com", description: "OpenAI's assistant and API, the default model behind many enrichment and writing tools." },
      { name: "Gemini", slug: "gemini", domain: "gemini.google.com", description: "Google's models and assistant, wired into Workspace and Google Cloud." },
      { name: "Perplexity", slug: "perplexity", domain: "perplexity.ai", description: "Search-first answer engine with citations, handy for quick account research." },
    ],
  },
  {
    id: "ai-coding",
    name: "AI coding and app builders",
    blurb: "Where the logic gets too specific for a no-code tool",
    tools: [
      { name: "Claude Code", slug: "claudecode", domain: "claude.com", url: "https://claude.com/product/claude-code", description: "Anthropic's agentic coding tool for the terminal and IDE." },
      { name: "Cursor", slug: "cursor", domain: "cursor.com", description: "AI-first code editor forked from VS Code, with agent and tab-completion modes." },
      { name: "Replit", slug: "replit", domain: "replit.com", description: "Browser IDE with an agent that builds and deploys small apps end to end." },
      { name: "Lovable", slug: "lovable", domain: "lovable.dev", description: "Prompt-to-app builder for full-stack web apps, backed by Supabase." },
      { name: "v0", slug: "v0", domain: "v0.app", description: "Vercel's generator for React and Next.js interfaces from prompts or screenshots." },
      { name: "Bolt", slug: "bolt", domain: "bolt.new", description: "StackBlitz's in-browser app builder for fast prototypes." },
    ],
  },
  {
    id: "data",
    name: "Warehouse and analytics",
    blurb: "Attribution and pipeline numbers that survive a board meeting",
    tools: [
      { name: "BigQuery", slug: "bigquery", domain: "cloud.google.com", url: "https://cloud.google.com/bigquery", description: "Google's serverless data warehouse, a natural home for GA4 and ad data." },
      { name: "Snowflake", slug: "snowflake", domain: "snowflake.com", description: "Cloud data warehouse with data sharing and a large partner ecosystem." },
      { name: "Databricks", slug: "databricks", domain: "databricks.com", description: "Lakehouse platform for data engineering, analytics and ML in one place." },
      { name: "Supabase", slug: "supabase", domain: "supabase.com", description: "Postgres with auth, storage and APIs. A quick backend for internal GTM tools." },
      { name: "Hightouch", slug: "hightouch", domain: "hightouch.com", description: "Reverse ETL that syncs warehouse models into CRM, ad and email tools." },
      { name: "Census", slug: "census", domain: "getcensus.com", description: "Reverse ETL and audience builder, now part of Fivetran." },
      { name: "Hex", slug: "hex", domain: "hex.tech", description: "Collaborative notebooks mixing SQL, Python and charts into shareable apps." },
      { name: "Metabase", slug: "metabase", domain: "metabase.com", description: "Open-source BI with a question builder non-analysts can use." },
      { name: "Equals", slug: "equals", domain: "equals.com", description: "Spreadsheet connected live to your database and SaaS tools, for GTM reporting." },
    ],
  },
  {
    id: "web",
    name: "Forms and web",
    blurb: "Capture points on the site that feed routing and enrichment",
    tools: [
      { name: "Webflow", slug: "webflow", domain: "webflow.com", description: "Visual site builder and CMS that marketing teams can run without engineering." },
      { name: "Framer", slug: "framer", domain: "framer.com", description: "Design-led site builder with fast publishing and built-in CMS and forms." },
      { name: "Typeform", slug: "typeform", domain: "typeform.com", description: "One-question-at-a-time forms and quizzes with logic jumps." },
      { name: "Tally", slug: "tally", domain: "tally.so", description: "Document-style form builder with a free plan that covers most needs." },
      { name: "Fillout", slug: "fillout", domain: "fillout.com", description: "Forms with conditional logic, scheduling and direct writes to CRMs and databases." },
    ],
  },
  {
    id: "customer",
    name: "Customer success and support",
    blurb: "Keeping and expanding the accounts outbound worked to win",
    tools: [
      { name: "Intercom", slug: "intercom", domain: "intercom.com", description: "Chat, help desk and the Fin AI agent for support and onboarding." },
      { name: "Pylon", slug: "pylon", domain: "usepylon.com", description: "B2B support built around shared Slack and Teams channels with customers." },
      { name: "Front", slug: "front", domain: "front.com", description: "Shared inbox for email-heavy customer and account teams." },
      { name: "Vitally", slug: "vitally", domain: "vitally.io", description: "Customer success platform with health scores, playbooks and shared docs." },
      { name: "ChurnZero", slug: "churnzero", domain: "churnzero.com", description: "Customer success platform for tracking product usage, renewals and churn risk." },
      { name: "Userflow", slug: "userflow", domain: "userflow.com", description: "In-app onboarding flows, checklists and tooltips without engineering time." },
    ],
  },
  {
    id: "enablement",
    name: "Enablement and content",
    blurb: "What reps send and what they learn from",
    tools: [
      { name: "Highspot", slug: "highspot", domain: "highspot.com", description: "Sales content management, guidance and training for larger sales orgs." },
      { name: "Showpad", slug: "showpad", domain: "showpad.com", description: "Enablement platform with buyer-facing content rooms and engagement tracking." },
      { name: "Loom", slug: "loom", domain: "loom.com", description: "Async screen recordings, widely used for personalized prospecting videos." },
      { name: "Gamma", slug: "gamma", domain: "gamma.app", description: "AI deck and one-pager builder for quick prospect-specific collateral." },
      { name: "Pitch", slug: "pitch", domain: "pitch.com", description: "Collaborative presentation software with shared templates and analytics." },
      { name: "Notion", slug: "notion", domain: "notion.so", description: "Docs and wikis where playbooks, ICP notes and process documentation live." },
    ],
  },
];
