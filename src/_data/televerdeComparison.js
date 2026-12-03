const sources = {
  pricing: { name: "CallTeam’s pricing and included services", url: "https://www.callteam.ca/pricing/" },
  saas: { name: "CallTeam’s SaaS appointment-setting case study", url: "https://www.callteam.ca/case-studies/saas-demo-appointment-setting/" },
  bellwether: { name: "CallTeam’s Bellwether Technologies case study", url: "https://www.callteam.ca/case-studies/bellwether-technologies-outbound-client-acquisition/" },
  televerde: { name: "Televerde’s pipeline services and quote policy", url: "https://televerde.com/solutions/pipeline-revenue-growth/" },
  memoryBlue: { name: "memoryBlue’s SDR pricing and data terms", url: "https://memoryblue.com/services/sales/sdr-services/" }
};

module.exports = {
  checked: "December 3, 2026",
  sources: Object.values(sources),
  rows: [
    {
      agency: "CallTeam",
      price: "From US$4,000 per month for a campaign-ready team. Three months at that rate is US$12,000 before extras.",
      scope: "You supply the target accounts. We run the calls, qualify buyers, confirm meetings and update your CRM. New data and extra calling capacity are quoted separately."
    },
    {
      agency: "Televerde",
      price: "Custom quote by campaign scope. Its pipeline services page gives no starting monthly fee.",
      scope: "Televerde defines a qualified lead by criteria such as need, budget and authority. If your goal is an attended meeting, ask who books it, confirms it and follows up on a no-show."
    },
    {
      agency: "memoryBlue",
      price: "Custom pricing by team size, market and scope. Its SDR page gives no starting monthly fee.",
      scope: "Reps can use your CRM or theirs. If they use theirs, data transfer depends on the agreement. Specify which contact records and call notes you can keep."
    }
  ],
  quoteQuestions: [
    "What is the total fee for three months with our existing account list?",
    "Which costs change if we need new data, more callers or a second market?",
    "What must a buyer confirm before a meeting counts as qualified?",
    "Who confirms attendance and rebooks a buyer who misses the meeting?",
    "Which call notes and contact records stay in our CRM when the campaign ends?"
  ],
  faq: [
    { q: "Can I compare the three agencies on price before a sales call?", a: "CallTeam publishes a starting rate of US$4,000 a month. Televerde and memoryBlue quote by scope. To compare totals, give each agency the same account list, calling period and definition of a qualified meeting." },
    { q: "Does CallTeam charge per appointment?", a: "CallTeam charges a monthly campaign fee. It covers qualification, scheduling, confirmation and follow-up. Dividing your campaign spend by accepted meetings gives you a cost per result." },
    { q: "Can CallTeam work a lead list we already own?", a: "Yes. Bring your target accounts, buyer roles and an established offer. The starting scope assumes CRM and calendar access and a salesperson who can take the meetings." },
    { q: "What happens when a buyer misses a CallTeam meeting?", a: "CallTeam follows up and works to reschedule. Your team can track the booking separately from a meeting the buyer attended and sales accepted." }
  ]
};
