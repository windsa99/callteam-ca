// Full-page copy for the first ten script pages. The rest use the existing layout.
const us = '/resources/b2b-cold-calling-report/';
const client = '/resources/cold-call-to-signed-client-study/';
const ca = '/resources/canadian-b2b-cold-calling-report/';
module.exports = {
'CT-R023': {
  title:'3PL Cold Call Script for Ecommerce Fulfillment',
  description:'Call a brand that already uses a 3PL. Ask about the last shipping backlog, handle the existing provider objection and discuss backup capacity.',
  lead:'Call the person who manages online orders. Find out what happens when a big promotion hits.',
  question:'When orders jump during a sale, how do you keep shipments on time?',
  audience:['A 3PL sales rep','The person who runs ecommerce fulfillment','A look at one busy week before the next promotion'],
  service:['freight-broker-lead-generation','Find shippers for your 3PL','CallTeam contacts shipping and operations teams to find out when they need another provider.'],
  evidence:[client,'From first call to signed client','CallTeam’s U.S. study tracked 10 calls marked booked, eight meetings held and four quotes. One customer signed.','For a 3PL, record whether the buyer actually sent order volumes for a quote.'],
  reply:'We already have a 3PL.', follow:'Makes sense. During your last sale, did they ship everything by the cutoff?',
  dialogue:`Buyer: We already have a 3PL.
You: Makes sense. During your last sale, did they ship everything by the cutoff?

Buyer: Most of it. Monday was rough.
You: What was still waiting on Tuesday?

Buyer: The bundles. We had to pack those separately.
You: How many bundles did you have left?

Buyer: Around 400.
You: Would you consider a second warehouse just for those orders?

[If yes]
You: Could we spend ten minutes looking at last Monday’s order count and the cutoff for your next sale? I can check what we could realistically handle.

[If everything shipped on time]
You: Sounds like you’ve got it covered. Thanks for taking my call.`,
  questions:['What was still waiting after the shipping cutoff?','How many orders needed extra handling?','When is your next promotion?','Can you use a second warehouse for those orders?'],
  bridge:'If it’s just the bundles, we can look at those separately and leave the rest with your warehouse.',
  ask:'Could we spend ten minutes looking at the order count and the shipping cutoff for your next sale?',
  why:'One late shipment gives you something specific to discuss. The buyer can tell you whether an extra warehouse would help or just complicate things.'
},
'CT-R065': {
  title:'Construction Staffing Cold Call Script for Contractors',
  description:'Ask a contractor which trade is hard to staff, when the crew needs to start and what the site requires. Includes a reply to “We already use an agency.”',
  lead:'Find out which crew the contractor still needs and when work starts.',
  question:'On your next job, which trade are you still trying to line up?',
  audience:['A construction staffing rep','A contractor, site manager or hiring lead','A brief call to confirm one crew requirement'],
  service:['staffing-agency-lead-generation','Reach employers hiring skilled trades','CallTeam calls contractors in your territory and checks whether they can use outside recruiters.'],
  evidence:[us,'What happened after a missed call','In CallTeam’s U.S. study, 42 of 201 booking calls followed an unanswered call to the same prospect and number.','If a site manager misses your call, check the project start date before deciding when to try again.'],
  reply:'We already use staffing agencies.',follow:'Are they covering every trade on this job, or is there still a gap?',
  dialogue:`Contractor: We already use staffing agencies.
You: Are they covering every trade on this job, or is there still a gap?

Contractor: We’re short two electricians.
You: Which site are they going to?

Contractor: The north site. We need them Monday.
You: What do they need before they can start?

Contractor: Journeyperson tickets and a site orientation.
You: Can you bring in a new agency, or do we need approval first?

[If another agency can help]
You: Could we take ten minutes with the site lead today to confirm the shift and the orientation time? I’ll check availability before I promise anyone.

[If the vendor list is closed]
You: Understood. When do you next review that list?`,
  questions:['Which trade do you need, and how many people?','Where is the job and when does the first shift start?','Which tickets and site approvals are required?','Who can approve another staffing agency?'],
  bridge:'I can check who has the right tickets and can make that start date.',
  ask:'Could we take ten minutes with the site lead to confirm the shift and orientation time?',
  why:'The contractor can describe a real opening in a few words. You can then check the date, qualifications and hiring rules before offering anyone.'
},
'CT-R001': {
  title:'Cloud Migration Cold Call Script for CIOs',
  description:'Call a CIO about a cloud migration. Ask which workload might move first, handle “We’re not ready” and agree on a cost or downtime review.',
  lead:'Find out whether a hosting renewal gives the IT team a reason to consider a move.',
  question:'Are you looking at moving anything to the cloud before your next hosting renewal?',
  audience:['A cloud services rep','A CIO or IT director','A short review of one workload and the risk of moving it'],
  service:['msp-lead-generation','Plan outreach for managed IT services','CallTeam finds IT buyers and checks which projects sit outside their current support agreements.'],
  evidence:['/case-studies/it-disaster-recovery-appointment-setting/','IT disaster recovery case study','In a separate disaster recovery campaign, CallTeam booked 22 meetings over six months.','For a migration call, ask which system the business can least afford to interrupt.'],
  reply:'We’re not ready to migrate.',follow:'When does your hosting contract come up for renewal?',
  dialogue:`CIO: We’re not ready to migrate.
You: When does your hosting contract come up for renewal?

CIO: Next year.
You: When do you have to decide whether to renew?

CIO: By September.
You: Which system would be hardest to move before then?

CIO: Order processing. We can’t take it down during the day.
You: Who would need to weigh in on the downtime?

[If they’re comparing options]
You: Would it help to spend fifteen minutes with our cloud lead comparing the renewal cost with the work involved in moving that system?

[If they’ve decided to renew]
You: That answers my question. Thanks for your time.`,
  questions:['When do you have to decide whether to renew?','Which workload would be hardest to move?','How much downtime can the business tolerate?','Who needs to sign off on the cost and timing?'],
  bridge:'We can compare what it costs to keep that system where it is with the work involved in moving it.',
  ask:'Would a fifteen-minute review of that one workload help before your renewal decision?',
  why:'A renewal date gives the CIO a reason to compare costs. A specific workload gives the IT team a concrete way to assess downtime.'
},
'CT-R003': {
  title:'Cybersecurity Cold Call Script for Selling Risk Assessments',
  description:'Cold calling a CISO who already has an MSP? Ask when the last independent review took place and what the next assessment needs to cover.',
  lead:'Find out who reviews the work of the team that manages security day to day.',
  question:'When was the last time you had an independent security review?',
  audience:['A cybersecurity sales rep','A CISO or IT director','A brief call about the scope of an upcoming review'],
  service:['cybersecurity-lead-generation','Reach cybersecurity buyers','CallTeam contacts security leaders and checks the timing and purpose of their next review.'],
  evidence:['/case-studies/manufacturing-cybersecurity-appointment-setting/','Manufacturing cybersecurity case study','A separate CallTeam campaign for a cybersecurity firm booked nine appointments and identified three sales opportunities.','The team asked about production downtime and recovery. Choose a business concern your buyer owns.'],
  reply:'Our MSP handles security.',follow:'Does your provider do the review too, or do you bring in someone else?',
  dialogue:`IT director: Our MSP handles security.
You: Does your provider do the review too, or do you bring in someone else?

IT director: A separate firm does that once a year.
You: Is there anything you want the next review to cover that the last one left out?

IT director: Our insurer has a few new requirements.
You: When do you need to respond?

IT director: Before we renew in June.
You: Would fifteen minutes with our assessment lead help you work out which items your current review already covers?

[If the current firm has it covered]
You: Sounds like you’re set for the renewal. Thanks for explaining how you handle it.`,
  questions:['Who carries out the independent review?','What has changed since the last one?','When does the insurer or customer need an answer?','Would a second opinion help with anything still unresolved?'],
  bridge:'We can look at what the insurer has asked for and where the current review already answers it.',
  ask:'Would fifteen minutes with our assessment lead help you decide whether you need a second opinion?',
  why:'An existing provider may already cover everything. The question gives the buyer room to explain what, if anything, is still open.'
},
'CT-R101': {
  keyLine:'When they’re both out, can the branch use someone else?',
  reason:'This tells you whether the buyer can actually try a new supplier. A request for contact details can stay an email.',
  title:'B2B Appointment Setting Script to Book a First Meeting',
  description:'Call a purchasing manager about a missing part. See how to respond to “Send me an email” and ask for a ten-minute meeting with a parts specialist.',
  lead:'You supply hard-to-find parts. Ask who buys them before you ask for a meeting.',
  question:'When a part is out of stock, are you the one who tracks it down?',
  service:['industrial-appointment-setting','Book meetings with industrial buyers','CallTeam reaches purchasing teams at U.S. manufacturers and distributors and checks what they need before arranging a call.'],
  quote:true,
  evidence:[us,'How many dials led to a booking?','Six CallTeam reps logged 201 bookings across 24,901 U.S. calls, about 124 dials per booking.','The study counted booking calls. Confirm attendance separately before counting a meeting as held.'],
  changes:[['Do you look after purchasing for the branch?','When a part is out of stock, are you the one who tracks it down?'],['Curious to ask, when a customer needs a part you don’t have, how do you find it today?','Where do you usually look first?']]
},
'CT-R102': {
  keyLine:'Are you still taking applications?',
  reason:'A live posting can outlast a hiring decision. Confirm the vacancy before making a case for another agency.',
  title:'IT Staffing Cold Call Script for Contract Roles',
  description:'Call a hiring manager about an open IT contract. Confirm the first week’s work, ask about approved agencies and book a ten-minute intake call.',
  lead:'Start with a real vacancy. Check who owns the hire before you offer to send résumés.',
  question:'I saw your posting for a contract network administrator in [City]. Are you the hiring manager?',
  service:['staffing-agency-lead-generation','Find employers for your staffing agency','CallTeam reaches hiring managers, checks whether they can use an agency and confirms which roles are open.'],
  evidence:[us+'#follow-up-chart','Following up after no answer','In CallTeam’s U.S. study, 42 of 201 booking calls followed an earlier unanswered call to the same prospect and number.','That figure describes bookings, not the odds of a callback working. Check that the role is still open before calling again.'],
  changes:[['I saw the contract network administrator role in [City]. Is that one yours?','I saw your posting for a contract network administrator in [City]. Are you the hiring manager?'],['Curious to ask, what’s the one thing','What’s the one thing']]
},
'CT-R103': {
  keyLine:'When they’re booked up, can you use a second shop?',
  reason:'A depot may have a preferred shop and still need help when a van is sitting idle.',
  title:'Fleet Cold Call Script for Auto Body Shops',
  description:'Call fleet managers about backup collision repairs. Find out who picks the shop, what vehicles need work and when a second estimate would help.',
  lead:'Your shop can take more fleet work. First, check whether the local depot can choose a second shop.',
  question:'When a van needs bodywork, does your depot choose the shop or does head office?',
  service:['fleet-lead-generation','Reach fleet managers near your shop','CallTeam checks who approves repairs, which vehicles fit your bays and whether the depot can use a backup shop.'],
  evidence:[ca,'Alberta fleet repair campaign','CallTeam logged 1,013 outbound attempts and 26 outbound booking calls. Inbound responses brought the total to 30 meetings booked.','By month-end, the team had confirmed 14 meetings took place. Track the first repair order separately.'],
  changes:[['When one of your vans needs bodywork, do you choose the shop locally, or does head office handle that?','When a van needs bodywork, does your depot choose the shop or does head office?']]
},
'CT-R104': {
  keyLine:'Would a sale nearby be useful for your planning, or are you all set?',
  reason:'The owner can ask for the sale details without having to agree to a meeting.',
  title:'Commercial Real Estate Cold Call Script for Property Owners',
  description:'Call a commercial property owner, respond to “We’re holding” and offer one verified sale nearby. Includes a follow-up note for the broker.',
  lead:'Start with a property you can identify and a nearby sale you can verify.',
  question:'Are you still the person to speak with about [Property] on [Street]?',
  service:['b2b-cold-calling','Plan calls to commercial property owners','CallTeam can work through a list of owners, confirm who makes decisions and record which owners want to hear from a broker.'],
  evidence:['/case-studies/maxwell-realty-canada-appointment-setting/','MaxWell Realty Canada case study','CallTeam booked 36 appointments in six months for MaxWell Realty Canada across its brokerage teams.','When an owner asks only for a sale record, send it and log the request separately from an appointment.'],
  changes:[['Do you still look after [Property] on [Street]?','Are you still the person to speak with about [Property] on [Street]?']]
},
'CT-R110': {
  keyLine:'Which trade category should we select?',
  reason:'An estimator can help you submit a useful application even if the company already has enough subcontractors.',
  title:'Subcontractor Cold Call Script to Get on a GC’s Bid List',
  description:'Call a general contractor’s estimator, ask who sends bid invitations and handle “Apply online.” Includes a sample follow-up email and bid-list notes.',
  lead:'Tell the estimator your trade and service area. Ask how to get invited to bid on the next job.',
  question:'Who sends out the electrical bid invitations for your commercial projects?',
  service:['commercial-contractor-lead-generation','Get in front of general contractors','CallTeam finds estimators in your area and checks which projects and bid lists fit the work you do.'],
  evidence:[client,'From a meeting to a quote','In one U.S. study, a CallTeam caller logged ten bookings. Eight meetings took place, four prospects received quotes and one client signed.','For a subcontractor, keep separate records for a submitted application, a bid invitation and a contract win.'],
  changes:[['Who handles bid invitations for that trade on your projects?','Who sends out the electrical bid invitations for your commercial projects?']]
},
'CT-R113': {
  title:'Market Research Cold Call Script for Selling Surveys',
  description:'Call a nonprofit about a public opinion survey. Ask what decision the poll will inform, who should answer and when the team needs the results.',
  lead:'Use a report the buyer has published to start a conversation about the question it leaves open.',
  question:'I read your report on food bank use. Have you asked Canadians how serious they think hunger is?',
  service:['market-research-lead-generation','Find buyers who commission research','CallTeam contacts Canadian organizations to find out what they need to learn, when the findings are due and who approves the study.'],
  evidence:['/case-studies/mainstreet-research-lead-generation/','Mainstreet Research case study','CallTeam helped Mainstreet Research win at least four research deals in the first 90 days of outreach.','The nonprofit conversation above is a practice example. Ask what decision the study would change before discussing survey questions.'],
  changes:[['I saw your report on food bank use. Do you also ask Canadians how serious they think hunger is?','I read your report on food bank use. Have you asked Canadians how serious they think hunger is?']]
}
};
