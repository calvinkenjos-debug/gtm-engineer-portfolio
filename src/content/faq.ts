// What a buyer needs settled before giving a stranger access to their CRM.
// Each answer stands on its own, because search and answer engines lift them
// out of the page. Only promise what Joseph has agreed to do.

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What does the audit cost?",
    answer:
      "It depends on how many tools and pipelines I have to go through. We agree on the scope in the first call, then you get one fixed price in writing. Work starts only after you've said yes to it.",
  },
  {
    question: "What access do you need to our CRM?",
    answer:
      "Read-only access is enough for the audit. If you hire me to fix something afterwards, we agree on what I can edit before I touch it. You can remove my access at any time.",
  },
  {
    question: "What if you break something?",
    answer:
      "I can't change anything during an audit, because I only have read access. When I build, I run dummy leads down every path before a real one goes through, and I write down how to switch each new rule off.",
  },
  {
    question: "Is it only you? Do you have the time?",
    answer:
      "It's only me. You talk to me and I do the work. I'm based in India, so on the first call I'll tell you which hours I have, where they overlap with yours, and the date I can start.",
  },
  {
    question: "Can I see results from other clients?",
    answer:
      "I don't have client case studies on this site yet. You can read a full sample audit of an invented company, and the Grid Room has two videos of me walking through systems I built.",
  },
  {
    question: "Do I have to hire you for the fixes?",
    answer:
      "No. The report is yours, and it has enough detail for your own team or another contractor to do the work. If you'd like me to do it, we scope that separately.",
  },
  {
    question: "Is my company the right size for this?",
    answer:
      "It fits best when a few reps share inbound leads and nobody looks after the CRM full time. If the founder still does all the selling, you probably need a good first list more than an audit. If you have a RevOps team, I can take one specific piece off their plate.",
  },
  {
    question: "What does a GTM engineer do?",
    answer:
      "A GTM engineer builds the systems between marketing, sales and the CRM. That covers lead routing, data enrichment, outbound automation and reporting. I design the rules and build them too.",
  },
];
