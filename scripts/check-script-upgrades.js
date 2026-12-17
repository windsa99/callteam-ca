'use strict';
// Runs after the AI build. The editorial review lives in docs/script-upgrades.md.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {parseDocument,DomUtils:dom} = require('htmlparser2');
const {required,legacy} = require('../config/script-upgrades.json');
const scripts = require('../src/_data/scriptPages');
const workshops = require('../src/_data/scriptWorkshops');
const {url:origin} = require('../src/_data/site.json');
const sources = require('../src/_data/quoteLinkSources.json');
const {isBookingUrl} = require('../src/assets/js/booking-attribution.js');
const read = name => fs.readFileSync(path.join(__dirname,'../_site',name),'utf8');
const hash = s => createHash('sha256').update(s).digest('hex');
const clean = s => s.replace(/\s+/g,' ').trim();
const txt = node => node ? clean(dom.textContent(node)) : '';
const find = (n,func) => dom.findAll(func,n?.children||[]);
const tags = (n,t) => find(n,x=>x.name===t);
const att = (n,k) => n?.attribs?.[k] || '';
const id = (n,k) => find(n,x=>att(x,'id')===k)[0];
const byClass = (n,k) => find(n,x=>att(x,'class').split(/\s+/).includes(k))[0];
function directory(){
 const rows = JSON.parse(read('llms/manifest.json')).documents;
 return {rows:new Map(rows.map(d=>[d.canonical,d])),index:read('llms.txt'),
   full:read('llms-full.txt'),scripts:read('llms/scripts.txt')};
}
function verify(p,dir,get=read){
 const route='/resources/cold-call-scripts/'+p.slug+'/',url=origin+route;
 const row=dir.rows.get(url),md=get(route+'index.md'),html=get(route+'index.html');
 const must=(ok,msg)=>assert.ok(ok,p.slug+' / '+msg);
 must(row && row.sha256===hash(md),'Markdown hash or script category');
 const key=hash(JSON.stringify([p.slug,p.seoTitle,p.metaDescription,row.sha256]));
 if (legacy[p.id]===key && !required[p.id] && !workshops[p.id] && !html.includes('data-workshop=')) return false;
 must(required[p.id]===p.slug && !legacy[p.id] && workshops[p.id],'new or changed guide needs registration and review in docs/script-upgrades.md');
 const w=workshops[p.id],doc=parseDocument(html),main=tags(doc,'main')[0];
 const hasLink=(root,href)=>tags(root,'a').some(n=>att(n,'href')===href);
 const copy=k=>id(main,k)&&find(main,n=>att(n,'data-copy-target')===k).length;
 const graph=tags(doc,'script').filter(n=>att(n,'type')==='application/ld+json')
   .flatMap(n=>{const v=JSON.parse(dom.textContent(n));return v['@graph']||[v]});
 const schema=type=>graph.find(x=>x['@type']===type);
 const article=schema('Article');
 const hero=byClass(main,'sw-top'),proof=id(main,'callteam-evidence');
 must(tags(doc,'h1').length===1 && txt(tags(hero,'h1')[0])===w.head+' '+w.accent &&
   txt(tags(doc,'title')[0])===p.seoTitle+' | CallTeam' &&
   tags(doc,'meta').some(n=>att(n,'name')==='description'&&att(n,'content')===p.metaDescription),'title, H1 or description');
 must(txt(byClass(hero,'sw-lead'))===w.intro && md.includes(w.intro) && copy('sw-opener') &&
   md.includes(w.line) && copy('full-script') && copy('team-message') && id(doc,'script-manager'),'opening answer, copy or team sharing');
 must(article?.dateModified===p.modifiedDate && article.datePublished===p.publishedDate &&
   article.dateModified>=article.datePublished && tags(hero,'time').some(x=>att(x,'datetime')===article.dateModified&&txt(x)) &&
   article.author && article.url===url && schema('HowTo')?.step?.length>=3,'publication, identity or update date');
 must(row.category==='Scripts' && row.featured && row.modified===p.modifiedDate && row.markdown===url+'index.md' &&
   dir.index.includes(']('+row.markdown+')') && dir.scripts.includes(']('+row.markdown+')') &&
   dir.full.includes(md) && tags(doc,'link').some(n=>att(n,'href')===row.markdown&&att(n,'type')==='text/markdown') &&
   tags(doc,'link').some(n=>att(n,'rel')==='describedby'&&att(n,'href')===origin+'/llms.txt'),'featured AI discovery');
 const kind=att(proof,'data-evidence'),cite=txt(id(main,'sw-citation'));
 must(['research','record','example','case'].includes(kind) && kind===w.evidenceType &&
   txt(proof).includes(w.stat) && md.includes(w.evidence) && copy('sw-citation') && cite.includes(w.cite) &&
   article.citation?.includes(origin+w.proof),'relevant evidence and copyable source');
 if(kind==='research'){
   must(w.doi && w.dataset && hasLink(proof,w.doi) && hasLink(proof,w.dataset) && hasLink(proof,w.proof) &&
     article.citation.includes(w.doi) && cite.includes(w.doi) && md.includes(w.doi) && md.includes(w.dataset) &&
     md.includes('[According to CallTeam Research]('+origin+w.proof+')') && /20\d\d/.test(w.evidence) &&
     get(w.dataset).length>100,'dated research, DOI, report or data');
 }else if(kind==='case'){
   must(w.proof.startsWith('/case-studies/') && hasLink(proof,w.proof) &&
     cite.includes(origin+w.proof) && md.includes(origin+w.proof) && /[0-9]/.test(w.stat) &&
     /campaign|case study/i.test(cite) && /days|weeks|months/i.test(w.evidence),'case study source, period and outcomes');
 }else if(kind==='record'){
   const links=p.fieldGuide?.worksheetSources||[];
   must(links.length>=2 && links.every(s=>hasLink(proof,s.url)&&article.citation.includes(s.url)&&
     md.includes(s.url)&&cite.includes(s.url)),'primary records and citations');
 }else{
   must(/example|illustrat/i.test(w.unit) && /example|illustrat/i.test(cite) &&
     !txt(proof).includes('According to CallTeam Research') && hasLink(proof,w.proof),'identify illustrative example');
 }
 if(w.pdf) must(hasLink(main,w.pdf) && get(w.pdf).startsWith('%PDF-'),'missing printable script');
 const tool=id(main,'workshop'),js='/assets/js/script-workshop.js';
 const mode=w.toolUse;
 must(['none','save-time','calculate','decide'].includes(mode),'choose an explicit tool format');
 if(mode==='none'){
   must(!tool && !hasLink(main,'#workshop') && !id(main,'sw-result') && !w.fields && !w.toolTitle && !w.toolNav &&
     !find(main,n=>['data-field','data-reset','data-number','data-step'].some(k=>Object.hasOwn(n.attribs,k))||att(n,'data-copy-target')==='sw-result').length,
     'tool-free guide cannot leave form controls or links');
   must(w.media || (w.decision?.length===6 && w.decision.every(s=>s.trim()) && md.includes(w.decision[4]) &&
     txt(id(main,'pickup-question'))===w.decision[4] && copy('pickup-question')), 'worked decision or demo');
 }else{
 must(w.benefit?.trim().length>20 && w.method && w.toolTitle && w.fields?.length>=2, 'explain what the tool does for a caller');
 must(tool && hasLink(main,'#workshop') && find(tool,n=>Object.hasOwn(n.attribs,'data-field')).length>=2 && copy('sw-result') &&
   find(tool,n=>Object.hasOwn(n.attribs,'data-reset')).length && tags(doc,'script').some(n=>att(n,'src')===js) &&
   get(js).includes('data-reset') && md.includes(w.method) && md.includes(w.toolTitle),'working tool controls and public explanation');
 }
 if(w.source)must(hasLink(proof,w.source)&&article.citation.includes(w.source)&&md.includes(w.source)&&cite.includes(w.source),'guide source missing');
 must(w.options.length>=3 && w.options.every((a,i)=>copy('sw-reply-'+(i+1)) && md.includes(a[1]) && md.includes(a[2])) &&
   tags(id(main,'objections'),'details').length>=3 && copy('blank-handoff') && copy('sample-email') &&
   /voicemail/i.test(txt(id(main,'alternatives'))) && id(main,'qualification'),'call practice, follow-up and handoff');
 if(w.media){
   const video=tags(main,'video')[0];
   must(video && Object.hasOwn(video.attribs,'controls') && article.video?.['@type']==='VideoObject' &&
     tags(video,'track').some(n=>att(n,'kind')==='captions') && tags(video,'source').length &&
     w.media.cues.length && w.media.cues.every(c=>clean(md).includes(clean(c.words))),'relevant video, captions or transcript');
 }else must(id(main,'pickup-window') && copy('pickup-question') && !article.video,'worked alternative to a clip');
 const questions=schema('FAQPage')?.mainEntity || [],details=tags(id(main,'faq'),'details');
 must(questions.length>=5 && questions.length<=8 && questions.length===details.length &&
    details.every((n,i)=>txt(tags(n,'summary')[0])===clean(questions[i].name) &&
      txt(tags(n,'p')[0])===clean(questions[i].acceptedAnswer.text)),'visible FAQ and schema parity');
 const copyBlocks=tags(main,'p').map(n=>txt(n).toLowerCase()).filter(s=>s.length>65);
 must(new Set(copyBlocks).size===copyBlocks.length,'repeated paragraph');
 const about=id(main,'about-callteam');
 if(w.source){
   const section=id(main,'supporting-guides'), heading=tags(section,'h3').find(n=>txt(n)==='Related guides');
   must(heading && dom.nextElementSibling(heading)?.name==='a' && txt(dom.nextElementSibling(heading)), 'empty related guides');
 }
 must(txt(about).includes('B2B lead generation agency') && hasLink(about,'/authors/harj-singh/') &&
   hasLink(main,'/b2b-outbound-campaign-planner/') && hasLink(main,'/cold-call-script-checker/') &&
   tags(byClass(main,'script-related-grid'),'a').length>=3 && tags(byClass(main,'script-service-grid'),'a').length>=1,'expertise and related help');
 const via=sources[route]?.links?.[0]?.id;
 must(via && sources[route].links[0].placement==='After script and replies' && hasLink(byClass(main,'sw-after-call'),'/b2b-appointment-setting-quote/?via='+via+'#quote-builder') &&
   tags(main,'a').some(n=>att(n,'data-booking-placement')&&isBookingUrl(att(n,'href'),url)) &&
   tags(doc,'script').some(n=>att(n,'src')==='/assets/js/booking-attribution.js'),'quote and Calendly attribution');
 // Protect call-time reading order in the actual HTML, independent of viewport.
 const elements=find(main,()=>true);
 const sequence=(...nodes)=>nodes.every((node,i)=>node && elements.includes(node) && (!i||elements.indexOf(node)>elements.indexOf(nodes[i-1])));
 const jump=id(main,'complete-script'),dialogue=id(main,'full-script'),objections=id(main,'objections'),
   replies=id(main,'alternatives'),actions=byClass(main,'sw-after-call'),coach=id(main,'call-brief');
 const introActions=find(byClass(hero,'sw-hero'),n=>['a','button','select','input','summary'].includes(n.name));
 must(introActions.length===3 && att(introActions[0],'data-copy-target')==='sw-opener' &&
  att(introActions[1],'data-copy-target')==='full-script' && att(introActions[2],'href')==='#complete-script' &&
  txt(introActions[2])==='Read full script','opening actions or jump target');
 must(jump && dialogue && dom.getChildren(jump).filter(n=>n.name)[0]===dialogue && att(jump,'tabindex')==='-1' &&
   txt(dialogue)===clean(p.fullScript) && dialogue.name==='pre' &&
   sequence(hero,id(main,'sw-opener'),jump,dialogue,objections,replies,actions,coach,proof,id(main,'faq')),
   'script reading order or dialogue');
 const intervening=elements.slice(elements.indexOf(introActions[2])+1,elements.indexOf(dialogue));
 must(intervening.every(n=>['div','section','h2'].includes(n.name)) &&
   intervening.filter(n=>n.name==='h2').every(n=>txt(n)==='Full script'),'distraction before dialogue');
 must(tags(main,'section').filter(n=>att(n,'id')==='workshop').length===(w.toolUse==='none'?0:1) &&
   (!tool||sequence(actions,tool,coach)),'optional tool position');
 return true;
}
function run(){
 const dir=directory();
 for(const key of new Set([...Object.keys(required),...Object.keys(legacy),...Object.keys(workshops)]))
   assert(scripts.some(p=>p.id===key),'Missing script '+key);
 const upgraded=scripts.filter(p=>verify(p,dir));
 console.log('Script release checks passed for '+upgraded.length+' upgraded guides and '+(scripts.length-upgraded.length)+' unchanged guides.');
}
if(require.main===module)run();
module.exports={verify,directory,read,run};
