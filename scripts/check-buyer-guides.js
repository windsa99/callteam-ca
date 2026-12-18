'use strict';
const openingOK=require('./opening-research');
// These editorial pages have Article/FAQ markup. The separate Service check remains intact.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {parseDocument, DomUtils: dom} = require('htmlparser2');
const {url: origin} = require('../src/_data/site.json');
const {isBookingUrl,bookingUrl,pageLabel} = require('../src/assets/js/booking-attribution');
const pages = {
  'resources/best-b2b-telemarketing-companies': 'tele',
  'resources/best-crm-for-outbound-sales': 'crm2027',
  'resources/best-waterfall-enrichment-tools': 'waterfall',
  'resources/best-cold-email-software': 'coldemail',
  'resources/best-b2b-appointment-setting-software': 'sched',
  'resources/best-call-center-crm-software': 'center',
  'resources/best-crm-for-small-businesses': 'crm',
  'resources/best-ai-cold-call-roleplay-tools': 'role',
  'resources/orum-alternatives': 'orum',
  'articles/cloud-migration-discovery-questions': 'cloud',
  'resources/best-saas-appointment-setting-companies': 'saas',
  'resources/best-b2b-intent-data-providers': 'intent',
  'resources/best-commercial-contractor-lead-generation-companies': 'contractor',
  'resources/nooks-alternatives': 'nk',
  'case-studies/financial-services-appointment-setting': 'finance',
  'resources/instantly-vs-smartlead': 'email',
  'resources/phantombuster-alternatives': 'phantom',
  'resources/apollo-vs-clay': 'clay',
  'articles/sell-frontline-workforce-software-existing-erp': 'erp',
  'articles/sell-itsm-software-existing-service-desk': 'itsm',
  'articles/sell-industrial-alarm-software-operations-leaders': 'plant',
  'articles/how-to-sell-private-credit-software-to-investment-and-operations-teams': 'credit'
};
const playbooks=new Set(['erp','itsm','plant','credit']);
const clean = s => String(s || '').replace(/\s+/g,' ').trim();
const text = el => el ? clean(dom.textContent(el)) : '';
const attr = (el,key) => el?.attribs?.[key] || '';
const nodes = (el,p) => dom.findAll(p,el?.children || []);
const tag = (el,name) => nodes(el,n=>n.name===name);
const byClass = (el,...list) => nodes(el,n=>attr(n,'class').split(/\s+/).some(x=>list.includes(x)))[0];
const digest = s => createHash('sha256').update(s).digest('hex');

function check({route,key,html,md,record}) {
  const errors=[];
  const need=(ok,what)=>{if(!ok)errors.push(what);};
  const canonical=origin+'/'+route+'/';
  const doc=parseDocument(html);
  const graph=tag(doc,'script').filter(n=>attr(n,'type')==='application/ld+json').flatMap(n=>{
    const obj=JSON.parse(dom.textContent(n));
    return obj['@graph'] || [obj];
  });
  const scripts=tag(doc,'script');
  const script=name=>scripts.some(n=>attr(n,'src')==='/assets/js/'+name+'.js');
  const title=text(tag(doc,'title')[0]);
  const description=attr(tag(doc,'meta').find(n=>attr(n,'name')==='description'),'content');
  for(const n of nodes(doc,n=>['script','style','template','noscript','nav','footer'].includes(n.name) ||
    Object.hasOwn(n.attribs,'hidden') || attr(n,'aria-hidden')==='true')) dom.removeElement(n);
  const main=tag(doc,'main')[0] || byClass(doc,'article-page');
  const links=el=>tag(el,'a').filter(a=>attr(a,'href') && text(a));
  const finance=key==='finance';
  const answer=text(finance?byClass(main,'sc-intro'):byClass(main,'bd-answer','quick-answer'));
  const proof=finance?byClass(main,'sc-panel'):byClass(main,'bd-proof','buying-guide-proof');
  const research=finance?byClass(main,'sc-research'):byClass(main,'bd-research');
  const studyLinks=links(finance?research:byClass(research,'bd-sources')).map(a=>new URL(attr(a,'href'),origin).href);
  const study=studyLinks.find(u=>u.startsWith(origin+'/resources/'));
  const doi=studyLinks.find(u=>u.startsWith('https://doi.org/10.'));
  const sample=text(tag(research,'p')[finance?0:1]);
  const about=finance?nodes(main,n=>attr(n,'id')==='case-about-company')[0]:byClass(main,'bd-bio','article-about');
  const tool=nodes(main,n=>attr(n,'data-buyer-tool')===(key==='crm2027'?'crm':key))[0];
  need(title && title.length<=65 && description.length>=90 && description.length<=165 &&
    tag(main,'h1').length===1 && text(tag(main,'h1')[0]),'01 headline and metadata');
  need(answer.split(' ').length>=8 && answer.split(' ').length<=80,'02 concise opening answer');
  const hero=finance?byClass(main,'sc-hero'):byClass(main,'article-hero','bd-start');
  need(nodes(hero,n=>n===proof).length && (finance?links(hero).some(a=>attr(a,'href')==='#campaign-results'):links(proof).length) && /\d|\bnine\b/i.test(text(proof)),'03 linked evidence near the opening');
  need(openingOK({route:'/'+route+'/',main,hero,report:study,markdown:md}),
    '04 Research opening — use the linked CallTeam Research finding in the hero and matching Markdown.');
  need(text(research).includes('CallTeam Research') && /20\d\d/.test(text(research)) &&
    /\d/.test(sample) && study && doi && studyLinks.some(u=>/\.csv(\?|$)/.test(u)) && md.includes(doi) && md.includes(study),
    '04 dated finding, report, DOI and CSV');
  if(playbooks.has(key)) {
    const card=nodes(main,n=>attr(n,'id')==='discovery-card')[0];
    need(tag(card,'li').length===4 && tag(card,'button').some(b=>Object.hasOwn(b.attribs,'data-print')) &&
      tag(card,'button').some(b=>Object.hasOwn(b.attribs,'data-save')),'05 printable discovery card');
    need(tag(byClass(main,'bd-example'),'dt').length===2 && tag(tool,'option').length===3 &&
      tag(tool,'button').some(b=>Object.hasOwn(b.attribs,'data-copy')),'06 buyer roles or approaches and three responses');
    const article=graph.find(n=>n['@type']==='BlogPosting');
    need(article?.citation?.includes(study) && article?.citation?.includes(doi) && article?.author?.name==='Harj Singh',
      '12 article research references and author');
  } else if(key==='cloud') {
    need(links(main).some(n=>attr(n,'href').endsWith('/CallTeam-Cloud-Migration-Discovery.csv')) &&
      tag(byClass(main,'bd-sample'),'dt').length>=3,'05–06 technical worksheet and completed example');
  } else if(key==='finance') {
    const panel=nodes(main,n=>attr(n,'id')==='campaign-results')[0];
    need(text(panel).includes('18') && text(panel).includes('90') && /attendance/i.test(text(panel)),
      '05 booked count, period and attendance disclosure');
    need(links(main).some(n=>attr(n,'href')==='/services/financial-services-appointment-setting/'),
      '06 service and enquiry route');
  } else {
    need(/\$\s*\d|quote|pricing/i.test(text(main)),'05 price or quote basis');
    need(tag(main,'table').some(t=>tag(t,'tr').length>=3),'06 comparison table');
  }
  if(finance){
    need(!tool && !tag(main,'input').length && !script('buyer-next') && !/handoff checklist/i.test(text(main)) &&
      text(byClass(proof,'sc-main-stat')).includes('18') && /90 days/i.test(text(proof)) &&
      tag(nodes(main,n=>attr(n,'id')==='campaign-results')[0],'tr').length>=4 && links(main).some(a=>attr(a,'href')==='/b2b-meeting-quality-check/') &&
      links(main).some(a=>attr(a,'href').includes('?via=case-analyst#quote-builder')), '07 evidence panel, results table, meeting quality link and tracked quote without checklist');
  } else need(tag(tool,'input').length+tag(tool,'select').length>=1 && tag(tool,'output').length &&
    tag(tool,'button').some(n=>Object.hasOwn(n.attribs,'data-bd-reset')) && script(['crm2027','waterfall','coldemail'].includes(key)?'guide-2027':['tele','sched','center'].includes(key)?'benchmark-guide':playbooks.has(key)?'sales-practice':['crm','role','orum','cloud','saas'].includes(key) ? 'buyer-decision' : 'buyer-next'),'07 working tool markup, controller and reset');
  need(text(tag(byClass(main,finance?'sc-question':'bd-example'),'blockquote')[0]).length>20,'08 practical example');
  need(tag(main,'video').some(v=>tag(v,'track').some(n=>attr(n,'kind')==='captions') && tag(v,'source').length) &&
    links(main).some(a=>/transcript/i.test(text(a)) && attr(a,'href').startsWith('/videos/')),'09 captioned video and transcript');
  const faq=graph.find(n=>n['@type']==='FAQPage')?.mainEntity;
  const pairs=nodes(main,n=>n.name==='details'||attr(n,'class').split(' ').includes('faq-item'))
    .map(n=>[text(tag(n,'summary')[0]||tag(n,'h3')[0]),text(tag(n,'p')[0])]);
  need(faq?.length>=5 && faq.every(q=>pairs.some(([name,a])=>name===clean(q.name) &&
    a===clean(q.acceptedAnswer?.text))),'10 structured FAQ matches visible answers');
  need(text(about).includes('B2B lead generation agency') && /20 years/.test(text(about)) &&
    links(main).some(a=>attr(a,'href')==='/authors/harj-singh/' && text(a)==='Harj Singh'),'11 agency and author credentials');
  need(record?.canonical===canonical && record.markdown===canonical+'index.md' && record.sha256===digest(md) &&
    graph.some(n=>n['@type']==='WebPage' && n.url===canonical) && md.includes('Harj Singh') && md.includes('CallTeam Research'),
    '12 WebPage, author, research, Markdown and directory');
  const booking=links(main).filter(a=>isBookingUrl(attr(a,'href'),canonical));
  need(script('booking-attribution') && booking.length && booking.every((a,i)=>{
    const placement=attr(a,'data-booking-placement')||'body-'+(i+1);
    const link=bookingUrl(attr(a,'href'),canonical,{entryPath:'/'+route+'/',source:'qa',medium:'test'},placement);
    return new URL(link).searchParams.get('utm_content')?.includes('|page='+pageLabel('/'+route+'/')+'|button=');
  }),'13 tracked booking');
  need(tag(doc,'link').some(n=>attr(n,'href')===(finance?'/assets/css/confidential-study.css':'/assets/css/buyer-decision.css')),'shared guide styling');
  const seen=new Set();
  for (const p of tag(main,'p')) {
    const copy=text(p).toLowerCase();
    if(copy.split(' ').length<12)continue;
    need(!seen.has(copy),'repeated paragraph “'+copy.slice(0,65)+'…”');
    seen.add(copy);
  }
  return {errors,title,answer,sample};
}
function run(root) {
  const read=p=>fs.readFileSync(path.join(root,p),'utf8');
  const records=new Map(JSON.parse(read('llms/manifest.json')).documents.map(d=>[d.canonical,d]));
  const messages=[],seen=new Map();
  for(const [route,key] of Object.entries(pages)) {
    const result=check({route,key,html:read(route+'/index.html'),md:read(route+'/index.md'),record:records.get(origin+'/'+route+'/')});
    for(const property of ['title','answer','sample']){
      const id=property+'|'+result[property].toLowerCase();
      if(seen.has(id)) result.errors.push('duplicate '+property+' on '+seen.get(id));
      seen.set(id,route);
    }
    messages.push(...result.errors.map(s=>'/'+route+'/ · '+s));
  }
  if(messages.length) throw Error('Buyer guide checks failed\n'+messages.join('\n'));
  console.log('PASS: '+Object.keys(pages).length+' buyer pages with format-specific checks and distinct answers and findings.');
}
if(require.main===module)run(path.resolve(__dirname,'../_site'));
module.exports={check,pages,run};
