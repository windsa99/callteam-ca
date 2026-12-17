// Each page names the sales decision before choosing a format.
// The example, source and suggested language remain readable without JavaScript.
const guides = {
 'CT-R106': {
  key:'email',guides:[['Voicemails that give buyers a reason to call back','/articles/b2b-cold-call-voicemail-scripts-that-create-a-reason-to-call-back/'],['Follow up after an unanswered call','/resources/cold-call-follow-up-after-no-answer/']],toolUse:'none', practice:'Shipping desk', who:'Shipping manager', head:'Cold call script after', accent:'an unanswered email',
  title:'Cold Call Script After Sending an Email With No Reply',
  desc:'Follow up on a sales email without asking if they read it. Copy a phone opener, a voicemail and a short reply for someone who says “send it again.”',
  intro:'Mention the email once, then give them a reason to talk. Someone who never saw your message should still be able to answer your first question.',
  line:'Hi [Name], it’s [Rep] from [Courier]. I emailed about late pickups. If a rush order misses the last truck, how do you get it out that night?',
  options:[
   ['Missed it','I haven’t read that yet.','No need to look for it. We collect after five. Does anything still need to go out then?','Give the context in one breath.'],
   ['Resend it','Just send it again.','Sure. Would the pickup times or a map of the routes be more useful?','Send what they requested. Leave the calendar alone.'],
   ['No need','Everything can wait until morning.','Sounds like the morning run works for you. Thanks for letting me know.','Close the lead and cancel the scheduled follow-up.']
  ],
  stat:'Should I ask if they got my email?',evidence:'That question can send the buyer searching through their inbox. Try the delivery question instead. It gives the manager a chance to tell you about the last late order.',
  context:'For another way to introduce a previous email, see ',ref:'Reply’s call examples',suffix:'.',
  source:'https://reply.io/blog/best-cold-calling-scripts/',proof:'/articles/send-me-information-sales-objection/',proofLabel:'Handling “send me information”',
  cite:'CallTeam courier example. Ask how a rush shipment leaves after the usual collection.',
  scriptTitle:'From a missed email to a route check',scriptLead:'The warehouse sends an employee across town for urgent orders. Find out which trips a courier could cover.',
  whoText:'The person who decides what happens to orders after dispatch closes.',advice:'“We send someone ourselves” gives you a real trip to ask about.',
  full:'Hi [Name], [Rep] at [Courier]. I sent a note about evening collections. Who takes a late order across town once your driver has gone?\n\nBuyer: Someone from the warehouse usually drops it off.\nYou: Where did the last one go?\nBuyer: The airport. We had to get a part there by seven.\nYou: How late was it ready?\nBuyer: About five thirty.\nYou: I can check whether our evening run reaches the airport by seven. Would you like the cutoff and price for that trip?\nBuyer: Yes, email those to me.\nYou: I’ll check with dispatch and send both this afternoon.\n\n[If dispatch cannot meet the deadline]\nYou: Our driver would arrive after seven. I don’t want you to miss that flight. Is there a later handoff, or should we pass on this one?',
  decision:['Resend request','What if they only want the email?','Keep the subject specific so they can find it later. For this trip, use “Airport delivery by 7 p.m.”','Before you hang up','Should I leave it with you, or would a call after you check the route help?','If they ask for the email alone, record that and stop there.'],
  qualify:'What made the last delivery urgent?',questions:['Where did the order have to go?','What time was it ready, and when did it have to arrive?','Who approves a separate courier charge?'],
  worksheet:'Example dispatch note',notes:[['Trip','Warehouse to airport, ready at 5:30 p.m.'],['Deadline','Part needed by 7 p.m.'],['Promised','Confirm route and cost with dispatch. Email today. No call agreed.']],
  objections:[['I’m loading a truck.','I’ll let you go. Is there a quieter time for a quick question about evening runs?'],['We have a national contract.','Does that cover local deliveries after the last collection too?'],['Take me off your list.','Of course. I’ll update our list now.']],
  alternatives:[['Fill-in opening','Hi [Name], [Rep] at [Company]. My email was about [specific task]. How do you handle [exception] when [constraint]?'],['If reception answers','Who arranges same-day deliveries after the regular driver leaves?'],['Voicemail','Hi [Name], [Rep] at [Courier]. We pick up after five in [area]. If a late order needs to reach a customer tonight, my number is [number].']],
  mail:'Subject: [Destination] by [deadline]\n\nHi [Name], dispatch confirmed [pickup window] for [route]. The price is [amount], including [charges]. To request a pickup, contact [desk] by [cutoff].',
  faqTitle:'Following up by phone',faqs:[
   ['When should I call after sending a sales email?','Use a time the buyer gave you. Otherwise, consider when the problem comes up and when the buyer can talk. Avoid calling a dispatch manager during the loading rush.'],
   ['What if I see an email open in my CRM?','Leave the open out of your pitch. Let the buyer tell you what they remember.'],
   ['Do I need to apologize for following up?','A brief introduction is enough. If you interrupt something, offer to end the call.'],
   ['Should the voicemail repeat the email?','Give one concrete reason to call back and your number. Skip the rest of the pitch.'],
   ['What counts as a booked meeting?','Both sides need to agree on a purpose and a time. A request for a delivery price belongs in your quote queue.']
  ],
  plan:'Start with companies on routes your drivers can cover. Separate requests for prices from agreed callbacks.',
  about:'For a courier, we can call shipping managers and pass dispatch the route, cutoff and quote request.',
  demo:'Hear how we would follow up on one of your emails.',
  manager:'Could we test an evening pickup offer with shippers on routes we already cover? Let’s track quote requests separately from scheduled calls.'
 },
 'CT-R039':{
  key:'paid',practice:'Agency call',who:'Marketing director',head:'Digital marketing agency',accent:'cold call script',
  title:'Digital Marketing Agency Cold Call Script for Paid Media',
  desc:'Call a marketing director about paid leads. Compare cost per form with cost per qualified lead, respond to an incumbent agency and ask for a short review.',
  intro:'Pick one campaign and ask what happened after people filled in the form. If sales and marketing count leads differently, offer to compare the two lists.',
  line:'Hi [Name], [Rep] with [Agency]. Of the leads you got from paid search last month, how many did sales want to pursue?',
  options:[
   ['Have an agency','We like our agency.','Good to hear. What feedback does your sales team send them about the leads?','A working feedback loop may mean there’s nothing to fix.'],
   ['Too much spam','Half the forms are junk.','What did sales reject most often last week?','Separate spam from real buyers outside the service area.'],
   ['Already tracked','We can see every sale by campaign.','Sounds like you’ve got that covered. Thanks for the time.','End the call if there’s no reporting gap.']
  ],
  stat:'What does a qualified lead cost?',evidence:'Example with $2,400 in ad spend. Forty forms cost $60 each. If sales accepts 12 of them, each accepted lead costs $200.',
  context:'Agree on what sales accepts before comparing channels. ',ref:'Google Ads explains qualified and converted leads',suffix:' as separate stages.',
  source:'https://support.google.com/google-ads/answer/11459091?hl=en',proof:'/articles/marketing-agency-outbound-sales-playbook/',proofLabel:'Agency prospecting guide',
  cite:'CallTeam paid search example. Divide the same ad spend by submissions, then by accepted leads.',
  scriptTitle:'The campaign looks good on paper',scriptLead:'The director has a budget review on Friday. Sales has already tagged the rejected enquiries.',
  whoText:'The marketing director who allocates spend or the operations lead who connects ad reports to the CRM.',advice:'Ask whether the team can trace a form to an outcome. A low form cost tells you little about who was ready to buy.',
  full:'Hi [Name], it’s [Rep] from [Agency]. How do you decide which ads to renew when sales rejects a lead?\n\nBuyer: We see form costs. Sales keeps a separate spreadsheet.\nYou: What did they turn away last month?\nBuyer: A lot of homeowners. We only work on commercial sites.\nYou: Can you tell which campaign brought those in?\nBuyer: No, and we set the budget on Friday.\nYou: Could we spend 15 minutes on Thursday comparing one campaign with the rejection reasons? The totals are enough.\nBuyer: Yes, bring in our sales lead too.\nYou: Is ten good for both of you?\nBuyer: Yes.\n\n[If their reports already match]\nYou: Sounds like you can trace the leads through to sales. Is there still a question about this campaign?\nBuyer: No.\nYou: I’ll leave you to it.',
  toolUse:'calculate',benefit:'Compare the same campaign spend against two different lead counts before reallocating budget.',
  toolNav:'Check lead costs',toolTitle:'Compare two lead costs',method:'Use one campaign, one currency and one date range. Divide ad spend by total forms and then by the number sales accepted. Enter zero accepted leads only after sales has reviewed every form.',
  fields:[['Ad spend ($)','2400'],['Forms received','40'],['Leads accepted by sales','12']],output:'Campaign costs',copy:'Copy comparison',
  decision:['Budget review','When the CRM has no verdict yet','A blank sales outcome could mean the team has not called the lead. Leave unreviewed forms out of any final judgement.','Ask the sales lead','Of the forms still waiting for review, how many have you reached?','Wait until the same review period has passed for each campaign.'],
  qualify:'Before the next budget meeting',questions:['Which campaign is up for renewal?','What makes a customer a fit for sales?','Can the team match rejected leads to an ad group?'],
  worksheet:'Example for the account lead',notes:[['Concern','Residential enquiries for a commercial service.'],['Missing detail','Campaign name on the rejection report.'],['Review','Thursday at 10 with sales and marketing, before Friday’s budget decision.']],
  objections:[['We can’t share our CRM.','Could we work from counts by campaign and rejection reason? No names needed.'],['Can you guarantee cheaper leads?','I can show you how we’d measure the cost. I’d need to see what qualifies before estimating a change.'],['We have no budget this quarter.','Understood. When do you decide what to renew?']],
  alternatives:[['Short opening','Does sales tell you which paid enquiries became real opportunities?'],['Voicemail','Hi [Name], [Rep] at [Agency]. I’m calling about separating commercial leads from residential enquiries in your search reports. My number is [number].'],['Marketing operations','When a rep marks a lead as outside your territory, can you tie it back to the campaign?']],
  mail:'Subject: Thursday’s paid search review\n\nHi [Name], could you bring last month’s spend, total forms and rejection reasons for [campaign]? I’ll bring a one-page comparison. We can work from totals.',
  faqTitle:'Selling paid media services',faqs:[
   ['What should I research before calling a marketing director?','Check the offer, service area and form on one public landing page. Ask how the team measures the result. You cannot see performance from the page alone.'],
   ['How do I pitch an agency without asking for a switch?','Offer to answer one reporting question the current team cares about. Include their agency if the buyer wants them there.'],
   ['What if sales accepted zero leads?','There is no cost per accepted lead to report. Check whether the leads were reviewed and why they failed.'],
   ['Does this calculation include agency fees?','The example uses ad spend alone. If you include fees, say so and use the same basis for both campaigns.'],
   ['Can I calculate return on ad spend from those counts?','You also need revenue attributable to the ads. A lead count alone cannot tell you what customers spent.']
  ],
  plan:'Choose brands with a clear acquisition offer and a review date. Agree on what counts as an accepted lead.',
  about:'For a paid media agency, our callers can find out when budgets reset and who makes spending decisions.',
  demo:'Try the “we already have an agency” objection with our callers.',
  manager:'Can we lead with one reporting question on the next agency campaign? I’d measure how many directors agree to review actual lead quality with sales.'
 },
 'CT-R111':{
  key:'fx', guides:[['How to reach the CFO','/articles/get-meetings-with-cfos-b2b/'],['Financial services appointment setting case study','/case-studies/financial-services-appointment-setting/']],practice:'Treasury call',who:'Controller',head:'Foreign exchange',accent:'cold calling script',
  title:'Foreign Exchange Cold Calling Script for Importers and Exporters',
  desc:'Use this FX sales script to reach the person booking a currency payment. Compare two CAD quotes for the same USD invoice, including separate fees.',
  intro:'Ask who books the currency for the next supplier payment. If they already use a bank, find out whether they can consider a second quote before the payment is booked.',
  line:'Hi [Name], it’s [Rep] with [FX firm]. When a U.S. supplier invoices you in U.S. dollars, who arranges the exchange on your end?',
  options:[
   ['Use our bank','We buy through our bank.','When you have a payment coming up, are you allowed to get a second price?','Respect an exclusive banking arrangement.'],
   ['Already booked','We bought the dollars yesterday.','Got it. Is there another invoice you’d want to compare, or should I leave it there?','Only follow up if the buyer names another opportunity.'],
   ['Send a rate','What’s your rate today?','Are you buying or selling U.S. dollars, and when do you need the funds?','Let the dealing desk provide a current price.']
  ],
  stat:'Can a better rate cost more?',evidence:'For example, buying US$10,000 at 1.3600 plus a C$25 fee costs C$13,625. At 1.3610 with no extra fee, the total is C$13,610. The second quote costs C$15 less.',
  context:'The ',ref:'Bank of Canada’s daily rates',suffix:' are indicative averages. Ask each provider for a price on the same transaction.',
  source:'https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/',proof:'/services/financial-services-appointment-setting/',proofLabel:'Calling finance teams',
  cite:'CallTeam FX example using fictional CAD per USD prices and separate fees. The calculator does not fetch live rates.',
  scriptTitle:'An importer who likes their bank',scriptLead:'The controller can compare a price on Wednesday before authorizing the transfer.',
  whoText:'A controller, treasury lead or owner who buys currency. Accounts payable may only enter invoices.',advice:'“We pay in USD” can also mean the company uses a USD balance. Find out whether there is an exchange to quote.',
  full:'Hi [Name], [Rep] from [FX firm]. Do you buy U.S. dollars for supplier payments or use dollars you already have?\n\nBuyer: A bit of both. We buy the difference through our bank.\nYou: When will you know how much you need next?\nBuyer: Wednesday morning, once we see what came in.\nYou: Would a second quote be useful before you book? We can show the full Canadian dollar cost, including our fee.\nBuyer: Sure. Call before ten, Calgary time.\nYou: Would nine thirty on Wednesday work for a call with our desk?\nBuyer: Yes, that works.\n\n[If incoming USD covers the whole invoice]\nBuyer: Looks like we won’t need to buy this time.\nYou: Thanks for the update. I’ll take the quote request off the desk’s list.',
  toolUse:'calculate',benefit:'Compare both total CAD outlays after separate fees, including cases where the lower rate costs more.',
  toolTitle:'Compare two quotes for buying USD',toolNav:'Compare FX quotes',method:'Multiply the USD amount by each CAD per USD rate, then add any separate CAD fee once. Match the amount delivered, quote time and settlement date. These are sample rates.',
  fields:[['US dollars to buy','10000'],['Quote A · CAD per USD','1.3600'],['A · extra fee (CAD)','25'],['Quote B · CAD per USD','1.3610'],['B · extra fee (CAD)','0']],output:'Total CAD cost',copy:'Copy totals',
  decision:['Exporter call','What changes when a company sells USD?','A Canadian exporter receiving USD may convert only the portion needed for payroll. Ask about the amount they keep first.','Try this with an exporter','When your U.S. customers pay, how much stays in dollars for supplier bills?','Compare net CAD received on a sale. The calculator above covers purchases only.'],
  qualify:'What to confirm with treasury',questions:['Which currency are you buying and which are you selling?','How much do you expect to exchange after using your existing balance?','When must the supplier receive the funds?','Who approves a new provider?'],
  worksheet:'Example for the FX desk',notes:[['Direction','Buy USD with CAD for a supplier invoice.'],['Amount','Controller will confirm the balance Wednesday morning.'],['Callback','9:30 a.m. Calgary time on Wednesday, before booking. Confirm the settlement date.']],
  objections:[['We’re locked into a contract.','Thanks for clarifying. I’ll leave this with your current provider.'],['Can you beat the rate?','I can ask our desk to quote the same amount and date. Then you can compare the full cost.'],['I don’t share bank details.','That’s fine. We only need the currency pair and an approximate amount for this conversation.']],
  alternatives:[['Short opening','Who checks the Canadian dollar cost before your team pays a U.S. invoice?'],['Exporter opening','Hi [Name], [Rep] at [FX firm]. When your customers pay in USD, who decides when to convert the receipts?'],['Voicemail','Hi [Name], it’s [Rep] at [FX firm]. If you compare currency quotes before a supplier payment, I can arrange a call with our desk. Reach me at [number].']],
  mail:'Subject: Wednesday’s USD purchase\n\nHi [Name], our desk will call at 9:30 a.m. Calgary time. We’ll confirm the amount, delivery date and total CAD cost. Please keep banking details out of email.',
  faqTitle:'Calling about an FX payment',faqs:[
   ['What does CAD per USD mean?','It is the Canadian dollar cost of one U.S. dollar. At 1.36, buying US$100 costs C$136 before any separate fee.'],
   ['Can I use a published daily average as a quote?','A daily average is a reference point. Ask how long the provider will honour its price for this payment.'],
   ['What if the fee is already in the rate?','Enter zero for the separate fee. Adding the same charge twice overstates the cost.'],
   ['What if the quotes have different delivery dates?','Request prices for the same settlement date and the same amount reaching the supplier before comparing totals.'],
   ['What makes an FX callback worth booking?','The buyer expects to exchange currency, can consider another provider and agrees to speak before committing the transaction.']
  ],
  plan:'Separate importers buying USD from exporters converting receipts. Give callers a clear way to reach your dealing desk.',
  about:'For an FX provider, we can confirm the currency direction and arrange a call before the buyer’s payment deadline. Your desk handles pricing.',
  demo:'Play a controller who prefers the bank and hear how we handle the call.',
  manager:'Could we route confirmed currency purchases to our desk before the buyer books? I’d separate those from companies that pay out of an existing USD balance.'
 },
 'CT-R095':{
  key:'guest',guides:[['When to book a software demo','/articles/qualify-software-demo-before-booking/'],['Booking meetings with SaaS buyers','/articles/b2b-appointment-setting-saas-companies/']],toolUse:'none',practice:'Hotel operations',who:'Front office manager',head:'Hotel guest messaging',accent:'cold call script',
  title:'Hotel Guest Messaging Cold Call Script for Front Desks',
  desc:'Sell hotel guest messaging software with a front desk call about one missed request. Try three buyer replies and a short shift-change demo.',
  intro:'Ask what happens to an unfinished guest request at shift change. If the next clerk has to chase housekeeping for an answer, show how they could check the status at the desk.',
  line:'Hi [Name], it’s [Rep] at [Company]. If a guest texts for towels five minutes before the desk changes shifts, how does the next person know they arrived?',
  options:[
   ['Already text','Guests can already text us.','Where would the evening clerk see whether someone delivered the towels?','Stay with the request after the first reply.'],
   ['Use the PMS','We put it in our property system.','Can housekeeping mark it done there, or does the desk update the note?','Find out who can update the request.'],
   ['Handled','We see the owner and delivery time in the same place.','That answers my question. I’ll let you get back to your guests.','Skip a demo that would repeat what they already do.']
  ],
  stat:'What should a hotel messaging demo show?',evidence:'Use a fictional request. One guest asks for a crib at 2:55. At 3:10 the new clerk needs to know who took the job, whether the crib arrived and who told the guest.',
  context:'For a checklist of inbox and routing features, see ',ref:'Mews’ guest messaging guide',suffix:'.',
  source:'https://www.mews.com/en/blog/best-guest-messaging-software',proof:'/articles/hospitality-technology-outbound-sales-playbook/',proofLabel:'Hospitality sales guide',
  cite:'CallTeam shift-change example. Track one fictional request from the first message to confirmation.',
  scriptTitle:'When the desk has to chase an answer',scriptLead:'The hotel has a shared inbox. Its housekeeping team works from a separate list.',
  whoText:'A front office manager or rooms director who can walk you through a shift change.',advice:'Listen for a repeated phone call, a handwritten reminder or a guest who has to ask twice.',
  full:'Hi [Name], [Rep] at [Company]. When a guest asks for a crib just before shift change, what can the next clerk see?\n\nBuyer: They see the message. We radio housekeeping.\nYou: If the guest calls again, how do you know who took it?\nBuyer: We radio them again. That’s a pain during check-in.\nYou: Could we show your desk and housekeeping leads how one request moves between shifts? We can use a made-up room.\nBuyer: Try Tuesday after check-out.\nYou: Would 11:30 work for a ten-minute walkthrough?\nBuyer: Let me check with housekeeping first.\nYou: I’ll send you the two steps we want to test. Can you reply with a time that suits both teams?\nBuyer: Yes. Send that to the front office inbox.',
  decision:['Demo plan','Run the demo with two people','Have one person act as the desk clerk and another as housekeeping. Pause after the task is accepted, before anyone marks it delivered.','Ask the incoming clerk','If the guest called right now, what could you tell them without using the radio?','The demo works if the clerk can answer accurately, including when the job is still open.'],
  qualify:'Follow a request across teams',questions:['Where do requests arrive during the busiest hour?','How does a runner accept the task?','What happens to unfinished requests overnight?','Who follows up with the guest?'],
  worksheet:'Example demo brief',notes:[['Current setup','Shared inbox at reception, radio for housekeeping.'],['Friction','The desk calls twice when shifts overlap.'],['Next step','Confirm Tuesday with both leads. Use a sample room and guest.']],
  objections:[['The desk is swamped.','I’ll keep out of check-in. When is the front office manager usually free?'],['Corporate chooses our software.','Does the property test changes before corporate signs off?'],['We can’t show guest messages.','We can run the whole example with a fictional reservation.']],
  alternatives:[['Short opening','How does your evening shift find guest requests that are still open?'],['Voicemail','Hi [Name], [Rep] with [Company]. I’m calling about requests that move from reception to housekeeping during check-in. You can reach me at [number].'],['Housekeeping supervisor','When a runner delivers an item, how does reception find out?']],
  mail:'Subject: A shift-change demo for [Hotel]\n\nHi [Name], we’ll use a sample room to show a request coming in, a runner accepting it and reception confirming delivery. Can your housekeeping lead join us?',
  faqTitle:'Selling to hotel teams',faqs:[
   ['Should I call the general manager first?','At a small property the GM may run the desk. At a larger hotel start with the manager responsible for the arrival experience.'],
   ['Does a shared inbox solve the whole problem?','It can if staff can also assign the task, see progress and confirm completion. Ask the hotel to describe its current setup.'],
   ['How should I handle a PMS integration question?','Record the system and the specific action staff need. Verify support with your product team before promising an integration.'],
   ['Should I mention a bad guest review?','Avoid putting the manager on the defensive. Ask a neutral question about a common service request.'],
   ['When should I offer a demo?','Offer one when the manager identifies a delay and can bring the people who handle that part of the stay.']
  ],
  plan:'Group properties by who controls technology purchases. Pick a guest request that both teams recognize.',
  about:'For a hotel software company, we can arrange a walkthrough with the people who answer guest messages and the staff who complete requests.',
  demo:'Hear us call a front office manager who already has a shared inbox.',
  manager:'Could we test a shift-change demo with independent hotels? I’d count meetings where both the desk and the team delivering the request can attend.'
 },
 'CT-R098':{
  key:'hvac',guides:[['Calling when another contractor is in place','/articles/cold-call-prospects-existing-vendor/'],['What to hand over before an appointment','/articles/how-to-hand-off-qualified-appointment-from-sdr-to-sales/']],toolUse:'none',practice:'Facilities call',who:'Facilities manager',head:'Commercial HVAC',accent:'maintenance cold call script',
  title:'Commercial HVAC Cold Call Script for Maintenance Contracts',
  desc:'Call a facilities manager about commercial HVAC maintenance. Ask which units the service agreement covers, handle an existing contractor and time a site visit.',
  intro:'Ask whether the latest equipment appears on the service list. A building can have a maintenance contractor and still have an open question about a new unit.',
  line:'Hi [Name], [Rep] with [Contractor]. When a tenant adds a rooftop unit, who checks that it’s on the service list?',
  options:[
   ['Under contract','We have a contractor already.','Do they update the equipment list after a tenant renovation, or does your team do that?','Let the manager describe how coverage gets confirmed.'],
   ['Landlord handles it','The landlord looks after the roof.','Does building management also arrange service for the units inside your space?','Find out which equipment, if any, the tenant controls.'],
   ['All included','We checked every unit last month.','Thanks for clearing that up. I’ll leave you to it.','Close the call unless they invite another bid.']
  ],
  stat:'When should you ask for a site visit?',evidence:'Suppose a property has ten rooftop units and the service list shows eight. The other two could be covered under a separate agreement. Ask the manager to check before offering a visit.',
  context:'Scope varies by agreement. ',ref:'Trane describes several commercial service options',suffix:'.',
  source:'https://www.trane.com/commercial/north-america/us/en/services/maintenance-repair-services/hvac-maintenance/service-agreements.html',proof:'/articles/facilities-services-lead-generation-playbook/',proofLabel:'Facilities services guide',
  cite:'CallTeam maintenance example. A difference between the current equipment count and a service list calls for a scope check.',
  scriptTitle:'Two new units after a tenant renovation',scriptLead:'The manager needs to check the installer’s paperwork before anyone prices the work.',
  whoText:'The facilities manager, property manager or building operator responsible for the service contract.',advice:'A warranty, an installation invoice and a maintenance schedule answer different questions. Ask where routine service is recorded.',
  full:'Hi [Name], [Rep] at [Contractor]. When did you last compare the rooftop equipment list with the units your contractor services?\n\nBuyer: We checked in May, then a tenant added two more.\nYou: Who handles routine service on those two?\nBuyer: I’ll have to check what the installer included.\nYou: When will you have the paperwork handy?\nBuyer: Thursday.\nYou: Could I call Friday morning? If there’s a gap, we can talk through what you’d want priced.\nBuyer: Call me at nine.\n\n[On Friday, if the installer covers both units]\nYou: Glad you found the agreement. Do you expect to tender the whole building together next year?\nBuyer: No, we’ll keep the same contractor.\nYou: Thanks for checking. I’ll close this out.',
  decision:['Renewal timing','The renewal date can be too late','A contract may renew in October while the team chooses bidders in June. Find out when they will accept a new name.','Ask about the next bid','When do you decide which contractors get the equipment list for pricing?','If they name a month, ask whether they want you to call before then.'],
  qualify:'Before you send a technician',questions:['Which site and equipment are under review?','Who is responsible for routine maintenance?','What is included in the current visit schedule?','Who can authorize access and approve the scope?'],
  worksheet:'Example for the service manager',notes:[['Site change','Two rooftop units added after the May review.'],['Open question','Manager checks installer agreement Thursday.'],['Next contact','Friday at 9 a.m. by phone. No site visit booked.']],
  objections:[['Everything is under warranty.','Who schedules the regular maintenance while the warranty is in place?'],['Just send your hourly rate.','Is that for a repair call or for scheduled maintenance? I’ll get you the right information.'],['We use a vendor portal.','Which service category should I register under for this property?']],
  alternatives:[['Short opening','Who keeps the service contractor’s equipment list up to date?'],['Voicemail','Hi [Name], [Rep] at [Contractor]. We service commercial rooftop equipment in [area]. I’m calling about maintenance after tenant renovations. My number is [number].'],['Property manager','Across your buildings, does each site arrange maintenance or do you tender the whole portfolio together?']],
  mail:'Subject: Service coverage for the two new units\n\nHi [Name], thanks for checking the installer’s agreement. I’ll call Friday at nine. If you need a separate maintenance price, we can confirm the equipment and visit schedule then.',
  faqTitle:'Winning maintenance work',faqs:[
   ['What if the building already has a service agreement?','Find out if the manager wants another price at renewal or has a specific need today. Leave the account alone if both answers are no.'],
   ['Which details matter before quoting?','Confirm equipment types, quantities, access, visit frequency and exclusions with your service team.'],
   ['Should I lead with energy savings?','Only use savings you can support for that building. A question about the current schedule is easier for the manager to answer.'],
   ['What if the buyer needs an urgent repair?','Follow your company’s service dispatch process. Keep emergency requests separate from maintenance sales appointments.'],
   ['When is a walkthrough confirmed?','Record the property, purpose, time, site contact and access approval. A promise to check the paperwork is still a phone follow-up.']
  ],
  plan:'Start with properties inside your service area. Identify who awards the work and when they invite contractors to quote.',
  about:'For an HVAC contractor, we can confirm which properties accept bids and schedule site visits with the person who controls access.',
  demo:'Try a call with a property manager midway through a service contract.',
  manager:'Could we prioritize sites with recent tenant changes? Let’s separate confirmed walkthroughs, vendor registration and future bid dates.'
 }
};
for(const g of Object.values(guides)){
 g.updated='2026-12-17';
 g.quote='Get a written quote';
 g.evidenceType='example';
 g.unit='Worked example';
 if(g.key==='paid')g.fields=g.fields.map((f,i)=>f.concat(i===0?['0.01','100000000','0.01']:[i===1?'1':'0','10000000','1']));
 if(g.key==='fx')g.fields=g.fields.map((f,i)=>f.concat(i%2?['0.000001','100','0.000001']:[i===0?'0.01':'0','100000000','0.01']));
}
module.exports=guides;
