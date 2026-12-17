'use strict';
// Negative fixtures only change in-memory strings and maps.
const assert = require('node:assert/strict');
const {verify,read,directory,run}=require('./check-script-upgrades');
const pages=require('../src/_data/scriptPages');
const get=k=>pages.find(p=>p.id===k);
run();
const d=directory();
let count=0;
function reject(p,change,re){
  const page=get(p);
  const route='/resources/cold-call-scripts/'+page.slug+'/index.html';
  const before=read(route),after=change(before);
  assert.notEqual(before,after,'Invalid mutation '+re);
  assert.throws(()=>verify(page,d,k=>k===route?after:read(k)),re);
  count++;
}
reject('CT-R101',h=>h.replace('data-copy-target="sw-opener"',''),/opening answer/);
reject('CT-R101',h=>h.replace(/href="[^"]+csv" download/,'href="#"'),/dated research/);
reject('CT-R104',h=>h.replace(/href="https:\/\/www.calgary.ca\/[^"]+"/,'href="#"'),/primary records/);
reject('CT-R023',h=>h.replace('data-evidence="example"','data-evidence="study"'),/evidence and copy/);
reject('CT-R023',h=>h.replace('data-copy-target="pickup-question"',''),/worked alternative/);
reject('CT-R101',h=>h.replace('kind="captions"','kind="audio"'),/video, captions/);
reject('CT-R104',h=>h.replace('data-reset','data-no-reset'),/tool controls/);
reject('CT-R104',h=>h.replace('id="faq"','id="missing"'),/FAQ/);
reject('CT-R101',h=>h.replace('id="about-callteam"','id="missing"'),/expertise/);
reject('CT-R023',h=>h.replace('?via=3pl-overflow-script',''),/attribution/);
reject('CT-R101',h=>h.replace(/<time datetime="[^"]+"/,'<time datetime="2000-01-01"'),/update date/);
reject('CT-R104',h=>h.replace(/<p class="sw-lead">[^<]+<\/p>/,'$&$&'),/repeated paragraph/);
for(const key of ['index','scripts','full']){
  assert.throws(()=>verify(get('CT-R104'),{...d,[key]:''}),/AI discovery/); count++;
}
const legacy=pages.find(p=>require('../config/script-upgrades.json').legacy[p.id]);
if(legacy){
  assert.throws(()=>verify({...legacy,seoTitle:legacy.seoTitle+' revised'},d),/registration/);count++;
}

reject('CT-R003',h=>h.replace('data-evidence="case"','data-evidence="example"'),/evidence and copy/);
reject('CT-R116',h=>h.replaceAll('href="/assets/downloads/CallTeam-Freight-Broker-Call-Sheet.pdf"','href="#"'),/printable/);
reject('CT-R106',h=>h.replace('id="complete-script"','id="complete-script" data-reset'),/tool-free/);
reject('CT-R095',h=>h.replace('#complete-script','#workshop'),/tool-free/);
reject('CT-R098',h=>h.replace('id="pickup-question"','id="lost"'),/worked decision/);
reject('CT-R039',h=>h.replace('data-reset','data-no-reset'),/tool controls/);
reject('CT-R111',h=>h.replace('id="sw-result"','id="lost"'),/tool controls/);
reject('CT-R111',h=>h.replace('href="https://www.bankofcanada.ca/','href="https://invalid.example/'),/guide source/);
reject('CT-R111',h=>h.replace(/<h3>Related guides<\/h3>[\s\S]*?<h3>More scripts/,'<h3>Related guides</h3><h3>More scripts'),/empty related guides/);
reject('CT-R110',h=>h.replace('href="#complete-script"','href="#call-brief"'),/jump target/);
reject('CT-R039',h=>h.replace('<pre id="full-script">','<p>Extra intro</p><pre id="full-script">'),/reading order/);
reject('CT-R023',h=>h.replace('class="sw-start">','class="sw-start"><button>Extra</button>'),/opening actions/);
reject('CT-R098',h=>h.replace('<div class="sw-reading">','<div class="sw-reading"><a href="/">More</a>'),/distraction/);
reject('CT-R101',h=>h.replace('<section id="workshop"','<section id="workshop"></section><section id="workshop"'),/tool controls|tool position/);
console.log(count+' negative cases blocked.');
