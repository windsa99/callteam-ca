'use strict';
// Only rendered, canonical, public URLs from the HTML sitemap are eligible.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const readPage = require('./markdown');
const evidence = require('./evidence');
const catalog = require('./catalog');
const {url:origin,email} = require('../../src/_data/site.json');
const priority = new Map(catalog.flatMap(([section,rows])=>rows.map(([route,label])=>[route,{section,label}])));
const checksum = s=>crypto.createHash('sha256').update(s).digest('hex');
const indexPath='/llms/manifest.json';
const citations='/llms/research.json';
const cleanLabel=s=>s.replace(/[[\]]/g,'').replace(/\s+/g,' ').trim();
const link=(name,url)=>'['+cleanLabel(name)+']('+url+')';
const mdUrl=p=>origin+p+'index.md';
const json=x=>JSON.stringify(x,null,2)+'\n';
const buckets = [
  ['studies','Research',p=>p==='/research/'||priority.get(p)?.section.startsWith('Original')||/\/(cold-call-follow-up-after-no-answer|how-to-book-b2b-appointments-canada)\/$/.test(p)],
  ['clients','Case studies',p=>p.startsWith('/case-studies/')],
  ['tools','Tools and templates',p=>/calculator|checker|planner|quality-check|proposal-comparison|chrome-extension|rfp-template/.test(p)],
  ['scripts','Scripts',p=>p.startsWith('/resources/cold-call-scripts/')],
  ['articles','Articles',p=>p.startsWith('/articles/')],
  ['videos','Videos and transcripts',p=>p.startsWith('/videos/')],
  ['services','Services and markets',p=>p.startsWith('/services/')||p.startsWith('/b2b-lead-generation-')],
  ['guides','Guides and comparisons',p=>/^\/(resources|compare)\//.test(p)],
  ['company','Company, pricing and other pages',()=>true]
];
function discover(route) {
  return '<link rel="alternate" type="text/markdown" href="'+mdUrl(route)+'">\n<link rel="describedby" href="'+origin+'/llms.txt">\n';
}
function generate(dir,{pilot=false,verify=false}={}) {
  const file=p=>path.join(dir,p);
  const read=p=>fs.readFileSync(file(p),'utf8');
  const outputs=new Map(), pages=new Map(), additions=new Map();
  const xml=read('sitemap.xml');
  const locs=[...xml.matchAll(/<url>\s*<loc>([^<>]+)<\/loc>\s*(?:<lastmod>([^<>]+)<\/lastmod>\s*)?<\/url>/g)];
  assert(locs.length && locs.length===(xml.match(/<loc>/g)||[]).length,'Check sitemap structure');
  const allowed = new Set();
  for(const [,url,modified] of locs) {
    const route=new URL(url).pathname;
    assert(/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(route) && url===origin+route && !route.startsWith('/llms/'),'Non-canonical sitemap entry '+url);
    assert(!allowed.has(route),'Duplicate '+route);
    allowed.add(route);
    if(pilot && !priority.has(route))continue;
    const html=read(route+'index.html');
    const page=readPage(html,url,modified||'');
    assert(page.text.length>250 && !/(?:<script\b|<form\b|formspree\.io|_gotcha|[{}]{2}[^{}]*[{}]{2}|^undefined$)/im.test(page.text),'Invalid Markdown for '+route);
    assert(html.includes('</head>') && !/<link[^>]+(?:text\/markdown|describedby)/i.test(html.replace(discover(route),'')), 'Conflicting HTML head '+route);
    pages.set(route,page);
    outputs.set(route+'index.md',page.text);
    additions.set(route+'index.html',html.replace(discover(route),'').replace('</head>',discover(route)+'</head>'));
  }
  const references = new Set();
  for(const [p,page] of pages) for(const href of page.links){
    const u=new URL(href);
    if(u.origin!==origin)continue;
    const target=decodeURIComponent(u.pathname);
    assert(!target.includes('..') && !target.includes('\\'),href);
    if(target.endsWith('/')) {
      assert(allowed.has(target)||target==='/chrome-extension-privacy/',p+' -> '+href);
      assert(fs.existsSync(file(target+'index.html')),href);
      if(u.hash && pages.has(target)) assert(pages.get(target).anchors.has(decodeURIComponent(u.hash.slice(1))),p+' broken fragment '+href);
    } else assert(fs.existsSync(file(target)),p+' missing file '+href);
    references.add(href);
  }
  const studies=evidence(dir,pages);
  outputs.set(citations,json({publisher:'CallTeam',source:origin+'/research/',studies}));
  let intro='# CallTeam\n\n> CallTeam is a B2B lead generation agency based in Calgary, Alberta. It provides human-led cold calling, appointment setting and sales development for companies in Canada and the United States.\n\n';
  intro+='Contact: '+email+'. The Markdown pages link to the original HTML sources. Use the study dates, sample and outcome definitions when quoting results.\n';
  let index=intro, full=intro;
  for(const [section,rows] of catalog) {
    index+='\n## '+section+'\n\n';
    for(const [p,name] of rows) {
      const page=pages.get(p);
      assert(page,'Missing priority page '+p);
      const study=studies.find(item=>item.source===page.url);
      index+='- '+link(name,mdUrl(p))+(study?': '+study.period.join(' to ')+'. '+study.summary+' '+study.caution+' '+link('Dataset DOI',study.doi):'')+'\n';
      full+='\n---\n\n'+page.text;
    }
    if(section.startsWith('Original')) index+='- '+link('Evidence, reporting windows, downloads and permanent identifiers (JSON)',origin+citations)+'\n';
    if(section.startsWith('Client')) {
      const {perryReview:clutch}=require('../../src/_includes/csn-client-evidence.js');
      assert(pages.get('/case-studies/').links.has(clutch),'Review source changed');
      index+='- '+link('Independent client review on Clutch',clutch)+'\n';
    }
  }
  index+='\n## Reference files\n\n- '+link('Full text of the '+priority.size+' selected pages above',origin+'/llms-full.txt')+'\n- '+link('All '+pages.size+' documents, source links, dates and SHA-256 hashes',origin+indexPath)+'\n\n## Optional\n\n';
  const manifest=[];
  for(const [bucket,title] of buckets) {
    const items=[...pages].filter(([route])=>buckets.find(b=>b[2](route))[0]===bucket).sort(([a],[b])=>a<b?-1:a>b?1:0);
    if(!items.length)continue;
    const name='/llms/'+bucket+'.txt';
    index+='- '+link(title+' ('+items.length+')',origin+name)+'\n';
    let body='# CallTeam · '+title+'\n\n> '+link('CallTeam directory',origin+'/llms.txt')+'\n\n## Pages\n\n';
    const market = route => priority.get(route)?.section;
    let group;
    if (bucket==='services') {
      const rank = route => ({Canada:0,'United States':1})[market(route)] ?? 2;
      items.sort(([a],[b])=>rank(a)-rank(b));
      body=body.replace('## Pages\n\n','');
    }
    for(const [route,page] of items) {
      if (bucket==='services') {
        const next = ['Canada','United States'].includes(market(route)) ? market(route) : 'Other services and markets';
        if (next!==group) body+=(group?'\n':'')+'## '+next+'\n\n';
        group=next;
      }
      const caption=cleanLabel(page.title.replace(/\s*[|–-]\s*CallTeam(?:\.ca)?$/i,''));
      body+='- '+link(caption,mdUrl(route))+'\n';
      manifest.push({title:caption,category:title,canonical:page.url,markdown:mdUrl(route),modified:page.modified||null,featured:priority.has(route),sha256:checksum(page.text)});
    }
    outputs.set(name,body);
  }
  outputs.set(indexPath,json({source:origin+'/sitemap.xml',count:pages.size,documents:manifest}));
  outputs.set('/llms.txt',index);
  outputs.set('/llms-full.txt',full);
  const video=read('/video-sitemap.xml');
  assert(!/\/index\.md|\/llms[./-]/.test(xml+video),'Discovery files leaked into a sitemap');
  for(const [name,content] of outputs) {
    if(name.endsWith('.json'))continue;
    for(const m of content.matchAll(/\]\((https:\/\/www\.callteam\.ca\/[^)\s]*)\)/g)){
      const target=new URL(m[1]).pathname;
      assert(outputs.has(target)||fs.existsSync(file(target+(target.endsWith('/')?'index.html':''))),name+' references '+target);
    }
  }
  // A local incremental rebuild must not expose a retired page as Markdown.
  // Only remove previously generated, unmodified files inside the output folder.
  if(fs.existsSync(file(indexPath))) {
    for(const old of JSON.parse(read(indexPath)).documents) {
      const prev=new URL(old.markdown);
      assert(prev.origin===origin && /^\/(?:[A-Za-z0-9_-]+\/)*index\.md$/.test(prev.pathname));
      if(outputs.has(prev.pathname)||!fs.existsSync(file(prev.pathname))) continue;
      assert(!verify && checksum(read(prev.pathname))===old.sha256, 'Stale output '+prev.pathname);
      fs.unlinkSync(file(prev.pathname));
      const html=prev.pathname.slice(0,-8)+'index.html';
      if(fs.existsSync(file(html))) fs.writeFileSync(file(html),read(html).replace(discover(prev.pathname.slice(0,-8)),''));
    }
  }
  // Verify every file independently against the current HTML and data before release.
  for(const [name,content] of [...outputs,...additions]){
    if(verify) {
      assert(fs.existsSync(file(name)) && read(name)===content,'Missing or inconsistent output '+name);
    } else {
      fs.mkdirSync(path.dirname(file(name)),{recursive:true});
      if(!fs.existsSync(file(name))||read(name)!==content)fs.writeFileSync(file(name),content);
    }
  }
  console.log((verify?'Verified':'Built')+' '+pages.size+' Markdown documents, '+priority.size+' featured, '+(outputs.size-pages.size-4)+' categories, '+references.size+' distinct local link destinations, '+studies.length+' evidence records.');
}
if(require.main===module)generate(path.resolve(__dirname,'../../_site'),{verify:process.argv.includes('--check')});
module.exports={generate,discover};
