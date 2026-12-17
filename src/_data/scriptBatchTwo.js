// Each branch appears in the public page and its Markdown. Only tool inputs stay private.
const guides = {
 'CT-R110': {
  manager:'Could we try this with GCs that handle office fit-outs in our service area? I’d track completed applications and actual invitations separately. Who can own the follow-up with estimating?',
  key:'trade',tag:'Commercial trades',who:'Estimator',practice:'Estimating desk',head:'Subcontractor',accent:'cold call script',
  title:'Subcontractor Cold Call Script to Get on a GC’s Bid List',
  desc:'Reach the estimator who invites your trade to bid. Copy a subcontractor call script and check what your team still needs for prequalification.',
  intro:'Say what you do and where you work. Ask who invites your trade to bid and how to get on the list.',
  line:'Hi [Name], it’s [Rep] at [Firm]. We do electrical work in Calgary. Who invites electricians to bid on your office projects?',
  options:[
   ['Crews in place','We’ve already got two electrical firms.','When both crews are booked, what kind of work is hardest to cover?','Listen for a scope your crew actually handles.'],
   ['Apply online','Every trade has to register online.','Which category should we choose for office fit-outs?','Save the exact category. Check the portal before sending attachments.'],
   ['Wrong desk','I only estimate residential work.','Who prices the commercial tenant improvements?','Ask for the route to the commercial desk, then let them go.']
  ],
  proof:'/articles/reach-procurement-before-buying-process/',evidenceType:'record',stat:'2',unit:'fields to verify',
  evidence:'BELL asks for work codes and regions served. EllisDon has its own bid-list page. Check the route for each GC before you send a capability sheet.',
  labels:['BELL requirements','EllisDon bid list'],cite:'BELL Construction lists work codes and service regions in its prequalification guidance. EllisDon provides a separate subcontractor and bid-list page. Check the process of the contractor you are calling.',
  scriptTitle:'When the GC already has electricians',scriptLead:'The estimator uses two firms but may need help with smaller office jobs.',
  whoText:'Start with estimating or preconstruction. A site superintendent may know the job but have no say over who gets a bid invitation.',
  advice:'“Apply online” tells you where to start. Ask whether anyone reviews the file after submission.',
  toolTitle:'What’s missing from your bid application?',toolNav:'Bid checklist',method:'Check what you already know. You’ll get a list of what to ask the estimator next.',
  fields:[['Trade and project type','Electrical · office fit-outs'],['Service area','Calgary and Airdrie']],
  checks:['I know who reviews this trade','I have the correct form and category','I know which project examples to send','I have checked the submission deadline'],defaults:[true,true,false,false],
  output:'Estimator checklist',copy:'Copy checklist',decision:['Bid status','The estimator asks for two jobs','The GC wants two completed fit-outs and a supplier application. Your team has only sent the application.','What to ask next','Where should I attach the two project examples so your estimator sees them with our application?','Keep the submission reference. Wait for an actual invitation before putting the job on the estimating calendar.'],
  qualify:'Before you put a job on the board',mail:'Thanks for outlining the [trade] application process. Our confirmation is [reference]. Here are the two [project type] jobs you requested in [area]. Is anything else needed for the review?',
  plan:'Set the crew’s travel radius and the smallest electrical package worth pricing before you build a list of GCs.',about:'For subcontractors, we record who controls each trade list, where to apply and whether a bid invitation has arrived.',demo:'You play the estimator. Hear how we would introduce your trade and handle a full roster.',
  objections:[['We need a reference first.','Would a recent job with the same scope and a similar package size be useful?'],['Pricing closes tomorrow.','Can we check the drawings and deadline before we commit to pricing it?'],['Nothing is out for tender.','Do you review new trade partners between tenders, or only when a package opens?']]
 },
 'CT-R029': {
  manager:'Could we test one after-hours delivery scenario with support leads? A useful next step would be a demo with whoever approves the handoff to a person.',
  key:'voice',tag:'AI voice agents',who:'Support lead',practice:'After-hours calls',head:'AI voice agent',accent:'cold call script',
  title:'AI Voice Agent Cold Call Script + Call Flow Builder',
  desc:'Sell an AI voice agent with a short discovery call. Build a separate after-hours greeting, an approved response and a handoff to a person.',
  intro:'Use the script to sell an AI voice agent. To write what the agent says to customers, use the script builder.',
  line:'Hi [Name], [Rep] from [Company]. When you check last night’s voicemail, what question comes up most often?',
  options:[
   ['Human request','Our customers want a real person.','If someone asks for a person after closing, who can pick up?','Check when that team is staffed before offering a transfer.'],
   ['Delivery calls','Most messages are about tomorrow’s deliveries.','Can your team give a delivery window without opening a customer account?','Separate general delivery hours from an individual order update.'],
   ['Every call is live','We already answer every call, even overnight.','Sounds like you have the coverage you need. Thanks for explaining.','End the call unless the buyer identifies another issue.']
  ],
  proof:'/articles/sell-ai-voice-agents-with-human-escalation/',proofLabel:'Human handoff guide',evidenceType:'example',stat:'2',unit:'example test calls',
  evidence:'Try the same delivery question twice. On the second call, interrupt with “Can I speak to someone?” A good demo shows the caller exactly what happens next.',
  cite:'Illustrative voice-agent demo. Run one routine delivery question, then repeat it with a request for a person. Check the actual transfer or callback path.',
  scriptTitle:'The sales rep’s conversation',scriptLead:'The manager has an on-call team but still spends mornings returning routine delivery calls.',
  whoText:'The evening supervisor knows which messages can wait and which ones need a person straight away.',
  advice:'Ask what staff must look up. A published time window is easier to demonstrate than a promise about one order.',
  toolTitle:'What should the agent say?',toolNav:'Script builder',
  method:'Pick a call type and edit the example. You’ll get a greeting, an answer and a way to reach a person.',
  fields:[['Business name','Westline Delivery'],['What the customer asks about','delivery times'],['Answer the agent can give','Our weekday delivery window is 9 a.m. to 5 p.m.'],['Who takes the call?','the dispatch team']],
  select:['If the caller wants a person','Live transfer available','Callback requests accepted','Team closed tonight'],
  output:'Sample agent dialogue',copy:'Copy dialogue',decision:['Test the handoff','The caller changes their mind','Halfway through hearing the delivery hours, the customer asks for a person. The night desk is closed.','If callbacks are available','Our dispatch desk is closed. Would you like me to take a callback request for the next business day?','Check that a test request reaches the next shift with the correct callback window.'],
  qualify:'Before the demo',worksheet:'Example demo brief',notes:[['Call type','After-hours delivery questions.'],['Approved answer','General business hours only.'],['Boundary','A specific order needs a person.'],['Next step','The supervisor will test the handoff with a fictional order.']],
  mail:'You mentioned morning callbacks about [topic]. Could we walk through one routine answer and then interrupt it with a request for a person? Your supervisor can judge both paths in ten minutes.',
  plan:'Pick one call type and the manager who can approve a demonstration. Agree on the handoff before calling.',
  about:'For voice software teams, we identify the supervisor who runs the desk and agree on a specific demo scenario.',demo:'Try a live sales conversation with us as the seller and you as the support manager.',
  objections:[['We already have a phone menu.','What happens when a caller chooses the wrong option after hours?'],['I worry about wrong answers.','Which questions would you always want a person to handle?'],['Send me a demo.','Would you rather hear a routine question or a caller interrupting to ask for help?']],
  alternatives:[['Short version','Hi [Name], [Rep] at [Company]. Which calls are still waiting when the morning shift starts?'],['Voicemail','Hi [Name], [Rep] here. I have a short example of how a delivery desk handles an after-hours question and passes it to a person. My number is [number].'],['Supervisor opener','When you train a new night agent, which question do you teach first?']],
  faqTitle:'Questions about AI voice scripts',faqs:[
   ['How do I sell an AI voice agent on a cold call?','Ask the supervisor about last night’s calls. Offer to replay a familiar question using an answer the team approves.'],
   ['How do I write a consistent outbound AI pitch?','Give the agent a fixed introduction that identifies the business and the AI, one reason for calling and a question about whether to continue. Specify when to stop, transfer or record a callback request.'],
   ['What could the agent say on an outbound call?','For a requested update, try “Hi, I’m the automated assistant for [business]. You asked for a delivery update. Is now a good time?” End the call if the person declines.'],
   ['What should the agent do when it cannot answer?','Say what it can verify, then offer the available human route. Avoid guessing at a price, order status or arrival time.'],
   ['What counts as a successful handoff?','For a transfer, check that a person actually picks up. For a callback, confirm the request reaches the right queue and someone owns it.']
  ]
 },
 'CT-R116': {
  manager:'Could we pick one lane we can consistently cover and call shippers before their lists close? I’d track invitations separately from requests for our coverage sheet.',
  key:'freight',tag:'Freight brokerage',who:'Shipper',practice:'Shipper bid lists',head:'Freight broker',accent:'cold call script',
  title:'Freight Broker Cold Call Script + Shipper Follow-Up PDF',
  desc:'Call shippers about one lane, find out who controls bid invitations and download a freight broker call script, voicemail and follow-up email as a PDF.',
  intro:'Name a route you cover. Ask who picks the brokers and when to call back.',
  line:'Hi [Name], [Rep] with [Brokerage]. We cover dry vans out of Columbus. Who picks brokers for your Indianapolis lane?',
  options:[
   ['Annual bid','We bid everything in March.','When do you decide which brokers get the invitation?','Record the selection window separately from the bid month.'],
   ['Existing brokers','We’ve used the same two brokers for years.','When neither can cover a Friday pickup, what do you do?','Only offer backup capacity you can confirm.'],
   ['Direct only','We only work with asset-based carriers.','Understood. I’ll mark that down so we don’t keep calling about brokerage.','Close the brokerage lead.']
  ],
  proof:'/articles/logistics-win-accounts-existing-carriers/',evidenceType:'record',stat:'When should a freight broker follow up?',
  evidence:'Follow up while the shipper is still choosing brokers. For a March bid, try asking “When do you finalise the list? Would early February be a good time to call back?”',
  labels:['DAT','Schneider'],cite:'Freight bid planning. DAT describes emailed shipper invitations. Schneider outlines transportation RFP planning. Confirm timing with the specific shipper.',
  scriptTitle:'A March bid starts in February',scriptLead:'The shipper asks for one page about the route. Listen for what the broker agrees to send.',
  whoText:'A shipping manager may choose bidders while procurement sends the formal invitation.',
  advice:'“Send coverage” means the shipper wants to assess fit. Hold the rate until you have the specifications and a request to price.',
  toolTitle:'Save the shipper’s next step',toolNav:'Follow-up note',method:'Choose what the shipper asked for. Edit the route and dates, then copy the note.',
  fields:[['Origin and destination','Columbus to Indianapolis'],['Equipment','dry van'],['When they pick brokers','first week of February'],['When bids open','March']],
  select:['What did the shipper say?','Send coverage and call back','Register online only','No brokers accepted'],
  output:'Your follow-up note',copy:'Copy lane note',decision:['Lane summary','What belongs on the coverage sheet?','The shipper wants one page on Columbus to Indianapolis. Include the equipment, pickup windows and capacity you can confirm. Leave rates out until requested.','Confirm the right detail','Would weekday pickups cover what you need, or should I include weekend availability too?','Record the answer alongside the contact who reviews that lane.'],
  qualify:'Before you send lane coverage',mail:'Subject: [Origin] to [Destination] | [Equipment] coverage\n\nHi [Name],\n\nHere’s the one-page lane summary you requested. I’ll check back [agreed date] when you review brokers for [bid window].\n\nThanks,\n[Rep]',
  plan:'Identify the lanes you can cover consistently, then choose the shippers and facilities that fit.',
  about:'For freight brokers, we record the lane, equipment, selection window and agreed next contact.',demo:'Play a transportation manager with an established carrier list. We’ll show you how we ask about one lane.',
  objections:[['We use a portal.','Can a new brokerage register directly, or does your team need to invite us?'],['Just email a rate.','Can I confirm the pickup window, weekly volume and equipment before I price it?'],['It’s too early.','Which week should I check back before you finalise the list?']],
  pdf:'/assets/downloads/CallTeam-Freight-Broker-Call-Sheet.pdf'
 },
 'CT-R102': {
  manager:'Could we try this on active contract postings? I’d count an intake only when the employer confirms the role, the manager and a route for our agency to participate.',
  key:'staff',tag:'IT staffing',who:'Hiring manager',practice:'IT hiring',head:'IT staffing',accent:'cold call script',
  title:'IT Staffing Cold Call Script for Contract Roles',
  desc:'Call a hiring manager about a contract opening, identify the first-week task and check agency access. Build an intake note and hear a sample call.',
  intro:'Ask if the job is still open, what the hire needs to do in week one and whether the manager can use your agency.',
  line:'Hi [Name], [Rep] with [Agency]. I saw your contract network administrator posting in [City]. Are you still hiring for that role?',
  options:[
   ['Skills gap','Everyone looks good on paper.','What would you need them to handle without help on their first shift?','Use the task to shape the recruiter’s screening question.'],
   ['Closed list','We only take résumés from approved firms.','Is the list open to another supplier for this role?','If the answer is no, stop. Keep the role out of the submission queue.'],
   ['Already filled','We made an offer yesterday.','That’s great news. I’ll close this one on our end.','Update the posting status so nobody on the team calls again about it.']
  ],
  proof:'/resources/staffing-agency-job-posting-sales-call/',proofLabel:'Job posting playbook',evidenceType:'example',stat:'1',unit:'first-week task in this example',
  evidence:'O*NET lists network installation and maintenance among the duties of an administrator. Ask which task the manager needs covered first. In the recording, it’s a Saturday cutover.',
  cite:'IT staffing example. A manager needs a contract network administrator to run a Saturday cutover independently. Confirm agency eligibility before presenting candidates.',
  scriptTitle:'Calling about an open job',scriptLead:'The hiring manager knows the job. The recruiting team decides which agencies can help.',
  whoText:'A technical manager can explain the work. Procurement or talent acquisition may control the supplier list.',
  advice:'If “senior” means the contractor works alone on site, capture that requirement in the recruiter’s brief.',
  toolTitle:'What should I tell my recruiter?',toolNav:'Recruiter note',method:'Choose the employer’s answer. You’ll get a short note your recruiter can use.',
  fields:[['Job title','Network administrator'],['What must they do in week one?','Switch the branch to its new network'],['When do they start?','Saturday night on site']],
  select:['Can your agency send candidates?','Yes, the manager agreed to a call','We need approval first','No new agencies','Role filled'],
  output:'Your recruiter note',copy:'Copy note',
  videoKey:'it-staffing-cold-call-demo',videoHead:'The role is open. The agency list is closed.',videoNote:'Listen for the Saturday cutover. The caller learns exactly what the manager needs, then ends the call when the supplier restriction rules out a submission.',
  qualify:'What the recruiter needs',mail:'Thanks for the detail on [role]. At our intake, could we confirm what [task] involves, the shift pattern and the approved submission route? I’ll hold candidate profiles until we agree on those steps.',
  plan:'Start with current postings in your strongest technical discipline and decide what qualifies as an employer meeting.',
  about:'For IT staffing firms, we check who owns the requisition, what the contractor must deliver and whether another agency can participate.',demo:'Play a manager who already has two staffing firms. Hear how we would test whether another recruiter could help.',
  objections:[['Can you send rates?','Is there an approved range, and does it cover weekend work?'],['The role is on hold.','Thanks for telling me. Is there a review date, or should I close it for now?'],['Talent acquisition owns this.','Which channel should an agency use for that requisition?']]
 },
 'CT-R003': {
  manager:'Could we try this with IT leaders preparing for a renewal? I’d only offer a meeting when the buyer can name a business question their current review still leaves open.',
  key:'cyber',tag:'Cybersecurity',who:'IT director',practice:'Risk assessments',head:'Cybersecurity',accent:'cold call script',
  title:'Cybersecurity Cold Call Script for Selling Risk Assessments',
  desc:'Ask what the last security review covered, identify a business deadline and build a short assessment agenda. Practise a response to “our MSP handles it.”',
  intro:'Ask what the last review covered. If the buyer still needs an answer, offer a short call about that question.',
  line:'Hi [Name], [Rep] with [Company]. Who handled your last security review, your team or an outside firm?',
  options:[
   ['Has an MSP','Our IT provider handles that.','What did their last review cover?','Give the buyer room to explain what the provider already does well.'],
   ['New deadline','Our insurer has questions before renewal.','When do you need to give them an answer?','Keep the first call focused on timing, ownership and the decision.'],
   ['Already covered','The assessor finished that review last month.','Sounds like you have what you need for this cycle. Thanks for your time.','Record the completed review and close the lead.']
  ],
  proof:'/case-studies/manufacturing-cybersecurity-appointment-setting/',proofLabel:'Read the campaign',evidenceType:'case',stat:'3 of 9',unit:'appointments became opportunities',
  evidence:'In the first 90 days of one manufacturing campaign, CallTeam asked about factory uptime. The script below uses a separate example about an insurance renewal.',
  cite:'CallTeam manufacturing cybersecurity case study. Nine appointments booked in the first 90 days, three advanced to sales opportunities. These are campaign results, not results attributed to this script.',
  scriptTitle:'When an insurer changes the questions',scriptLead:'The insurer has new questions. Can the buyer’s current assessor answer them?',
  whoText:'Speak with the person accountable for the review or renewal. Ask who else must sign off on the response.',
  advice:'If the provider can answer the insurer’s question, leave the follow-up with them.',
  toolTitle:'Is another call useful?',toolNav:'Next step',method:'Choose what the buyer said. Use general details only. Keep reports and private information out.',
  fields:[['What’s coming up?','Insurance renewal'],['Who decides?','IT director'],['When is an answer due?','Before the June renewal']],
  select:['Current review','One question is still open','Their provider is checking','Review complete'],
  output:'Suggested next step',copy:'Copy next step',videoKey:'cybersecurity-cold-call-demo',
  videoHead:'When the provider already covers security',videoNote:'In this second example, the IT leader identifies an untested response plan. Listen for the question that brings operations into the meeting.',
  qualify:'Before you book a call',worksheet:'What to tell the assessment team',notes:[['Current coverage','An outside firm conducts the annual review.'],['Business change','The insurer added requirements for the June renewal.'],['Open decision','Does the existing review answer the new questions?'],['Next step','Ask the IT director whether a short scope discussion would help. No meeting confirmed.']],
  mail:'Thanks for explaining the [business decision]. Could we use 15 minutes to separate what your existing review covers from any unanswered requirement? A high-level description is enough.',
  plan:'Choose one business event, such as an insurer review, and agree on what makes a scope discussion worth the buyer’s time.',
  about:'For cybersecurity firms, we identify the review owner, the business deadline and the decision the buyer needs to make.',demo:'Play the IT director. Hear how we would approach a buyer who already has a provider.',
  objections:[['We already run tests.','Do those reports answer the questions your leadership team needs to decide this quarter?'],['We cannot share the report.','Of course. Could we keep this at the level of who owns the decision and when it is due?'],['There’s no budget this quarter.','Understood. I’ll leave it there unless you’d like the scope outline for planning.']],
  alternatives:[['Short version','Hi [Name], who owns the next independent review for [Company]?'],['Voicemail','Hi [Name], [Rep] at [Company]. We help IT teams check whether an existing review covers a new business requirement. If that’s on your agenda, my number is [number].'],['Operations opener','Who from operations helps decide what your next response exercise should cover?']],
  faqTitle:'Selling a risk assessment',faqs:[
   ['How do I open a cybersecurity cold call?','Identify yourself and ask who owns the next review. Let the buyer describe the process before suggesting a service.'],
   ['What if an MSP already handles security?','Ask what its latest review covered. If the buyer has everything needed, close the call politely.'],
   ['Should I ask for a copy of the report?','No. The first conversation only needs a business question, a decision owner and a time frame.'],
   ['When is an assessment meeting qualified?','The buyer can name an unanswered requirement, identify who will attend and agree to a specific time and purpose.'],
   ['What do I send after the call?','Send the agreed agenda and attendees. If the buyer requested only a summary, send that and leave the calendar open.']
  ]
 }
};
for (const g of Object.values(guides)) {
 g.updated='2026-12-17';
 g.quote='Get a written quote';
}
module.exports=guides;
