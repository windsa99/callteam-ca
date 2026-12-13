// Detail pages keep their own search titles. The library and extension retain their short labels.
const library = require('./callScripts');
const editions = { ...require('../../config/script-editions'), ...require('../../config/script-editions-50.json'), ...require('../../config/script-editions-44.json') };

module.exports = library.map(original => {
  const e = editions[original.id];
  if (!e) return original;
  const page = JSON.parse(JSON.stringify(original));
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
  return page;
});
