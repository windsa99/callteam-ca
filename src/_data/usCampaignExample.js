const fs = require("node:fs");
const path = require("node:path");

module.exports = {
  branches: [
    {
      id: "existing-system",
      label: "We already have software",
      title: "Find out what happens outside the ERP.",
      response: "Our ERP handles approvals for all three branches.",
      reply: "A supplier calls about an unpaid invoice. Can you see who has it, or do you have to call the branch?",
      next: "The controller says the approver is visible and the process works. Thank them and close the sequence.",
      handoff: { status: "No meeting." }
    },
    {
      id: "send-info",
      label: "Send me some information",
      title: "Agree on what to send.",
      response: "I’m heading into a meeting. Can you email me something?",
      reply: "Would a sample approval workflow help? I can send one today. Could I call Wednesday to see if it fits?",
      next: "The controller agrees to one follow-up call on Wednesday, October 21, 2026, at 10:00 a.m. Chicago time. Send the example and log the callback.",
      handoff: { status: "Follow-up agreed." }
    },
    {
      id: "relevant-problem",
      label: "That is a problem for us",
      title: "Book around the approval delay.",
      response: "We enter invoices in the ERP, but approvals come back by email. My team chases branch managers to find out who signed off.",
      reply: "Let’s walk through one invoice from entry to sign-off. Would Tuesday at 10:30 Chicago time work for a 20-minute review?",
      next: "The controller accepts the time. Confirm where to send the invitation. Log the booking now and record attendance after the meeting.",
      handoff: {
        status: "Qualified meeting booked.",
        role: "Controller for three US distribution branches. Final purchasing authority is unconfirmed.",
        reason: "Approvals come back by email. Finance wants to see who has an invoice without calling each branch.",
        timing: "Tuesday, October 20, 2026, 10:30–10:50 a.m. in Chicago (CDT), 11:30–11:50 a.m. in New York (EDT).",
        unknowns: "ERP product, integration requirements, invoice volume, budget, and buying timetable.",
        nextStep: "The SDR sends the invite. The account executive traces one invoice with the controller and records the next step they agree on."
      }
    }
  ],
  faqs: [
    { q: "What does an outsourced lead generation team handle?", a: "CallTeam researches accounts, calls buyers, follows up, and books qualified meetings. Your account executive handles discovery, pricing, and proposals." },
    { q: "Can we use our existing US prospect list?", a: "Yes. Flag customers, open opportunities, and opt-outs first. Then fill in missing buyer names and contact details." },
    { q: "Which time zone should appear in the invitation?", a: "Use the buyer’s local time and include the date. If you’re in different time zones, confirm both times on the call." },
    { q: "What if the controller needs purchasing approval?", a: "The controller can book a workflow review. Ask who can approve spending and what they need to see. Add that to the CRM note." },
    { q: "Does a callback count as a booked sales meeting?", a: "No. Log it as follow-up. Count a sales meeting when the buyer agrees on a time and a purpose for speaking with sales." },
    { q: "What does CallTeam charge for a US campaign?", a: "Managed programs start at US$4,000 per month. That assumes an established offer, a defined market, and accounts ready to call. We quote new prospect data, additional markets, and extra calling capacity separately." },
    { q: "Who should review the first batch of meetings?", a: "The caller and the account executive. After a meeting, compare the call notes with what the buyer said. Record the next step they agreed on." },
    { q: "What should we ask an appointment setting provider for?", a: "Ask for a sample CRM handoff and a definition of a qualified meeting. Check how the provider counts no-shows and reschedules. Ask who handles follow-up and what list building costs." }
  ],
  briefText: fs.readFileSync(path.join(__dirname, "../assets/downloads/us-b2b-campaign-example.txt"), "utf8")
};
