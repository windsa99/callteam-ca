// Detail pages keep their own search titles. The library and extension retain their short labels.
const library = require('./callScripts');
const editions = { ...require('../../config/script-editions'), ...require('../../config/script-editions-50.json'), ...require('../../config/script-editions-44.json') };

const workshops = require('./scriptWorkshops');
module.exports = library.map(original => {
  if (original.id === 'CT-R107') {
    const hotel = JSON.parse(JSON.stringify(original));
    hotel.seoTitle = 'Hotel Sales Cold Call Script for Corporate Accounts + Examples';
    hotel.metaDescription = 'Use a free hotel sales cold call script to win corporate accounts. Hear a practice call, handle objections and calculate potential room nights.';
    hotel.modifiedDate = '2026-12-16';
    hotel.fieldGuide.serviceURL = '/services/hotel-lead-generation/';
    hotel.fieldGuide.serviceLabel = 'Explore hotel lead generation services';
    hotel.fieldGuide.serviceText = 'Give us your target accounts or ask us to research companies near your property. Our callers ask who arranges travel, check whether a second hotel is allowed and arrange a call with your sales manager when the buyer agrees.';
    hotel.faqs.push(
      {question:'How do you calculate corporate room nights?', answer:'Multiply the rooms needed each night by the number of nights. For three rooms over two nights, record six room nights. If the room count changes, add the rooms for each night separately.'},
      {question:'Should I offer a corporate rate on the first call?', answer:'Ask for dates, room count and travel policy first. Check inventory and pricing with the property before you send a rate. If dates are unknown, agree on when to check back.'}
    );
    return hotel;
  }
  const e = editions[original.id];
  if (!e && !workshops[original.id]) return original;
  const page = JSON.parse(JSON.stringify(original));
  if (e) {
  const service = '/services/' + e.service[0] + '/';
  page.edition = {...e, serviceURL:service};
  page.seoTitle = e.title;
  page.title = e.title;
  page.metaDescription = e.description;
  page.opening = e.question;
  page.modifiedDate = '2026-12-12';
  const supporting = page.relevantServices.filter(x => new URL(x.href, 'https://www.callteam.ca').pathname !== service &&
      !x.href.endsWith('/ai-gtm/') && !x.href.endsWith('/sdr-training/'));
  for (const item of page.relevantServices) {
    if (supporting.length >= 2) break;
    if (!supporting.includes(item) && !item.href.endsWith(service)) supporting.push(item);
  }
  const [title,description] = e.serviceCard || e.service.slice(1);
  page.relevantServices = [{href:service,title,description}, ...supporting.slice(0,2)];
  if (e.triggers) page.triggers = e.triggers;
  if (page.fieldGuide) {
    const g = page.fieldGuide;
    for (const [from,to] of e.changes) {
      if (!page.fullScript.includes(from)) throw new Error('Opening changed in '+page.slug);
      page.fullScript = page.fullScript.replace(from,to);
    }
    g.subhead=e.lead;
    if (e.keyLine) {g.keyLine=e.keyLine;g.keyReason=e.reason;}
    g.heroLabel=page.id==='CT-R110'?'After you name your trade and area':'After you introduce yourself';
    g.serviceURL=service;
    g.serviceLabel=e.service[1];
    if(page.id==='CT-R113') g.heroLabel='If you’ve read the report';
    if(page.id==='CT-R101') page.fullScript=page.fullScript.replace('We help distributors find parts when their usual supplier is out. ','We supply replacement parts. ');
    if(page.id==='CT-R102') page.fullScript=page.fullScript.replace('Is it still open?', 'Are you still taking applications?');
  } else {
    page.fullScript='Hi [First Name], this is [Your Name] with [Company]. '+e.question+'\n\n'+e.dialogue;
    page.questions=e.questions;
    page.bridge=e.bridge;
    page.cta=e.ask;
    page.objections[0]={objection:e.reply,response:e.follow};
    page.whyItWorks=e.why;
    if (e.analysisNotes) page.whyBreakdown.splice(1, page.whyBreakdown.length - 2, ...e.analysisNotes);
    page.whyBreakdown[0]={label:'What to listen for',text:e.coaching?.[0] || e.questions[0]};
    page.whyBreakdown[page.whyBreakdown.length-1]={label:'Give the meeting a purpose',text:e.coaching?.[1] || e.ask};
  }
  }
  const w=workshops[page.id];
  if(w) {
    page.seoTitle=w.title;
    if (!w.practice) page.title=w.head+' '+w.accent;
    page.metaDescription=w.desc;
    page.modifiedDate=w.updated;
    page.enhancedSchema=true;
    page.opening=w.line;
    if (w.practice) {
      page.publishedDate ||= '2026-08-15';
      page.objections=w.objections.map(([objection,response])=>({objection,response}));
      if (w.alternatives) page.alternatives=w.alternatives.map(([label,script])=>({label,script}));
      if (w.faqs) page.faqs=w.faqs.map(([question,answer])=>({question,answer}));
      if (w.notes) page.fieldGuide={worksheetHeading:w.worksheet,worksheetLabels:w.notes.map(x=>x[0]),worksheetExample:w.notes.map(x=>x[1]),faqHeading:w.faqTitle};
      if(w.full){
        page.fullScript=w.full;
        page.questions=w.questions;
        page.bridge=w.decision[2];
        page.cta=w.decision[4];
        page.sources=[{title:w.ref,url:w.source}];
        page.fieldGuide.forBuyer=w.who;
        if(w.key==='paid')page.related=['b2b-appointment-setting-cold-call-script','lead-generation-agency-cold-call-script','event-marketing-software-cold-call-script'];
        if(w.key==='fx')page.relevantServices=page.relevantServices.filter(s=>s.href!=='/b2b-outbound-campaign-planner/');
      }
      if (w.labels) page.fieldGuide.worksheetSources=page.sources;
      if (w.key==='voice') page.questions[1]='Which answers can you give without looking up an account?';
      if (w.key==='staff') page.questions[0]='How will you judge whether the contractor had a successful first week?';
      if (w.key==='trade') {
        page.fieldGuide.worksheetExample=[
          'Calgary office fit-outs. The estimator is open to another electrical firm.',
          'Calgary and Airdrie. Our usual electrical package is C$50,000 to C$250,000. The next package value is unknown.',
          'Electrical estimator. Confirm the contact before sending a file.',
          'Trade Partners portal, electrical category. Check the GC’s actual form.',
          'Two office projects, service area and package range.',
          'Application requested. No invitation or meeting yet.',
          'Estimating lead to apply, then send the confirmation and agreed examples.'
        ];
      }
      if (w.key==='voice') page.related=['ai-customer-support-software-cold-call-script','itsm-software-cold-call-script','b2b-saas-cold-call-script'];
    }
    if(w.doi) page.sources=[...(page.sources||[]),{title:'CallTeam Research dataset',url:w.doi}];
    if(w.key==='meeting') {
      page.objections=page.objections.filter(x=>!x.objection.includes('suppliers') && !x.objection.includes('email'));
      page.faqs.push({question:'What should I include in a B2B appointment setting quote request?',answer:'Name the buyer, the territory and how many accounts you want called. Say whether you have a contact list and what qualifies as a meeting. Ask how the team reports bookings, attendance and follow-up.'});
      page.objections.push({objection:'I can’t approve a new vendor.',response:'Who handles emergency purchases when the usual suppliers are out?'});
    }
    if(w.key==='owner') {
      page.objections=page.objections.filter(x=>!/holding|broker/.test(x.objection));
      page.faqs[3].answer='Thank the owner and end the call. Note the existing representation so a colleague does not restart the same conversation.';
    }
    if(w.key==='overflow') {
      page.related=['logistics-overflow-drayage-cold-call-script','freight-broker-cold-call-script-shipper-bid-list','warehouse-staffing-cold-call-script-logistics'];
      page.objections=[
        {objection:'We can’t split inventory.',response:'Understood. Is that a permanent rule or does it change for pre-packed kits?'},
        {objection:'Switching would take months.',response:'When do you next review capacity with your current provider?'},
        {objection:'Our volume is too small.',response:'What does a normal week look like, and what changes when a sale starts?'},
        {objection:'Send me information.',response:'Would a sample packing plan for the bundles help? If so, what needs to go in each box?'}
      ];
      page.alternatives=[
        {label:'Short version',script:'Hi [Name], [Rep] with [3PL]. Who handles orders that miss the last pickup at [Brand]?'},
        {label:'Voicemail',script:'Hi [Name], it’s [Rep] with [3PL]. I’m calling about extra packing capacity for your next launch. If last-minute bundles held up shipping last time, you can reach me at [number].'},
        {label:'Overflow-capacity opener',script:'When a promotion doubles the orders for one product, can you send just that work to a second site?'}
      ];
      page.faqs=[
        {question:'What should a 3PL rep ask on a cold call?',answer:'Ask about the last busy day. Find out what was due, what shipped and which orders missed pickup. A real day gives you a workload to check.'},
        {question:'Should I try to replace the current provider?',answer:'Start with a gap the buyer identifies. If the current provider meets every cutoff, close the call. If one order type causes delays, ask whether the buyer can split that work.'},
        {question:'How do I estimate extra packing time?',answer:'Subtract orders shipped on time from orders due. Divide the remaining orders by the backup team’s hourly output. Check stock, setup and carrier deadlines separately.'},
        {question:'What should I ask for before quoting?',answer:'Request the order count by product, packaging instructions, inventory location and carrier pickup window. Confirm who approves a second site.'},
        {question:'How does this differ from a freight broker script?',answer:'A fulfillment call covers stock, packing and dispatch. A freight broker asks about lanes, carrier requirements and bid invitations.'}
      ];
    }
  }
  return page;
});
