// Upgraded script guides use existing copy, sharing and booking controls.
const media = require('./videoLibrary').all;
const {counts} = require('./coldCallingBenchmark');
const fm = n => n.toLocaleString('en-US');
const doi = 'https://doi.org/10.5281/zenodo.24895572';
const guides = {
 'CT-R101': {
  updated:'2026-12-16',key:'meeting',tag:'Sales development',who:'Purchasing manager',head:'B2B appointment setting',accent:'cold call script',title:'B2B Appointment Setting Script + 33-Second Call Example',
  desc:'Copy a B2B appointment setting script, hear a 33-second sample call and write a meeting request based on a problem your buyer has confirmed.',
  intro:'Ask who handles the problem and what happened last time. Use the buyer’s answer to propose a ten-minute meeting with a clear purpose.',
  line:'Hi [Name], it’s [Rep] from [Company]. When [problem] happens, who handles it on your team?',
  quote:'Get a written quote',
  proof:'/resources/b2b-cold-calling-report/',stat:fm(Math.round(counts.Dials/counts.Meetings)),unit:'dials per booking record',
  evidence:'six reps logged '+fm(counts.Dials)+' U.S. dials and marked '+fm(counts.Meetings)+' calls as booked from October 23 to December 1, 2026. Use this for workload planning. Check attendance separately.',
  evidenceType:'research',doi,dataset:'/assets/downloads/2027-cold-calling-benchmark-data.csv',
  cite:'CallTeam Research, U.S. cold calling study, Oct 23–Dec 1, 2026. Six reps logged '+fm(counts.Dials)+' dials and '+fm(counts.Meetings)+' calls marked booked, about '+fm(Math.round(counts.Dials/counts.Meetings))+' dials per booking record. Attendance was outside the study. '+doi,
  plan:'Before you ask for a quote, decide who your reps should reach and what the buyer must agree to before a meeting counts.',
  options:[
   ['Has a supplier','We already have two suppliers.','When both are out of stock, can your branch buy from someone else?','If the branch can choose, ask which part was hardest to find.'],
   ['Wants an email','Just email me something.','Sure. Is there a part you want me to check, or would you prefer our contact details?','Send only what they asked for. Ask permission before arranging a callback.'],
   ['Ready to talk','We’ve had two orders waiting on the same seal.','Could we take ten minutes with our parts specialist to check what fits?','Once they agree, offer two available times and confirm the time zone.']
  ],
  method:'Use the buyer’s own words for the problem. Name the person who can help and one decision the two of them can make in ten minutes.',toolTitle:'Write your meeting request',toolNav:'Meeting builder',
  fields:[['Problem the buyer described','two orders waiting on a pump seal'],['Who should join','our parts specialist'],['What you can do together','check which replacement fits']],
  output:'Your next line',copy:'Copy meeting request',videoKey:'appointment-setting-cold-call-demo',videoHead:'How the caller earns ten minutes',videoNote:'In this practice call, the buyer names a pump seal. Listen for how the caller turns that detail into an agenda before offering a time.',
  demo:'Play the purchasing manager and hear us ask for a meeting using your offer.',
  scriptTitle:'From a missing part to a meeting',scriptLead:'Use this worked example when the buyer can source parts from more than one supplier.',
  whoText:'A branch manager may find the part but need head office to approve a new supplier. Find out who can say yes.',
  advice:'“The whole order sits” tells you what a missing part costs the buyer. Ask which part caused the last delay.',
  mail:'Thanks for explaining the delay on [part]. Could we use ten minutes on [day] to check the fit with [specialist]? If that works, please bring the part number. I’ll send the invite once we agree on a time.'
 },
 'CT-R104': {
  updated:'2026-12-16',key:'owner',tag:'Commercial real estate',who:'Property owner',head:'Commercial real estate',accent:'cold calling scripts',title:'Commercial Real Estate Cold Calling Scripts for Property Owners',
  desc:'Choose a commercial real estate cold call script for an owner who is holding, considering a sale or already represented. Build a follow-up note you can copy.',
  intro:'Confirm who makes decisions about the property. Ask what they plan to do next, then offer a nearby sale record, suggest a meeting or end the call.',
  line:'Hi [Name], it’s [Rep] at [Brokerage]. Are you still the right person to ask about [Property] on [Street]?',
  quote:'Get a written quote',
  evidenceType:'record',
  cite:'5110 77 Avenue SE, Calgary. The City of Calgary reports a C$4,225,000 sale on May 13, 2025. Avison Young lists 19,588 sq. ft. in its Q2 2025 Calgary industrial report.',
  plan:'Choose a property type and a territory. Decide when a request for market information should go to a broker.',
  proof:'/case-studies/maxwell-realty-canada-appointment-setting/',stat:'C$4.225M',unit:'Calgary industrial sale',evidence:'5110 77 Avenue SE sold on May 13, 2025. The building measured 19,588 sq. ft. Ask the owner which differences matter before discussing value.',
  options:[
   ['Holding','We’re keeping the building.','Understood. Would a nearby sale help with planning, or have you got what you need?','If they ask for a sale, send one verified record. Leave out assumptions about income.'],
   ['May sell','We might sell when this lease ends.','When are you planning to review the lease?','Find out which comparison would help them decide. Offer a short review only if you can provide it.'],
   ['Has a broker','Our broker handles that.','Thanks for letting me know. I’ll leave it with you and your broker.','Close the record. Respect the existing relationship and any request to stop.']
  ],
  method:'Record the property, the owner’s plans and the agreed next step. An owner who asks for one sale record has agreed to an email only.',toolTitle:'Turn the owner’s answer into a note',toolNav:'Owner notes',
  fields:[['Property or area','Southeast Calgary warehouse'],['Relevant detail','Two tenants and a lease review coming up']],
  output:'Broker’s call note',copy:'Copy owner note',videoKey:'send-me-information',videoHead:'Which record should you send?',videoNote:'Try this with an owner who asks for information. “Would the sale record alone help, or do you also need the building size for your partner?” The clip demonstrates how to narrow an email request.',
  demo:'Play an owner who is holding a property. Hear how we’d handle the call for your brokerage.',
  scriptTitle:'The property owner conversation',scriptLead:'Follow the branch that fits the owner. Do not offer a buyer or sale you cannot verify.',
  whoText:'A property manager may handle tenants while a partner decides whether to sell. Confirm who has authority before discussing a meeting.',
  advice:'If a lease expires soon, ask when the partners will review it. That date can matter more than the lease expiry itself.',
  mail:'As requested, here is the recorded sale for [address] on [date]. The source is [record link]. I’ve included the floor area from [source]. I haven’t verified the lease terms, so the income comparison is still open.'
 },
 'CT-R023': {
  updated:'2026-12-16',key:'overflow',tag:'Logistics & ecommerce',who:'Fulfillment manager',head:'3PL fulfillment',accent:'cold call script',title:'3PL Fulfillment Cold Call Script + Overflow Calculator',
  desc:'Call ecommerce brands that already use a 3PL. Ask about missed shipping cutoffs, handle objections and estimate the extra packing capacity needed before the next sale.',
  intro:'When an ecommerce brand already has a 3PL, ask whether any orders missed pickup during the last sale. Find out whether a second warehouse could handle just those orders.',
  line:'Hi [Name], it’s [Rep] with [Company]. Did everything ship on time during your last sale, or were any orders still waiting at pickup?',
  quote:'Get a written quote',
  evidenceType:'example',
  cite:'Illustrative 3PL workload. If 1,600 of 2,000 orders ship on time, 400 remain. At 80 orders per hour, packing takes five hours before setup and pickup.',
  plan:'Pick a product your warehouse can handle and a shipping window you can meet. Use both to narrow your list of brands.',
  proof:'/articles/3pl-prospect-ecommerce-brands-existing-fulfillment/',stat:'400',unit:'late orders in this example',evidence:'A brand shipped 1,600 of 2,000 orders by pickup. Ask whether the remaining bundles can ship separately before offering a second warehouse.',
  options:[
   ['Has a 3PL','We already have a 3PL.','Do they pack the promotional bundles too, or does your team handle those?','If the brand packs the kits, ask how long the last batch took.'],
   ['Late orders','About 400 bundles sat until Tuesday.','Could a second site pack just the bundles, or does everything have to ship together?','Before quoting, confirm packaging, pickup times and which site holds the stock.'],
   ['No backlog','We got everything out on time.','Good to hear. I’ll let you get back to your day.','Record that the current provider met the deadline.']
  ],
  method:'Subtract orders shipped on time from orders due, then divide by the backup team’s hourly packing rate. In this example, 400 orders at 80 per hour take five hours before setup or pickup.',toolTitle:'How much overflow is there?',toolNav:'Overflow calculator',
  fields:[['Orders due by cutoff','2000'],['Orders shipped on time','1600'],['Backup team orders per hour','80']],
  output:'Backup capacity needed',copy:'Copy estimate',
  demo:'Give us a shipper profile and play the operations lead. Hear how we’d ask about overflow when a provider is already in place.',
  scriptTitle:'The 3PL overflow conversation',scriptLead:'In this example, the current provider ships standard orders on time. Promotional bundles are the exception.',
  whoText:'Call the person who owns the shipping cutoff. A warehouse lead can explain the delay. A different person may approve a second fulfillment site.',
  advice:'If every order must ship from one location, a second warehouse may add work. Ask whether stock and labels can move independently.',
  mail:'You mentioned [backlog] orders missed [cutoff]. If you can share the volume by order type, we’ll check the packing time and pickup window before quoting. Which day is the next promotion?'
 }
};
Object.assign(guides,require('./scriptBatchTwo'));
// Record the purpose of the original eight tools without changing rendered copy.
const uses = {
 meeting:['save-time','Draft a meeting request with the specific problem, attendee and outcome.'],
 owner:['decide','Choose whether to follow up based on representation and owner interest.'],
 overflow:['calculate','Estimate packing time from the missed orders and backup packing rate.'],
 trade:['decide','Identify missing application checks before a contractor submits a bid.'],
 voice:['save-time','Prepare the dialogue for a transfer, callback or closed team.'],
 freight:['decide','Keep registration, callback permission and a closed broker list separate.'],
 staff:['decide','Decide whether an agency may send candidates or should close the role.'],
 cyber:['decide','Separate an open question from work the existing provider already handles.']
};
for(const g of Object.values(guides)){
 if(uses[g.key]) [g.toolUse,g.benefit]=uses[g.key];
}
Object.assign(guides,require('./scriptBatchThree'));
for (const g of Object.values(guides)) {
 if(!g.videoKey) continue;
 g.media=media.find(v=>v.asset==='callteam-'+g.videoKey);
 if(!g.media) throw new Error('Missing coaching clip '+g.videoKey);
}
module.exports=guides;
