'use strict';
// Run against rendered HTML and generated Markdown before publishing.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {parseDocument, DomUtils: dom} = require('htmlparser2');
const {url:origin} = require('../src/_data/site.json');
const {perryReview} = require('../src/_includes/csn-client-evidence');
const rob = require('../src/_data/anytimeFeedback.json').permalink;
const robert = require('../src/_data/maxwellTestimonial.json').permalink;
const csn = '/case-studies/csn-collision-repair-client-acquisition/';
const directory = '/case-studies/';
const appointment = '/services/b2b-appointment-setting/';
const paths = new Map([
  ['/','csn-client-review'], ['/about/','csn-about'], ['/pricing/','csn-pricing'],
  [directory,'csn-directory-review'], [appointment,'csn-appointment-review'],
  [csn,'client-testimonial'], ['/b2b-lead-generation-canada/','csn-canada'],
  ['/services/b2b-cold-calling/','csn-cold']
]);
const targets = new Map([['/awards/',rob],['/resources/best-call-center-crm-software/',robert],[appointment,robert]]);
const tags = (doc,name) => dom.getElementsByTagName(name,doc.children,true);
const inSources = e => {for(let p=e.parent;p;p=p.parent) if(p.attribs?.class?.split(/\s+/).includes('article-sources'))return true;return false;};
const inside = (e,id) => {for(let p=e;p;p=p.parent) if(p.attribs?.id===id)return true;return false;};
function inspect(route,html) {
  const doc=parseDocument(html), urls=[], seen=new Set(), issues=[];
  if(/widget\.clutch\.co|class\s*=\s*["'][^"']*\bct-clutch-(badge|proof)\b/i.test(html)) issues.push('embedded Clutch widget');
  for(const a of tags(doc,'a')){
    if(!a.attribs.href)continue;
    const url=new URL(a.attribs.href, origin+route);
    url.search='';
    const key=url.origin===origin?url.pathname+url.hash:url.href;
    urls.push({key,a});
    if(/^https?:\/\/(?:www\.)?clutch\.co\/profile\/callteam\/?#reviews?$/i.test(key))
      issues.push('link the individual review instead of the general listing');
    const external=/^https?:\/\/(?:www\.)?clutch\.co\/profile\/callteam\/?#review-/i.test(key);
    const internal=url.origin===origin && /^#(?:client-testimonial|rob-f-feedback|client-reviews|client-testimonials|[\w-]+-review)$/.test(url.hash);
    if(!external && !internal)continue;
    if(external && paths.has(route) && key!==perryReview && /Perry|CSN/i.test(dom.textContent(a)))
      issues.push('incorrect Perry review destination');
    // A linked logo and a bibliography entry serve different purposes from a text CTA.
    if(internal && !dom.textContent(a).trim() && tags(a,'img').length)continue;
    if(internal && inSources(a))continue;
    if(seen.has(key))issues.push('repeated review link '+key);
    seen.add(key);
  }
  if(paths.has(route)){
    const matches=urls.filter(x=>x.key===perryReview);
    if(matches.length!==1 || !inside(matches[0].a,paths.get(route)))issues.push('expected one verified link in the CSN section');
    const quote=tags(doc,'blockquote').find(b=>b.attribs.cite===perryReview);
    if(!quote)issues.push('quotation citation mismatch');
    if(quote && !['/','/about/','/pricing/'].includes(route)){
      const schema=tags(doc,'script').filter(s=>s.attribs.type==='application/ld+json')
        .map(s=>JSON.parse(dom.textContent(s))).find(s=>s['@type']==='Quotation' && s.citation===perryReview);
      if(!schema || schema.creator?.name!=='Perry Brooks' || !dom.textContent(quote).includes(schema.text)
         || schema.subjectOf?.url!==origin+csn) issues.push('structured quotation does not match the CSN evidence');
    }
  }
  if(route===csn&&!urls.some(x=>x.key===csn+'#client-testimonial' && inside(x.a,'csn-snapshot')))issues.push('missing snapshot jump');
  if(targets.has(route)&&!urls.some(x=>x.key===targets.get(route)))issues.push('missing '+targets.get(route));
  return issues;
}
function* pages(dir){
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,e.name);
    if(e.isDirectory())yield* pages(file);
    else if(file.endsWith('.html'))yield file;
  }
}
function check(){
  const root=path.resolve('_site'), found=new Set(),errors=[];
  for(const file of pages(root)){
    const route='/'+path.relative(root,file).split(path.sep).join('/').replace(/index\.html$/,'');
    found.add(route);
    const html=fs.readFileSync(file,'utf8');
    for(const message of inspect(route,html))errors.push(route+' '+message);
    if(paths.has(route)||targets.has(route)){
      const md=fs.readFileSync(file.replace(/\.html$/,'.md'),'utf8');
      if(paths.has(route) && (md.split(perryReview).length!==2 || /clutch\.co\/profile\/callteam#reviews\b/i.test(md)))
        errors.push(route+' Clutch Markdown mismatch');
      if(targets.has(route)&&!md.includes(origin+targets.get(route)))errors.push(route+' missing Markdown review link');
    }
  }
  for(const route of [...paths.keys(),...targets.keys()])if(!found.has(route))errors.push('missing '+route);
  for(const target of [rob,robert,csn+'#client-testimonial',csn+'#handoff']){
    const [p,id]=target.split('#');
    const doc=parseDocument(fs.readFileSync(path.join(root,p,'index.html'),'utf8'));
    if(!dom.getElementById(id,doc.children,true))errors.push('missing '+target);
  }
  if(errors.length)throw Error(errors.join('\n'));
  console.log('Client review checks passed on '+found.size+' pages including '+paths.size+' verified CSN placements.');
}
if(require.main===module){
  const link=href=>'<a href="'+href+'">Read review</a>';
  assert(inspect('/test/','<iframe src="https://widget.clutch.co/widgets/get/13"></iframe>').length);
  assert(inspect('/test/',link(perryReview).repeat(2)).length);
  assert(inspect('/test/',link(robert)+link(origin+robert)).length);
  assert(inspect('/test/',link('https://clutch.co/profile/callteam#reviews')).length);
  assert.deepEqual(inspect('/test/','<a href="'+rob+'"><img alt="Client"></a>'+link(rob)),[]);
  check();
}
