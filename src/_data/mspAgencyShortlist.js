'use strict';
// Verified against the linked offers on 2026-12-24. Follow-up questions are ours.
const callbox = require('./callboxRate');
module.exports = {
  providers: [
    {
      id: 'callteam', group: 'phone', name: 'CallTeam', url: '/services/msp-lead-generation/',
      work: 'Live calls, voicemail drops, renewal callbacks, CRM notes and weekly reports', fee: 'From US$4,000/month with your list', term: 'Most campaigns start at 3 months.',
      rule: 'We book when a qualified buyer agrees on a time and topic. We track callbacks separately.',
      focus: 'CallTeam schedules the June call and records who owns it. If the campaign ends first, ask for the open callbacks in your final report.',
      ask: 'Who will call in June if our campaign ends in May?',
      sources: [['MSP service','/services/msp-lead-generation/'],['Pricing','/pricing/']]
    },
    {
      id: 'managed-sales-pros', group: 'phone', name: 'Managed Sales Pros', url: 'https://www.managedsalespros.com/msp-sales-appointments-managed-sales-pros/',
      work: 'Phone prospecting for IT providers', fee: 'Monthly quote', term: 'Initial term of 120 days.',
      rule: 'Books MSP appointments. Ask what qualifies and how the team handles missed meetings.',
      focus: 'A 120-day term can cover both calls. Get the weekly calling hours, territory and exact end date in writing.',
      ask: 'Does the initial term include another call to this account in June?',
      sources: [['Calling and initial term','https://www.managedsalespros.com/msp-sales-appointments-managed-sales-pros/']]
    },
    {
      id: 'levante-leads', group: 'held', name: 'Levante Leads', url: 'https://www.levanteleads.com/outbound-appointment-setting-for-msps',
      work: 'Cold email and reply handling', fee: 'Quote per qualified meeting held', term: 'No monthly retainer.',
      rule: 'A decision-maker from a company that fits your criteria must attend. No charge for a no-show.',
      focus: 'Levante charges for attendance. A request to reconnect in June carries no meeting fee. Check whether your territory is available.',
      ask: 'Who keeps the reply and contacts the buyer again in June?',
      sources: [['Billing rules','https://www.levanteleads.com/outbound-appointment-setting-for-msps'],['Territories','https://www.levanteleads.com/']]
    },
    {
      id:'callbox', group:'multi', name:'Callbox',url:'https://www.callboxinc.com/industries-we-serve/it-managed-services-lead-generation/',
      work:'Calls, email and social outreach', fee:'From '+callbox.label+'/month', term:'Most programs run at least 6 months.',
      rule:'Sets IT appointments. Confirm the buyer roles, meeting criteria and rebooking terms.',
      focus:'Assign the June call to one person. Ask whether the team can pause email and social outreach until then.',
      ask:'Will my team see the agreed callback date across all channels?',
      sources:[['IT services','https://www.callboxinc.com/industries-we-serve/it-managed-services-lead-generation/'],['Price','https://www.callboxinc.com/faqs/lead-pricing/'],['Term','https://www.callboxinc.com/faqs/minimum-contract-length/']]
    },
    {
      id:'marketopia', group:'multi', name:'Marketopia',url:'https://www.marketopia.com/msp/',
      work:'MSP marketing and sales development', fee:'Sales rep packages from $2,999/month', term:'12-month base rate. Shorter terms cost more.',
      rule:'A separate fixed package covers two held appointments a month. Confirm which offer you’re buying.',
      focus:'Marketopia adds 12% for six months or 25% for three months on its rep plans. Confirm where the caller works and when the term ends.',
      ask:'Does this price buy rep time or a fixed number of held appointments?',
      sources:[['Packages and terms','https://www.marketopia.com/msp/']]
    }
  ],
  checklist:[
    'Which ZIP codes, company sizes and IT buyers will you cover?',
    'What does the full term cost with list research, setup and follow-up?',
    'Who calls the buyer in June before the September renewal?',
    'What counts as a meeting and what happens if the buyer misses it?',
    'Can we keep the account history and all open callbacks when the campaign ends?'
  ]
};
