// A complete audit of an invented company. Every figure here is made up and
// has to stay labelled as a sample wherever it is shown. The numbers must add
// up: 305 demo requests over 5 names in the rotation is 61 each.

export interface Finding {
  title: string;
  /** One line for the home page preview. */
  short: string;
  happening: string;
  evidence: string;
  fix: string;
  effort: string;
  check: string;
}

export const sampleAudit = {
  company: "Oakhollow",
  label: "Sample audit of an invented company",
  about:
    "Oakhollow is a made-up software company with 22 people and four account executives. It runs on HubSpot, Apollo, Zapier and Smartlead. Its problems are the ordinary ones.",
  period: "1 September to 30 November",
  summary: [
    "Oakhollow took in 412 leads over these three months, and 305 of them asked for a demo. One in five of those demo requests went to Dave, who left in March. Nobody has contacted 44 of them.",
    "That comes from a single setting, and it takes half a day to fix. Start there. The other five problems are real, but none of them loses leads this quickly.",
  ],
  path: [
    { step: "Someone fills in the demo form", note: "HubSpot creates a contact. On some forms, an old Zapier zap creates it a second time." },
    { step: "Apollo fills in the company details", note: "It also replaces whatever a rep had already typed." },
    { step: "The lead gets one score out of 100", note: "Company fit and recent activity are added together." },
    { step: "Round robin picks an owner", note: "There are five names in the rotation. Four of them work here." },
    { step: "The owner gets an email", note: "If the owner has left, nobody else is told." },
  ],
  findings: [
    {
      title: "Dave left in March and still gets one lead in five",
      short: "61 of 305 demo requests went to a rep who no longer works there. 44 were never contacted.",
      happening:
        "Dave's HubSpot user was never removed from the round robin. New demo requests still take turns between five people, and one of them is gone.",
      evidence:
        "61 of the 305 demo requests are owned by Dave. Colleagues noticed and picked up 17. The other 44 have no call, email or note from anyone.",
      fix: "Take Dave out of the rotation, name a fallback owner, and alert the sales lead whenever a lead lands on an inactive user. Then share out the 44 by hand, newest first.",
      effort: "Half a day",
      check: "A weekly count of open leads owned by inactive users. It should stay at zero.",
    },
    {
      title: "Customers get treated like strangers",
      short: "23 demo requests came from existing customers. 19 went to someone who didn't own the account.",
      happening: "Nothing checks whether the company is already a customer before the round robin assigns the lead.",
      evidence:
        "23 of the 305 demo requests came from a customer's email domain. Four reached the account owner by luck. 19 went to another rep.",
      fix: "Match the email domain to existing companies first. If there's a customer, the lead goes to the account owner. If two accounts match, a person decides.",
      effort: "One day",
      check: "Send five test leads from customer domains. All five should reach the right owner.",
    },
    {
      title: "Apollo overwrites the phone numbers reps have fixed",
      short: "11 of 50 corrected numbers were replaced within a week, so reps stopped correcting them.",
      happening: "The enrichment sync updates every field it has a value for, including the ones a rep has already corrected.",
      evidence: "I took 50 contacts where a rep had edited the phone number. In 11 of them, Apollo had replaced it within a week.",
      fix: "Let Apollo fill blank fields only. Keep its version in a separate field so a rep can compare the two.",
      effort: "Half a day",
      check: "Repeat the 50-contact check after two weeks.",
    },
    {
      title: "One score hides two different answers",
      short: "8 of the 20 highest-scoring leads were students or vendors.",
      happening:
        "Fit and activity are added into one number. A student who reads every blog post can outrank a perfect company that visited once.",
      evidence: "I read the 20 highest-scoring leads one by one. Eight were students or vendors.",
      fix: "Split it into a fit score and an activity score. Only leads that pass both go straight to a rep.",
      effort: "Two days",
      check: "Read the top 20 again a month later and count how many a rep would want to call.",
    },
    {
      title: "Nobody knows where 96 leads came from",
      short: "The source is blank on 96 of 412 leads, so the channel report is partly a guess.",
      happening: "Two older forms don't record the page or campaign that sent the visitor.",
      evidence: "96 of the 412 leads have no source. All of them came through those two forms.",
      fix: "Add the missing hidden fields to both forms. Mark the old blanks as unknown so they stop being counted as direct traffic.",
      effort: "Half a day",
      check: "No new leads with a blank source after the change.",
    },
    {
      title: "Two automations create the same person twice",
      short: "38 people exist twice, each with half the history.",
      happening: "HubSpot's own form creates the contact. On some forms, a zap from an earlier setup creates it again with a slightly different name.",
      evidence: "38 pairs of contacts share an email domain, a name and a creation time within the same minute.",
      fix: "Turn off the old zap. Merge the 38 pairs by hand, because some have open deals.",
      effort: "Half a day",
      check: "No new pairs a week after the zap is off.",
    },
  ] as Finding[],
  leaveAlone: [
    { item: "Buying a second enrichment tool", why: "Apollo's data is fine. The sync setting is what damages it." },
    { item: "Moving to Salesforce", why: "All six problems would move with you." },
    { item: "Rebuilding the pipeline stages", why: "The four reps use them the same way, so they work." },
  ],
} as const;
