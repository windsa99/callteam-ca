// A single source for the visible comparison, pricing links, FAQs and structured data.
const canada = '/b2b-lead-generation-canada/#canada-pricing';
const pricing = '/pricing/';
const home = '/case-studies/homelife-realty-lead-reactivation/';
const maxwell = '/case-studies/maxwell-realty-canada-appointment-setting/';
const appt = '/resources/best-b2b-appointment-setting-companies-canada/';
const hotel = '/services/hotel-lead-generation/';
const revival = '/resources/best-b2b-lead-reactivation-companies/';
const briefs = {
  canada: {
    url:appt, category:'Canadian buyer guide', crumb:'Appointment setting in Canada',
    headline:'7 best B2B appointment setting companies', accent:'in Canada',
    answer:'Choose CallTeam for live calling, follow-up and a written brief for each meeting. Purple Sales offers French calls. Vivin Sales lets you pay per attended meeting.',
    primary:'Book a strategy call', secondary:'Compare providers', jump:'compare',
    proof:['MaxWell Realty Canada','maxwell.png','36','appointments booked','Over six months, CallTeam called prospects about commercial property needs and private listings.','Read the MaxWell case study',maxwell],
    price:'From C$4,500 per month', unit:'with your call-ready list', priceUrl:canada,
    nav:[['compare','7 providers'],['delivery','What you get'],['evidence','Canadian results'],['calculator','Cost per meeting'],['scorecard','Scorecard'],['watch','Sample call']],
    headings:['Company','Best fit','Published price','Ask before you sign'],
    providers:[
      ['CallTeam','/services/b2b-appointment-setting/','Calgary, AB','Human callers, scheduled callbacks, CRM notes and weekly reporting for English-language campaigns.','From C$4,500/month with a call-ready list.','Which buyer details will sales receive? What does extra list research cost?',canada,'Canadian pricing'],
      ['BitWide','https://www.bitwide.com/pricing/','Calgary, AB','A defined number of prospects each month, with email and phone outreach.','Base is $1,900/month for about 250 prospects. BitWide applies the $1,200 Start payment to month one.','Which currency applies? How many of those prospects get a live call attempt?'],
      ['FiveRings Marketing','https://fiveringsmarketing.com/outbound-sales/','British Columbia','Teams that want to combine LinkedIn outreach with other sales channels.','Request a quote. The pricing page opens with an enquiry form.','How much of the monthly work goes to calling, and who answers social replies?', 'https://fiveringsmarketing.com/pricing/','Pricing enquiry'],
      ['Purple Sales','https://mypurplesales.com/services/b2b-appointment-setting-services/','Toronto, ON','Bilingual prospecting for teams selling in English and French.','Request a quote for the markets and channels you need.','Can the same French-speaking rep handle the initial call and follow-up?', 'https://mypurplesales.com/b2b-cold-calling-services/','Language coverage'],
      ['The Sales Factory','https://www.thesalesfactory.com/partner-with-tsf','Toronto, ON','An outsourced sales development team that works with your current CRM and sales tools.','Request a quote for staffing and campaign scope.','Who reviews the first meetings with sales and adjusts the target list?'],
      ['Vivin Sales','https://vivinsales.ca/appointment-setting-services/','Ottawa, ON','Teams that want an agreed meeting standard and a cap on billable appointments.','US$100–$500 per attended appointment on the standard plan. Some sectors have separate rates.','Which roles qualify, and how do we dispute a meeting outside the brief?', 'https://vivinsales.ca/pricing/','Rates and exceptions'],
      ['VoiceLogic','https://voicelogic.com/outbound-call-center-service/','Toronto, ON','A calling campaign that also needs contact verification, event follow-up or scheduling.','Request a campaign quote. The outbound page lists zero programming fees.','Will you book time in our calendar or transfer interested callers?']
    ],
    faqs:[
      ['Which company should I hire if I already have a list?', 'CallTeam works from your approved prospect list. Share the column names and a few sample rows with personal details removed. We’ll flag gaps before we quote.'],
      ['Do I pay if a buyer misses the meeting?', 'CallTeam’s monthly fee covers managed outreach, including follow-up on missed meetings. Vivin’s attended-meeting plan excludes no-shows. Get the rescheduling and replacement rules in writing.'],
      ['Can a Canadian team cover Québec in French?', 'Purple Sales describes French-speaking callers on its service page. CallTeam runs calls in English. For bilingual work, check the language of callbacks and meeting notes as well as the first call.'],
      ['What makes a meeting qualified?', 'Agree on the buyer’s role, a problem your team can address and a specific reason to meet. Ask for those details in the CRM alongside the time, owner and next step.'],
      ['How should we compare a U.S. quote with a Canadian one?', 'Convert both quotes to Canadian dollars using the same dated rate. Include minimum commitments, setup, data and any mandatory software. Use the same period and attendance standard for both.']
    ],
    related:[[hotel,'Hotel sales outreach','See what qualifies a corporate travel opportunity.'],[revival,'Reactivating old leads','Compare teams that can work a dormant CRM list.'],['/articles/best-b2b-appointment-setting-companies/','Broader provider comparison','Compare six providers beyond the Canadian shortlist.']]
  },
  hotel:{
    url:hotel,category:'Hotel sales services',crumb:'Hotel lead generation',
    headline:'Hotel lead generation',accent:'and appointment setting',
    answer:'CallTeam calls corporate travel buyers and group planners for hotels in Canada and the U.S. We confirm dates and room needs, then book a call with your sales manager.',
    primary:'Plan my hotel campaign',secondary:'30-day plan',jump:'plan',
    proof:['Worked example · crew travel','','60','potential room nights','Five rooms × three nights × four visits. At C$165 per night, that’s C$9,900 if all stays go ahead.','Calculate your own scenario','#calculator'],
    price:'From C$4,500 or US$4,000 per month',unit:'with your call-ready list',priceUrl:'#scope',
    nav:[['buyers','Who we call'],['plan','30-day plan'],['delivery','What you get'],['script','Sample call'],['handoff','CRM handoff'],['calculator','Room revenue'],['scope','Pricing']],
    faqs:[
      ['Can you help a hotel with quiet Sunday-to-Thursday nights?', 'Yes. Give us the nights you want to fill and the dates to exclude. We can call contractors, project teams and employers with regular travellers whose schedules match those gaps.'],
      ['What if our property already has negotiated corporate accounts?', 'Share an exclusion list with the account owner and any parent-company names. We check it before calling and route existing business back to your team.'],
      ['Can you find groups as well as corporate travellers?', 'Yes. We ask event planners about dates, peak rooms, meeting space and the proposal deadline. Your group sales manager handles availability, rates and contract terms.'],
      ['Do you take reservations or negotiate rates?', 'Your hotel handles reservations, rate approvals and room blocks. We find the decision-maker, qualify the opportunity and agree on the next conversation.'],
      ['What counts as a hotel sales appointment?', 'The person involved in placing the business agrees to a time and purpose with hotel sales. A rate-sheet request with no agreed conversation stays in follow-up.']
    ],
    related:[['/resources/how-hotels-find-local-corporate-accounts/','Build your own prospect list','Use the local account worksheet and qualification questions.'],[revival,'Past corporate accounts','Compare services for older group enquiries and lost accounts.'],[appt,'Canadian appointment setters','Compare pricing models and meeting standards.']]
  },
  revival:{
    url:revival,category:'U.S. and Canadian buyer guide',crumb:'Lead reactivation companies',
    headline:'Best B2B lead reactivation companies',accent:'in the U.S. and Canada',
    answer:'CallTeam calls buyers about stalled deals and old quotes, then books the next conversation. Intelemark focuses on lapsed customers. Frayze automates email and text outreach.',
    primary:'Discuss my CRM list',secondary:'Compare providers',jump:'compare',
    proof:['HomeLife Realty','homelife.jpg','18','follow-up appointments','The six-month campaign also generated 36 webinar registrations. Registrations and appointments count separately.','Read the HomeLife case study',home],
    price:'From US$4,000 or C$4,500 per month',unit:'with your call-ready list',priceUrl:'#fees',
    nav:[['compare','5 providers'],['delivery','What you get'],['lists','List selection'],['evidence','Results'],['script','Sample callback'],['calculator','Revenue estimate'],['fees','Pricing']],
    headings:['Provider','When to call them','Pricing basis','Check the handoff'],
    providers:[
      ['CallTeam','/services/lead-reactivation/','U.S. and Canada','Old quotes and postponed projects that need a personal call, a clear next step and a CRM update.','From US$4,000/month in the U.S. or C$4,500/month in Canada with your list.','Look for the buyer’s reason to revisit the deal, the sales owner and the next action.', '#fees','Both rate cards'],
      ['Frayze','https://frayze.ca/platform/database-reactivation/','Canada','Automated email and text outreach to older contacts, with follow-up workflows.','Request pricing for your database and message volume.','Who reads a technical reply and passes it to a salesperson?'],
      ['Intelemark','https://www.intelemark.com/services/customer-reactivation-services/','U.S. calling team','A former customer stopped ordering and you need to learn why. Callers represent your brand.','Request a win-back campaign quote.','Ask for a report separating price objections, service issues and changes in buyer.'],
      ['Smith.ai','https://smith.ai/pricing/outreach-campaigns','North American agents','Small lists of past customers or recent enquiries that qualify for warm outreach.','Warm outreach starts at $600/month for 50 contacts, plus $750 setup. Confirm currency and add-ons.','Which CRM updates and integrations are included? Ask about the separate cold-list minimum.'],
      ['Telebridge','https://telebridge.ca/solutions/b2b-acquisition/','Western Canada','Regional win-back campaigns combining phone outreach and field sales.','Request a quote for territory coverage and delivery.','When does an account pass from the caller to a local field rep?']
    ],
    faqs:[
      ['Who can call old B2B leads in our CRM?', 'CallTeam reviews the last conversation, calls the buyer and records what changed. When the buyer agrees to a specific next step, we book it with the right salesperson.'],
      ['How old is too old for a lead?', 'Start with the original reason to reconnect. Prioritize a dated equipment renewal over a recent download with no buying context. Check the record and exclusions before calling.'],
      ['Can you work with HubSpot or Salesforce?', 'Yes. We agree on access or an approved export, map the fields and confirm who owns each task. A small pilot lets sales check the notes before the next batch.'],
      ['What happens if someone asks us to stop?', 'The caller ends the outreach, records the request and follows the agreed suppression process. Reconcile exclusions across lists before the next batch.'],
      ['What should I measure in a pilot?', 'Count unique records worked, people reached, qualified meetings held, reopened opportunities and signed deals. Track each stage against the same starting group and a fixed reporting date.']
    ],
    related:[['/services/real-estate-lead-reactivation/','Real estate lead reactivation','See the 30-day plan for a brokerage.'],[hotel,'Hotel account outreach','Revisit past group enquiries and corporate travel needs.'],[appt,'Canadian appointment setting','Compare teams for a fresh prospect list.']]
  }
};
module.exports=briefs;
