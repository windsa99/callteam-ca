'use strict';
// Deliberately break in-memory copies only. No file edits, bookings or network calls.
const assert = require('node:assert/strict');
const path = require('node:path');
const {audit,inspect,classify,directory,duplicates,hash}=require('./check-commercial-pages');
const cfg=require('../config/commercial-pages.json');

// Exercise the same service with a named author and with agency attribution.
function testAttribution(site) {
  const route='/services/b2b-telephone-research/';
  const render=require('./ai/markdown');
  const canonical=site.records.get(route).canonical;
  const original=site.read(route+'index.html');
  const {parseDocument,DomUtils:dom}=require('htmlparser2');
  const {harjSingh}=require('../src/_data/authors.json');
  const {organizationId}=require('../src/_data/site.json');
  function sample(visible,structured) {
    const doc=parseDocument(original);
    const about=dom.findOne(n=>n.attribs['data-ct-section']==='about',doc.children);
    const byline=visible ? '<p>Written by <a href="'+harjSingh.url+'">'+harjSingh.name+'</a></p>' : '';
    // Build both modes independently of the live page's editorial choice.
    const section='<section data-ct-section="about"><h2>About CallTeam</h2>'+
      '<p>CallTeam is a B2B lead generation agency serving Canada and the U.S.</p>'+byline+
      '<a href="/resources/b2b-cold-calling-report/">Read our study</a>'+
      '<time datetime="'+site.records.get(route).modified+'">Updated</time></section>';
    dom.replaceElement(about,parseDocument(section).children[0]);
    for (const script of dom.findAll(n=>n.attribs.type==='application/ld+json',doc.children)) {
      const json=JSON.parse(dom.textContent(script));
      for (const node of json['@graph']||[json]) if(node['@type']==='WebPage') {
        node.publisher={'@id':organizationId};
        if (structured) node.author={'@id':harjSingh.id};
        else delete node.author;
      }
      if (json['@graph']) json['@graph']=json['@graph'].filter(n=>n['@type']!=='Person');
      script.children[0].data=JSON.stringify(json);
    }
    return dom.getOuterHTML(doc);
  }
  function errors(html) {
    const meta=site.records.get(route);
    const markdown=render(html,canonical,meta.modified).text;
    return inspect({...site,route,html,markdown,record:{...meta,sha256:hash(markdown)}}).errors;
  }
  const agency=sample(false,false);
  assert.deepEqual(errors(agency),[]);
  assert.deepEqual(errors(sample(true,true)),[]);
  for (const invalid of [sample(true,false),sample(false,true),
    agency.replaceAll('"publisher":{"@id":"'+organizationId+'"','"publisher":{"@id":"#wrong"'),
    agency.replace('About CallTeam</h2>', 'Missing</h2>'),
    agency.replace('href="/resources/b2b-cold-calling-report/">Read our study','href="/">Read our study')]) {
    assert(errors(invalid).some(e=>e.startsWith('11 Authority')),'Attribution mismatch or missing evidence should fail');
  }
}
function run(site) {
  testAttribution(site);
  const report=audit(site);
  assert.deepEqual(report.errors,[]);
  for(const p of cfg.required) assert(report.checked.includes(p),p);
  for (const route of cfg.evidencePages) {
    assert(cfg.required.includes(route));
    const source=site.read(route+'index.html');
    for (const html of [source.replace('<main','<a href="/roi-calculator/">ROI</a><main'),
      source.replace('</main>', '<input type="number"></main>'),
      source.replace('</main>', '<input type="radio" name="prospects" id="pp-extra"></main>'),
      source.replace('data-ct-section="evidence"','data-ct-section="missing"')]) {
      const changed=inspect({...site,route,html,record:site.records.get(route),markdown:site.read(route+'index.md')});
      assert(changed.errors.some(e=>e.startsWith('07 Evidence')),route+' evidence regression');
    }
  }
  const route='/ai-lead-generation-services/';
  const base={...site,route,record:site.records.get(route),html:site.read(route+'index.html'),
    markdown:site.read(route+'index.md')};
  const result=inspect(base);
  assert.deepEqual(result.errors,[]);
  let count=0;
  function reject(name,id,changes){
    const got=inspect({...base,...changes});
    assert(got.errors.some(s=>s.startsWith(id)),name+' should have failed '+id+': '+got.errors);
    count++;
  }
  function change(name,id,from,to='') {
    const html=base.html.replace(from,to);
    assert.notEqual(html,base.html,'Update test fixture for '+name);
    reject(name,id,{html});
  }
  change('extra headline','01','<h1','<h1>Extra</h1><h1');
  change('no description','01','name="description"','name="missing"');
  change('no answer','02',/<p class="cp-intro">.*?<\/p>/);
  change('hidden proof','03','class="cp-case"','class="cp-case" hidden');
  change('generic case link','03',/href="\/case-studies\/[^"]+"/,'href="/case-studies/"');
  change('uncited research','04 Research','id="cp-fact">CallTeam Research','id="cp-fact">An estimate');
  change('unattributed hero','04 Research opening','According to CallTeam Research','Our team');
  change('hidden hero research','04 Research opening','data-ct-opening','data-ct-opening hidden');
  change('wrong opening report','04 Research opening',/href="[^"]+">According to CallTeam Research/,'href="/research/">According to CallTeam Research');
  change('wrong opening figure','04 Research opening',/(According to CallTeam Research<\/a>, [^<]*?)\d[\d,]*/,'$1'+'99999');
  change('duplicate opening attribution','04 Research opening','data-ct-opening','data-ct-opening></p><p data-ct-opening');
  change('unrelated DOI','04 Citation',/href="https:\/\/doi\.org\/[^"]+"/,'href="https://doi.org/10.0000/incorrect"');
  change('missing dataset','04 Citation',/<a [^>]+>CSV<\/a>/);
  change('no copy action','04 Copy','data-cite','data-unused');
  change('no fee or quote','05','class="cp-cost"','class="blank"');
  change('no comparison','06','class="cp-pair"','class="blank"');
  change('no tool inputs','07',/<input\b[^>]*>/g);
  change('missing output','07',/<output[^>]*>.*?<\/output>/);
  change('missing script','07','/assets/js/commercial-proof.js','/assets/js/none.js');
  change('no example','08',/<blockquote>.*?<\/blockquote>/);
  change('missing captions','09',/<track\b[^>]*>/);
  reject('missing video file','09',{asset:f=>!f.endsWith('.mp4') && site.asset(f)});
  change('no transcript','09',/href="\/videos\/[^"]+"/,'href="/"');
  change('structured FAQ differs from visible copy','10',/<summary>[^<]+<\/summary>/,'<summary>Wrong</summary>');
  change('missing About','11','id="about-callteam"','id="removed"');
  change('stale date','11',/<time datetime="[^"]+"/,'<time datetime="2001-01-01"');
  change('noindex','12 Indexability','content="index, follow','content="noindex, follow');
  change('missing shared CSS','Design','/assets/css/commercial-proof.css','/assets/css/missing.css');
  change('grey lead','Design','class="cp-intro"','class="cp-intro" style="color:grey"');
  for(const [name,from,to] of [['font','Inter','Arial'],['top gap','--intro-pad:40px','--intro-pad:140px']]){
    reject(name,'Design',{read:f=>f.endsWith('commercial-proof.css')?site.read(f).replaceAll(from,to):site.read(f)});
  }
  const training='/services/sdr-training/';
  reject('unreadable scorecard link','Design links',{route:training,html:site.read(training+'index.html'),
    read:f=>f.endsWith('service-review.css')?site.read(f).replaceAll('color: inherit','color: blue'):site.read(f)});
  change('no canonical','12','rel="canonical"','rel="wrong"');
  change('wrong service','12','"@type":"Service"','"@type":"Thing"');
  reject('omitted directory entry','12',{record:undefined});
  reject('stale Markdown','12',{markdown:base.markdown+'changed'});
  change('no attribution','13','/assets/js/booking-attribution.js','/assets/js/none.js');
  change('missing button label','13',/data-booking-placement="[^"]+"/);
  change('broken booking URLs','13',/https:\/\/calendly.com\/hello-callteam\/new-meeting/g,'#');
  const seen=new Map();
  duplicates(seen,{...result,route});
  const duplicate={...result,errors:[],warnings:[],route:'/services/test/'};
  duplicates(seen,duplicate);
  assert(duplicate.errors.some(s=>s.includes('finding')));
  assert(duplicate.errors.some(s=>s.includes('title')));
  assert(duplicate.warnings.some(s=>s.includes('answer')));
  const legacy='/services/older-page/';
  const config={required:[],legacyMarkdownSHA256Prefix:{[legacy]:hash('previous').slice(0,16)}};
  assert.equal(classify(legacy,'',hash('previous'),config),'unchanged');
  assert.equal(classify(legacy,'',hash('changed'),config),'refreshed');
  assert.equal(classify('/services/new-page/','',''),'new');
  assert.equal(classify('/b2b-lead-generation-halifax/','',''),'new');
  assert.equal(classify('/enterprise/','{"@type":"Service"}',''),'new');
  assert.equal(classify('/custom/','<main data-commercial-page>',''),'required');
  // The main directory now follows the same release checks as its managed services.
  assert.equal(classify('/services/','',''),'required');
  assert.equal(classify('/services/','','',config),'');
  const hub=site.read('/services/index.html');
  const offers=Array.from(hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
    .flatMap(m=>JSON.parse(m[1])['@graph']||[]).find(n=>n['@type']==='OfferCatalog');
  const links=Array.from(hub.matchAll(/data-directory="[^"]+" href="([^"]+)"/g),m=>m[1]);
  assert(links.length && new Set(links).size===links.length);
  assert.deepEqual(offers.itemListElement.map(n=>new URL(n.itemOffered.url).pathname).sort(),links.sort());
  for (const route of site.routes) if (/^\/services\/[^/]+\/$/.test(route)) assert(links.includes(route),route);
  for (const p of ['/','/articles/sales-training/','/b2b-lead-generation-roi-calculator/',
    '/resources/b2b-lead-generation-pricing-report/','/videos/intro/']) assert.equal(classify(p,'',''),'',p);
  const newRoute='/services/missing-page-test/';
  const added=audit({...site,routes:[newRoute],read:f=>f.startsWith(newRoute)?'<main>Incomplete</main>':site.read(f)});
  assert(added.errors.some(e=>e.includes(newRoute+' · 01')));
  const removed=audit({...site,read:f=>{if(f.startsWith(route))throw Error('Absent');return site.read(f);}});
  assert(removed.errors.some(e=>e.includes(route+' · Cannot validate')));
  assert.equal(inspect({...base,fee:'US$9,000'}).errors.length,0);
  assert(inspect({...base,fee:'US$9,000'}).warnings.some(e=>e.startsWith('05')));
  console.log('PASS: '+report.checked.length+' complete service pages. Rejected '+count+
    ' broken variants. Scope, missing pages, duplication and advisory checks passed.');
}
if(require.main===module) run(directory(path.resolve(__dirname,'../_site')));
module.exports=run;
module.exports.testAttribution=testAttribution;
