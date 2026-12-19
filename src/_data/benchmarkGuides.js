'use strict';
const e = require('./callEvidence');
const rates = require('./campaignRates');
const site = require('./site.json');
const author = require('./authors.json').harjSingh;
const report='/resources/b2b-cold-calling-report/';
const doi='https://doi.org/10.5281/zenodo.24895572';
const checked='2026-12-15';
const guides={
  tele:{
    slug:'best-b2b-telemarketing-companies',
    title:'7 Best B2B Telemarketing Companies in 2027 | Cost & Call Quality',
    description:'Compare 7 B2B telemarketing companies in the US and Canada by cost, caller coverage, voicemail and handoff. Calculate your cost per qualified meeting held.',
    heading:'7 B2B telemarketing companies',accent:'compared for 2027',
    label:'Agency buying guide',short:'B2B telemarketing',action:'Compare 7 agencies',
    answer:'Choose CallTeam for live calls, repeat attempts and a written handoff to sales. Choose Callbox for multilingual outreach or SalesRoads for a dedicated rep. Ask every agency what you pay when a buyer misses a meeting.',
    proof:['15 qualified demos in 90 days','/case-studies/fintech-payment-platform-appointment-setting/','A payments platform closed three deals after CallTeam reached merchants ready to review their payment setup.'],
    figure:'What does one meeting cost?',metric:'Qualified meetings held',picks:[5,8,10],initial:8,
    unit:'Cost per qualified meeting held · USD',
    note:'The first fee uses CallTeam’s US starting price with a ready list. The other fees and all meeting counts are examples.',
    table:'Which agency fits your calling campaign?',
    method:'We checked each provider’s published offer, billing unit and calling scope. CallTeam sells managed calling and publishes this comparison. Prices are in US dollars unless marked otherwise. Rows reflect different ways to buy, with no paid placements or vendor scores.',
    headers:['Agency','Choose it for','Published price','Calling and voicemail','Ask before signing'],
    rows:[
      ['CallTeam','Calling a defined market, qualifying buyers and handing meetings to your reps.', 'From '+rates.us+'/month in the US or '+rates.ca+'/month in Canada with a ready list. New data costs extra.', 'Live callers leave a personal message or an approved prerecorded drop after reaching voicemail.', 'Which contacts need research, and what will my rep see in the CRM?',[['Pricing and scope','/pricing/']]],
      ['Leadium','A US team on a flexible monthly agreement.', 'US$3,500–$5,000/month in its comparison. Confirm the package for your list.', 'Phone outreach is available. Get the voicemail method in writing.', 'How many hours go to live calling versus other channels?',[['Monthly range','https://www.leadium.com/alternatives/appointment-setter-online'],['Terms','https://www.leadium.com/pricing']]],
      ['SalesRoads','A dedicated SDR with coaching and list support.', 'US$11,950 every four weeks in the one-rep example.', 'Live outbound calls. Confirm personal messages and drop access.', 'Does the agreement bill 13 times over 52 weeks?',[['Rep calculator','https://salesroads.com/pricing/']]],
      ['Callbox','Coordinating several channels or languages.', 'From US$7,667/month for one campaign team. Final price depends on coverage.', 'An SDR works across channels. Confirm calling hours and voicemail by language.', 'Can one team cover both territories and both buyer groups?',[['Pod estimate','https://www.callboxinc.com/lead-generation-pricing/'],['USD terms','https://www.callboxinc.com/faqs/lead-pricing/']]],
      ['SalesHive','A dedicated caller with a strategist and prospect data.', 'Custom monthly or annual quote. Location, channels and volume affect the fee.', 'Starter is phone-only. Ask whether the rep records individual messages or uses drops.', 'How many daily touches are actual calls to my accounts?',[['Plans','https://saleshive.com/pricing/']]],
      ['Intelemark','An initial calling test with staffed hours.', 'Custom quote based on hours and staffing. Its test starts with at least two callers.', 'Human callers. Confirm the voicemail policy and retry schedule.', 'How many paid hours cover training, dialing and notes?',[['Test campaign','https://www.intelemark.com/services/b2b-appointment-setting/']]],
      ['Belkins','A managed campaign that combines calling with email and LinkedIn.', 'Request a quote for phone coverage. Its separate US$750 starting price per meeting covers email and LinkedIn.', 'The managed offer lists calls and voicemail. Confirm which package and method apply.', 'Is phone outreach on the order form or an optional add-on?',[['Managed plans','https://belkins.io/pricing'],['Channel exclusions','https://belkins.io/pay-per-appointment']]]
    ],
    fine:'A personal voicemail is spoken by the caller for one prospect. A drop plays an approved recording once the rep reaches voicemail. An unconfirmed feature means the sources did not establish the service terms. Ask for an example of each method the team will use.',
    calc:'Monthly fee or pay per meeting?',intro:'Put both offers in the same currency and month. Count only meetings that took place and met your written criteria. The sample per-meeting fee is illustrative.',
    fields:[['monthly','Monthly campaign fee',4000,0,1000000],['extra','List and setup this month',0,0,1000000],['count','Qualified meetings held',8,0,10000,1],['rate','Fee per qualified meeting',600,0,1000000],['fixed','Other fees on that offer',0,0,1000000]],
    defaults:['$500','per qualified meeting on the monthly plan','$4,000 monthly vs. $4,800 per-meeting total.'],
    formula:'Monthly cost per meeting = (campaign fee + extras) ÷ qualified meetings held. The other offer costs its fixed fees plus the rate times the same meeting count.',
    decision:'Three questions that change the bill',
    steps:[['What is a month?','A US$11,950 four-week fee costs US$155,350 across 52 weeks. Divide by 12 for a monthly equivalent of US$12,945.83. Multiplying by 12 would miss a full invoice.'],['What happens after a no-show?','Belkins’ separate starter package begins at US$9,000 for ten appointments including setup. It restores missed slots for rescheduling. Check the channel before comparing that package with a calling team.'],['What does sales accept?','Give finalists the same five accounts. Ask each to walk through one call, one voicemail and one disqualification. Reject a sample handoff that omits the buyer’s reason for meeting.']],
    example:'A fleet manager already has a shop',quote:'“If your regular shop has a two-week wait, who approves a second estimate for a service van?”',
    actionText:'If the fleet manager names the operations director, confirm whether a repair is pending. Log the vehicle, timing and decision maker. A request for a price list stays in follow-up until a buyer agrees to meet.',
    study:'The gap between a connect and a conversation',finding:'Six callers recorded 3,523 dialer connects, 1,023 conversations and 201 calls marked booked. A provider reporting connects alone would leave you with no count of substantive conversations.',
    lesson:'Ask for each stage on a weekly dashboard. Match meeting attendance and sales acceptance against your own calendar before calculating the cost of a result.',
    video:['cold-call-voicemail-demo','b2b-voicemail-example','Hear a fleet repair voicemail',1920,1080,'0:20'],
    about:'Clients can bring a list or ask us to research one. Our callers log the buyer’s response, leave a personal voicemail or approved drop when appropriate, and review outcomes with the client every week. For fleet work, the handoff includes who can approve another repair estimate.',
    faqs:[
      ['Which B2B telemarketing company should I hire for a small pilot?','Ask Intelemark to price a staffed test or ask Leadium for a monthly scope. If you have a list ready, request CallTeam’s calling plan and compare the total commitment, including setup.'],
      ['Does CallTeam charge per appointment?','CallTeam charges for managed campaign work. Most programs start with three months. Confirm the term, list costs, scope and billing currency in your written quote.'],
      ['How do I compare call quality across agencies?','Review the opening, the question that uncovered the need and the exact next step from the same sample account. Then ask sales whether they could run the meeting from the notes.'],
      ['Do all agencies include voicemail drops?','Providers describe voicemail differently. Ask who records the message, when a caller uses it and whether the CRM distinguishes a live message from a prerecorded drop.'],
      ['Which provider can call in more than one language?','Callbox lists multilingual coverage. Ask for sample calls in each required language and confirm who handles replies. CallTeam’s calling service is in English.'],
      ['Can a telemarketing company work old leads?','Yes. Separate prior buyers, stalled opportunities and unworked inquiries. Give the caller the last contact date, reason the conversation stopped and accounts to exclude.']
    ],
    links:[['Hire CallTeam for B2B telemarketing','/services/b2b-telemarketing/'],['Compare pay-per-appointment offers','/resources/best-pay-per-appointment-companies/'],['Check two proposals side by side','/lead-generation-proposal-comparison/']],
    cta:'Discuss your calling brief',quoteCTA:['telemarketing-guide','Telemarketing agency comparison','Want CallTeam’s price in writing?','Get the monthly fee, call volume, list costs and meeting criteria for the accounts you want to win.']
  },
  sched:{
    slug:'best-b2b-appointment-setting-software',
    title:'Best B2B Appointment Setting Software for 2027 | 5 Platforms',
    description:'Compare five B2B appointment setting platforms by routing, round robin and annual cost. Price your team and see when a booking link needs a human follow-up.',
    heading:'Best B2B appointment setting software',accent:'for 2027',
    label:'Scheduling platforms',short:'Appointment setting software',action:'Compare 5 platforms',
    answer:'For a shared booking link, start with SavvyCal Basic. Choose Calendly Teams if your form needs to qualify and route buyers. Consider Chili Piper Growth when a missed demo needs an automated follow-up from the right rep.',
    proof:['11 demos booked. Four opportunities.','/case-studies/saas-demo-appointment-setting/','CallTeam booked 11 qualified demos in 90 days for a real estate data platform. Two buyers became customers within six months.'],
    figure:'What will your team pay?',metric:'Paid hosts',picks:[3,5,10],initial:5,unit:'Monthly equivalent · annual billing · USD',
    note:'Four per-seat plans shown. Chili Piper starts at US$1,250 a month for up to 15 seats and appears in the full comparison.',
    table:'Five ways to get a buyer on the right calendar',
    method:'We chose tools that assign meetings across a sales team. Prices use annual billing in USD, before tax. We compared team scheduling, routing and follow-up using the plans linked below. These are published features, not results from a software trial.',
    headers:['Platform and plan','Monthly equivalent','5 hosts / year','Best use','Trial question'],
    plans:[
      ['SavvyCal','Basic',10,'Round robin and shared availability for a team that already knows who should meet.','Can a buyer pick a time when the rep and a technical specialist are both free?',[['Basic plan','https://savvycal.com/pricing']]],
      ['Cal.com','Teams',12,'A single team that needs weighted availability, shared links and recurring events.','Can you favour the available rep without overloading the same person?',[['Teams pricing','https://cal.com/pricing']]],
      ['Calendly','Teams',16,'Qualifying a form submission and assigning it to the right team before scheduling.','Does a current account reach the right owner on your CRM plan?',[['Teams pricing','https://calendly.com/pricing/'],['Routing setup','https://calendly.com/help/how-to-create-a-routing-form']]],
      ['YouCanBookMe','Team',16.2,'A shared calendar page with round robin and a choice of billing terms.','Which calendars block time when a host is travelling?',[['Team rates','https://youcanbook.me/blog/how-to-set-up-team-scheduling'],['Features','https://youcanbook.me/pricing']]],
      ['Chili Piper','Growth',45,'Routing inbound requests, tracking abandonment and following up on missed meetings.','Which workflows consume credits and what happens when the annual pool runs out?',[['Platform terms','https://www.chilipiper.com/pricing']],1250,15]
    ],
    fine:'One host means one paid team member. YouCanBookMe asks teams of 50 or more to contact sales. The Growth estimate includes the first 15 seats, then adds US$45 a month for each extra seat. Confirm credit limits, CRM requirements and any negotiated volume prices before signing.',
    calc:'What does each attended demo cost?',intro:'Select a plan and enter your own meeting counts. Compare the subscription cost with the full cost of qualifying and following up with buyers.',
    fields:[['seats','Paid hosts',5,1,1000,1],['booked','Monthly bookings',20,0,100000,1],['held','Meetings held',15,0,100000,1],['extra','Monthly labour and extras',0,0,1000000]],
    defaults:['$5.33','per attended meeting','$80 per month for five Calendly Teams hosts. 75% attendance.'],
    formula:'Cost per attended meeting = (monthly software + monthly labour and extras) ÷ meetings held. Attendance = held ÷ booked. Include prospecting time if you pay for it.',
    decision:'Run three test bookings before you buy',
    steps:[['An existing customer','Use a test contact assigned to a named rep. Check whether the request stays with that owner and whether the system creates a duplicate record.'],['Two buyers in different territories','Enter a Canadian request and a US request five minutes apart. Confirm the correct time zone, available rep and meeting type for both invitations.'],['A buyer who reschedules twice','Move one appointment twice and then cancel it. Your CRM should show one opportunity, the latest status and a follow-up owner. Counting all three invitations inflates the result.']],
    example:'What belongs in a demo invitation?',quote:'“Could you bring one invoice that got stuck so we can trace where the approval stalled?”',
    actionText:'Record the controller as the buyer and the delayed approval as the reason for meeting. Ask who signs off on a change. The rep can open the demo with the invoice instead of repeating discovery.',
    study:'What a booked meeting tells you',finding:'In the 24,901-dial study, 201 calls carried a booking flag. Those records included 194 name-based identifiers. A name alone cannot identify a unique person or calendar event.',
    lesson:'Keep a stable meeting ID across time changes. Count a held meeting once and record separately whether sales accepted it as an opportunity.',
    video:['sales-meeting-handoff','sales-meeting-handoff','See what to give the rep before a demo',1080,1920,'0:31'],
    about:'For a software campaign, our team can research accounts, speak with the buyer and schedule the demo on your calendar. Your rep gets the use case, who is attending and the questions that remain. We review buyer feedback and next steps with you each week.',
    faqs:[
      ['What is the best B2B appointment setting platform for a small team?','SavvyCal Basic is the least expensive shared scheduling plan here at US$10 per paid host per month billed annually. Cal.com Teams is worth comparing for recurring appointments and team templates.'],
      ['Can a scheduling platform find prospects for me?','A booking link helps interested buyers choose a time. If your calendar is empty because nobody reaches the target accounts, assign prospecting and qualification to an internal rep or a managed calling team.'],
      ['What is the difference between round robin and lead routing?','Round robin distributes meetings among eligible reps. Routing decides who is eligible, using information such as territory, existing account ownership or product interest.'],
      ['When is a more expensive routing platform worth it?','Estimate the extra monthly cost and divide it by the expected contribution from each additional attended demo. Compare that threshold with actual lost bookings before upgrading.'],
      ['How should I measure no-shows?','Pick a period of completed meeting dates. Exclude future bookings and separate cancellations from no-shows. Count a rescheduled meeting once using its final status.'],
      ['Should I pay for hosts who only attend occasionally?','Check whether the specialist needs a calendar connection, a personal scheduling link or only an invitation. Ask the vendor which role requires a paid seat.']
    ],
    links:[['Compare appointment setting agencies','/articles/best-b2b-appointment-setting-companies/'],['See a CRM handoff','/articles/appointment-setting-crm-integration/'],['Check meeting quality','/b2b-meeting-quality-check/']],
    cta:'Discuss demo qualification',quoteCTA:['scheduling-guide','Appointment setting software comparison','Need buyers for those calendar slots?','Get a quote for live prospecting, qualification and appointment setting. Your team runs the demos.']
  },
  center:{
    slug:'best-call-center-crm-software',
    title:'Best Affordable Call Center CRM Software for 2027 | CallTeam',
    description:'Compare call center CRM costs for 3, 5 or 10 agents. Add phone charges, check minimum seats and see which plans include power dialing and voicemail drops.',
    heading:'Affordable call center CRM software',accent:'for 2027',
    label:'Outbound sales teams',short:'Call center CRM',action:'Compare 5 setups',
    answer:'Bigin Express has the lowest base price here. Freshsales Growth combines phone, email and chat. For a team that works through call lists and leaves prerecorded voicemail, compare Close Growth with the cost of adding a separate dialer.',
    proof:['36 appointments in six months','/case-studies/maxwell-realty-canada-appointment-setting/','CallTeam reached prospects with commercial property needs for MaxWell Realty Canada. The result counts bookings, not completed transactions.'],
    figure:'What do the licenses cost?',metric:'Calling agents',picks:[3,5,10],initial:3,unit:'Monthly equivalent · annual billing · USD',
    note:'Base licenses only. Quote phone numbers, usage and add-ons separately. Pipedrive totals include Aircall Essentials with its three-license minimum.',
    table:'Which call center CRM fits the whole team?',
    method:'We priced five configurations across four CRMs for small outbound teams. Each row covers a way to call and log the result. Annual rates are in US dollars before taxes, phone usage, extra numbers or onboarding.',
    headers:['CRM and plan','Base monthly price','5 agents / year','Calling workflow','Check before buying'],
    plans:[
      ['Bigin','Express',7,'A simple contact pipeline with built-in telephony for a team making individual calls.','Price local numbers and calling credits. Check whether reps can find an overdue callback in one view.',[['Express','https://www.bigin.com/pricing.html'],['Phone guide','https://www.bigin.com/features/built-in-cloud-telephony.html']]],
      ['Freshsales','Growth',9,'Phone, chat and email on one customer record for reps handling several types of inquiry.','Check phone credit costs and ask for the exact plan that covers any dialer you need.',[['Growth','https://www.freshworks.com/crm/pricing/'],['Voice credits','https://crmsupport.freshworks.com/support/solutions/articles/50000014392-buy-phone-credits']]],
      ['Close','Essentials',35,'Shared leads, built-in calling and team reporting for manual outreach.','Add calling costs. If reps need a power dialer or recorded drops, price Growth before comparing.',[['Plans','https://close.com/pricing'],['Calling setup','https://help.close.com/feature-guide/calling/setting-up-calling']]],
      ['Pipedrive','Lite + Aircall Essentials',14,'An existing Pipedrive team that wants a separate business phone system and call logging.','Confirm integration access for both plans. Aircall Professional adds power dialing at a higher price.',[['Lite rate','https://www.pipedrive.com/en/blog/microsoft-dynamics-vs-salesforce'],['Phone','https://aircall.io/pricing/'],['Integration','https://support.pipedrive.com/en/article/marketplace-integration-aircall']],0,0,30,3],
      ['Close','Growth',99,'Built-in power dialing and prerecorded voicemail drops for reps working a list.','Compare time saved per caller against the US$64 monthly upgrade from Essentials. Usage still affects the bill.',[['Dialer and drops','https://close.com/pricing'],['Phone features','https://help.close.com/feature-guide/calling/setting-up-calling']]]
    ],
    fine:'The Pipedrive example combines two vendor subscriptions. One user pays a modeled US$104 a month for US$14 of CRM access and three US$30 phone licenses. At three users the same setup costs US$132 in total. Ask for written confirmation of integration eligibility.',
    calc:'Build your monthly phone and CRM budget',intro:'Choose a setup. Add only minutes you pay for beyond your included allowance. Enter phone numbers, recording, transcription and other recurring fees as a team total.',
    fields:[['seats','Calling agents',3,1,1000,1],['minutes','Extra minutes per agent',500,0,100000,1],['rate','Cost per minute in USD',0.02,0,10,0.001],['extra','Other monthly fees in USD',0,0,1000000]],
    defaults:['$51','per month for the team','$21 in Bigin licenses plus $30 in sample usage.'],
    formula:'Monthly cost = licenses + (agents × extra minutes per agent × rate) + other fees. The default US$0.02 is an example. Use the rate from your phone agreement.',
    decision:'Can another caller pick up the account?',
    steps:[['Assign a callback across shifts','Give a buyer a Tuesday 10 a.m. Eastern callback. Reassign the contact and check that the next rep sees the local time, previous conversation and reason for calling.'],['Record two different voicemail outcomes','Leave a personal message on a test line, then use an approved recording if the plan permits it. Check whether a manager can tell the two outcomes apart and find who placed each call.'],['Reconcile the activity report','Compare the raw call history with the manager dashboard. A voicemail should not count as a conversation. Export the records and check that a retry keeps the same contact ID.']],
    example:'A callback needs an owner and a reason',quote:'“Would Tuesday at ten Eastern work? We could pick up where we left off on invoice approvals across your branches.”',
    actionText:'Save the agreed time, the branch issue and the next caller. Mark the record as a callback. Only change it to a booked meeting when the buyer agrees to the next sales conversation.',
    study:'Why the callback queue deserves a trial',finding:'Of 201 calls marked booked, 149 came on the first observed attempt and 52 came later. Ten of those later bookings followed outcomes other than an unanswered dial.',
    lesson:'Export a week of calls. Group by prospect, number and sequence so a supervisor can see the earlier attempt and the event that followed. Use the same sample records for each trial.',
    video:['call-me-next-week','call-me-next-week','Hear how a rep confirms a callback',1080,1920,'0:30'],
    about:'We work from a client list or research new contacts, record outcomes in the CRM and agree on the next call. For example, a salesperson can see why a controller requested a callback and who owns it. Clients review call activity and booked meetings with us each week.',
    faqs:[
      ['What is the cheapest call center CRM for three agents?','Among these setups, Bigin Express costs US$21 a month for three users billed yearly. Freshsales Growth costs US$27. Compare the phone charges for your actual call destinations before deciding.'],
      ['Can I use a CRM instead of a dialer?','A CRM with calling can handle individual calls. A power dialer moves through a list automatically. Test both workflows using the same sample list and compare conversations per paid hour.'],
      ['Which plan includes voicemail drops?','Close lists voicemail drops and the power dialer on Growth and Scale. Ask other providers to demonstrate the specific plan and confirm where recordings and usage charges appear.'],
      ['What does an outbound call center CRM cost for ten agents?','At annual rates, ten Bigin Express seats cost US$70 a month. Ten Close Growth seats cost US$990. These plans offer different dialing capabilities. Add chargeable phone usage to both.'],
      ['How can a small team avoid paying for unused phone seats?','Ask for the minimum license count on both contracts. Include supervisors, shared numbers and users who only need reports. Check when you can remove a seat.'],
      ['When should I outsource the calls?','If follow-up keeps slipping because your sellers are busy closing deals, compare the full cost of recruiting, coaching and managing callers with a managed campaign. Software prices alone leave out that work.']
    ],
    links:[['Compare dedicated dialers','/resources/best-cold-calling-dialers/'],['Compare outbound sales CRMs','/resources/best-crm-for-outbound-sales/'],['Check the cost of managed calling','/resources/b2b-cold-calling-pricing/']],
    cta:'Talk through your call workflow',quoteCTA:['call-center-crm','Call center CRM comparison','Who will work the call list?','Price a managed calling team that handles callbacks, records buyer feedback and puts qualified meetings on your calendar.']
  }
};
for(const [key,g] of Object.entries(guides)){
  g.key=key;
  g.path='/resources/'+g.slug+'/';
  const url=site.url+g.path;
  const usd=n=>'US$'+n.toLocaleString('en-US',{maximumFractionDigits:2});
  const rows=g.plans||g.rows;
  if(g.plans) g.rows=g.plans.map(([name,plan,rate,use,ask,links,base=0,included=0,line=0,min=0])=>
    [name+' '+plan,base?usd(base)+' for 15 seats, then '+usd(rate)+' per extra seat':usd(rate)+' per user'+(line?' + '+usd(line)+' per phone license (min. '+min+')':''),usd(12*(base+Math.max(0,5-included)*rate+line*Math.max(min,5))),use,ask,links]);

  g.chart=key==='tele'? [4000,5000,6000].map(n=>[usd(n)+' fee',n,usd(n/g.initial)]):g.plans.filter(p=>!p[6]).map(([name,plan,rate,,,,,,line=0,min=0])=>[name==='Close'?name+' '+plan:name==='Pipedrive'?'Pipedrive + Aircall':name,rate+line,usd(rate*g.initial+line*Math.max(min,g.initial))]);
  g.benchmark={
    tele:['One invoice, three answers','An agency bills US$4,000 for a month that produces 20 booked meetings. Sixteen buyers attend and your team accepts ten. That works out to US$200 per booking, US$250 per meeting held and US$400 per accepted meeting. Use the last figure to compare offers with the same acceptance rules.'],
    sched:['What does better attendance buy you?','Five Calendly Teams seats cost US$80 a month on annual billing. At 20 bookings and 12 attended meetings, the subscription costs US$6.67 per meeting held. Raising attendance to 16 brings that down to US$5 without buying another seat. Check missed reminders and time zones before changing tools.'],
    center:['How much time must the dialer save?','Five callers on Close Growth cost US$320 more per month than on Essentials. At an illustrative US$32 per paid hour, the upgrade must save ten hours a month across the team to cover the difference. That is six minutes per caller per day over 20 working days.']
  }[key];
  g.offer={
    tele:{
      title:'What does CallTeam take off your plate?',
      compare:'SalesRoads prices a dedicated rep in its example. Belkins offers a separate per-meeting plan for email and LinkedIn. If your sellers need someone to work a list by phone and stay with each prospect through the callback, compare the following work line by line.',
      scope:'We agree on target accounts and exclusions, write the opening and prepare answers to objections. Our callers qualify buyers, follow up by phone, leave personal voicemails or approved drops and book directly on your calendar. We confirm meetings, follow up on no-shows and review call results with you weekly.',
      service:['Managed outbound calling','/services/b2b-cold-calling/'],
      proof:'In our payments campaign, callers looked for merchants with a reason to review their payment setup. Three deals closed from 15 qualified demos. That’s one deal for every five demos in this campaign.',
      study:'How we qualified merchants',
      faq:['What is included in CallTeam’s monthly telemarketing fee?', 'With a ready list, the fee covers campaign planning, scripts, live calls, follow-up, qualification, calendar booking, CRM notes and weekly reporting. Ask for new data, extra markets, additional calling capacity and custom CRM work as separate line items.']
    },
    sched:{
      title:'Who gets the right buyer to the demo?',
      compare:'If buyers already request demos, Calendly Teams can route them. If the right accounts have yet to hear from you, keep your booking link and put a calling team in front of it.',
      scope:'CallTeam agrees on buyer roles with you, writes the call opening and follows up with prospects. We ask what the buyer wants to see, book directly on your calendar and confirm the meeting. If the buyer misses it, we call back. Your rep gets the use case and open questions in your CRM.',
      service:['B2B appointment setting','/services/b2b-appointment-setting/'],
      proof:'A real estate data platform was leading with a list of features. Our callers asked how buyers evaluated locations. The campaign produced 11 qualified demos and four sales opportunities. Two became customers within six months.',
      study:'How we changed the demo conversation',
      faq:['Can I keep my scheduling software and hire CallTeam to book demos?', 'Yes. You provide calendar and CRM access. We agree on qualification criteria, book with the appropriate seller and review results weekly. Confirm any custom routing or integration requirements in your quote.']
    },
    center:{
      title:'Who works the callback list?',
      compare:'Close Growth can help a staffed team dial faster. If the queue keeps growing because your reps spend the day in sales meetings, compare the cost of hiring and managing callers with a managed campaign.',
      scope:'CallTeam turns existing records into a calling plan. We agree on priorities and scripts, make live calls, leave personal messages or approved voicemail drops and schedule retries. We log buyer feedback, book qualified meetings and review your dashboard with you every week.',
      service:['Lead reactivation','/services/lead-reactivation/'],
      proof:'For MaxWell Realty Canada, a question about private listings gave the brokerage a specific reason to reconnect. We booked 36 appointments in six months. Robert Fyfe reported that the team closed deals from appointments within the first 30 days.',
      study:'Read Robert Fyfe’s review',
      faq:['Can CallTeam call leads already in our CRM?', 'Yes. Start with a list your team can share, exclude active opportunities and agree on who handles each outcome. Your seller receives the buyer’s reason for meeting, open questions and next steps. We quote custom CRM work separately.']
    }
  }[key];
  g.faqs.push(g.offer.faq);
  g.citation='CallTeam Research. 2027 B2B Cold Calling Report. Six US callers, October 23–December 1, 2026. '+doi;
  const refs=[site.url+report,site.url+'/pricing/',site.url+g.offer.service[1],doi,site.url+g.proof[1],...(key==='center'?[site.url+require('./maxwellTestimonial.json').permalink]:[]),...new Set(g.rows.flatMap(r=>r[5].map(([,u])=>new URL(u,site.url).href)))];
  const items=g.rows.map((r,i)=>({'@type':'ListItem',position:i+1,name:r[0],url:new URL(r[5][0][1],site.url).href}));
  g.schema={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url+'#webpage',url,name:g.title,description:g.description,inLanguage:'en',isPartOf:{'@id':site.websiteId},breadcrumb:{'@id':url+'#breadcrumbs'},mainEntity:{'@id':url+'#guide'}},
    {'@type':'Article','@id':url+'#guide',headline:g.heading+' '+g.accent,description:g.description,mainEntityOfPage:{'@id':url+'#webpage'},author:{'@type':'Person','@id':author.id,name:author.name,url:site.url+author.url},publisher:{'@id':site.organizationId},datePublished:checked,dateModified:checked,citation:refs,about:{'@id':url+'#options'}},
    {'@type':'ItemList','@id':url+'#options',name:g.table,itemListOrder:'https://schema.org/ItemListUnordered',numberOfItems:items.length,itemListElement:items},
    {'@type':'FAQPage','@id':url+'#questions',mainEntity:g.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[['Home','/'],['Outbound Sales Library','/resources/outbound-sales-library/'],[g.short,g.path]].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:site.url+p}))}
  ]};
}
module.exports=guides;
