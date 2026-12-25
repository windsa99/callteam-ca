'use strict';
// The public assessment, its files and the FAQ markup share the same sourced answers.
const site = require('./site.json');
const fees = require('./campaignRates');
const e = require('./callEvidence');
const study = require('./dialToClientStudy.json');
const reviewed = '2026-12-24';
const url = site.url + '/us-buyer-guide/';
const title = 'U.S. cold calling vendor assessment';
const sources = {
  us: ['U.S. service', '/b2b-lead-generation-usa/'],
  appt: ['Meeting process','/services/us-b2b-appointment-setting/'],
  terms: ['Pricing', '/pricing/'],
  fixed: ['One-time calls','/services/b2b-calling-projects/'],
  about: ['Campaign team','/about/#campaign-leadership'],
  list: ['Lead qualification','/services/b2b-lead-qualification/'],
  crm: ['Lead reactivation','/services/lead-reactivation/'],
  solo: ['Study methods','/resources/cold-call-to-signed-client-study/'],
  wider: ['U.S. study','/resources/b2b-cold-calling-report/'],
  client: ['Client case study','/case-studies/mainstreet-research-lead-generation/']
};
const sections = [
  ['Coverage', [
    ['locations','Where are your callers based?', 'Our callers work in the U.S. and Canada. Ask for a U.S.-based caller if you need one. We confirm availability before you sign.', 'us','Confirm in quote'],
    ['hours','Do you call in U.S. time zones?', 'Yes. We schedule calls in the buyer’s local business hours. Tell us which states and hours you need covered.', 'appt'],
    ['human','Will a person make the calls?', 'Yes. A live caller speaks with each buyer in English. AI can help with research and call preparation.', 'about'],
    ['lists','Can you call my existing list?', 'Yes. We can work from your CRM or a spreadsheet. We check for duplicates, active deals and contacts you want excluded.', 'list'],
    ['reopen','Can you follow up on old leads?', 'Yes. Share the last conversation and why it paused. We check whether the buyer still has a need and when to follow up.', 'crm']
  ]],
  ['Pricing', [
    ['rate','What does U.S. cold calling cost?', 'Managed calling starts at '+fees.us+' a month with a list ready to call. It includes planning, live calls, follow-up, qualification and booking.', 'terms'],
    ['length','How long is the initial commitment?', 'Most managed campaigns start with three months. At the starting rate, that is '+fees.usTerm+' before taxes and extras. Your quote sets the term.', 'terms','Confirm in quote'],
    ['project','Can I start with one short project?', 'Yes. We can quote a fixed fee for one list. Agree on attempts, callbacks, the report and the end date before work starts.', 'fixed','Confirm in quote'],
    ['extras','What costs extra?', 'New list research, data cleanup and extra calling coverage are quoted separately. Ask for each cost in writing.', 'us','Confirm in quote']
  ]],
  ['Delivery', [
    ['lead','Who manages my campaign?', 'Your CallTeam campaign lead agrees on targets and meeting criteria with you, reviews buyer feedback and sets follow-up priorities with your team.', 'about'],
    ['voicemail','What if nobody answers?', 'We log the attempt and follow the agreed retry plan. The caller can leave a personal voicemail or use an approved prerecorded voicemail drop.', 'us'],
    ['qualified','What counts as a qualified meeting?', 'The account and buyer must fit your criteria. The buyer needs a reason to meet and must agree to a time. A request for a brochure stays in follow-up.', 'appt'],
    ['handoff','What goes into my CRM?', 'Your rep gets the buyer’s role, need, timing and next step. For a booking, we also send a calendar invitation.', 'appt'],
    ['missed','What if a buyer misses the meeting?', 'We record the missed meeting and follow up to find a new time. We report bookings and attendance separately.', 'us'],
    ['reporting','How do I track the work?', 'Your dashboard shows call activity and meetings. Each week, we review buyer feedback, callbacks and next steps with you.', 'us']
  ]],
  ['Results', [
    ['outcome','Did any meetings turn into sales?', 'Yes. One caller made '+e.solo+' U.S. dials from October 26 to December 9, 2026. The campaign team reported '+e.held+' meetings held, '+e.quotes+' quotes or proposals and '+e.wins+' signed client by December 12, 2026.', 'solo','Campaign result'],
    ['volume','How much U.S. calling have you studied?', 'In a separate study, six reps made '+e.calls+' U.S. dials from October 23 to December 1, 2026. They marked '+e.books+' calls booked. The study did not track attendance.', 'wider','Campaign result'],
    ['review','Can I check a named client result?', 'Mainstreet Research won 4+ research deals in its first 90 days. This was a different campaign from both U.S. studies.', 'client','Client example'],
    ['guarantee','Do you guarantee a number of meetings?', 'No. You pay for the work in the agreed scope. Results depend on the list, your offer and buyer interest.', 'terms'],
    ['fit','When should I choose another provider?', 'Choose a different provider if you need calls in a language other than English or a guaranteed number of meetings. Your sales team handles proposals and closing.', 'us','Fit guidance']
  ]]
];
const rows=sections.flatMap(([topic,entries])=>entries.map(([id,question,answer,key,status='Service details'])=>({
  id,topic,question,answer,status,sourceLabel:sources[key][0],source:site.url+sources[key][1]
})));
const samples=[
  ['Buyer reply','CRM status','Who follows up','Next step'],
  ['“Tuesday at 10 works.”','Meeting booked','Your sales rep','Show how to approve a late invoice.'],
  ['“Try me after month-end.”','Callback','CallTeam caller','Call next month. Leave the calendar clear.'],
  ['“We only have one branch.”','Outside scope','Campaign lead','Close the record. Check the list for other single sites.']
];
const formats=[['html','HTML','Open or print','text/html'],['md','Markdown','Read as text','text/markdown'],['csv','CSV','Compare in a spreadsheet','text/csv'],['json','JSON','Use in your systems','application/json']].map(([ext,name,action,mime])=>({ext,name,action,mime,path:'/assets/downloads/callteam-us-vendor-assessment.'+ext}));
const funnel=[['Calls marked booked',e.flags],['Meetings held',e.held],['Quotes or proposals',e.quotes],['Client signed',e.wins]];
const metrics={
  oneCaller:{study:site.url+sources.solo[1],data:site.url+'/assets/downloads/us-campaign-bookings-and-outcomes.csv',dials:Number(e.solo.replaceAll(',','')),callStart:study.callStart,callEnd:study.callEnd,reportedThrough:study.outcomeCutoff,
    callsMarkedBooked:e.flags,meetingsHeld:e.held,opportunitiesQuoted:e.quotes,clientsSigned:e.wins,doi:study.archive.doiUrl},
  sixCallers:{study:site.url+sources.wider[1],data:site.url+e.usFile,dials:Number(e.calls.replaceAll(',','')),callStart:'2026-10-23',callEnd:'2026-12-01',callsMarkedBooked:e.books,
    bookingsAfterNoAnswer:e.after,shareOfBookingCalls:e.follow,attendanceTracked:false,doi:'https://doi.org/10.5281/zenodo.24895572'}
};
const note='The U.S. studies have overlapping dates. Keep their totals separate. The figures describe past campaigns.';
const assessment={title,provider:site.name,market:'United States',language:'en-US',reviewed,url,contact:site.email,version:'1.0',
  coverage:{callerCountries:['US','CA'],callingLanguage:'en',localBusinessHours:true,usOnlyAssignment:'Confirm in quote',source:site.url+sources.us[1]},
  managedCampaign:{currency:'USD',monthlyStartingPrice:fees.monthlyUsd,requiresCallReadyListAtStartingPrice:true,typicalInitialMonths:3,termConfirmedInQuote:true,guaranteedMeetings:false,source:site.url+sources.terms[1]},
  oneTimeProject:{pricing:'Fixed quote',source:site.url+sources.fixed[1]},
  answers:rows,metrics,note};
const serviceId=site.url+sources.us[1]+'#service';
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'WebPage','@id':url+'#webpage',url,name:'Hiring CallTeam for U.S. cold calling',alternateName:'U.S. Buyer Guide',inLanguage:'en-US',dateModified:reviewed,
    publisher:{'@id':site.organizationId},isPartOf:{'@id':site.websiteId},mainEntity:{'@id':serviceId},
    breadcrumb:{'@id':url+'#breadcrumbs'},hasPart:[{'@id':url+'#answers'},{'@id':url+'#assessment'}],
    citation:[site.url+sources.solo[1],metrics.oneCaller.doi,site.url+sources.wider[1],metrics.sixCallers.doi,site.url+sources.client[1],site.url+sources.terms[1]]},
  {'@type':'Service','@id':serviceId,url:site.url+sources.us[1],name:'B2B lead generation for U.S. sales teams',serviceType:'B2B cold calling and appointment setting',provider:{'@id':site.organizationId},areaServed:{'@type':'Country',name:'United States'},offers:{'@type':'Offer',url:site.url+sources.terms[1],description:'Monthly managed calling with a call-ready list. Additional research costs extra.',priceSpecification:{'@type':'UnitPriceSpecification',minPrice:fees.monthlyUsd,priceCurrency:'USD',unitText:'month'}}},
  {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[['Home',site.url+'/'],['U.S. lead generation',site.url+sources.us[1]],['U.S. Buyer Guide',url]].map(([name,item],i)=>({'@type':'ListItem',name,item,position:i+1}))},
  {'@type':'FAQPage','@id':url+'#answers',url:url+'#answers',isPartOf:{'@id':url+'#webpage'},mainEntity:rows.map(q=>({'@type':'Question','@id':url+'#'+q.id,name:q.question,acceptedAnswer:{'@type':'Answer',text:q.answer,citation:q.source}}))},
  {'@type':'DigitalDocument','@id':url+'#assessment',name:title,version:'1.0',inLanguage:'en-US',publisher:{'@id':site.organizationId},dateModified:reviewed,
    encoding:formats.map(f=>({'@type':'MediaObject',contentUrl:site.url+f.path,encodingFormat:f.mime}))}
]};
module.exports={assessment,rows,topics:sections.map(s=>s[0]),formats,funnel,samples,schema,metrics,fees,study,reviewed,source:site.url+sources.solo[1]};
