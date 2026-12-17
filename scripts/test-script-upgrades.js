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
console.log(count+' negative cases blocked.');
reject('CT-R003',h=>h.replace('data-evidence="case"','data-evidence="example"'),/evidence and copy/);
reject('CT-R116',h=>h.replaceAll('href="/assets/downloads/CallTeam-Freight-Broker-Call-Sheet.pdf"','href="#"'),/printable/);
console.log('Campaign evidence and freight download regression checks passed.');
