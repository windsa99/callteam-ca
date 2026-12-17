'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {calc}=require('../src/assets/js/guide-refresh');
const {parseDocument,DomUtils:dom}=require('htmlparser2');
assert.match(calc('zoominfo',{cost:100,tested:50,usable:32}),/\$3.13.*64.0%/);
assert.match(calc('zoominfo',{cost:0,tested:1,usable:1}),/\$0.00/);
assert.match(calc('zoominfo',{cost:10,tested:1,usable:0}),/unavailable/);
assert.match(calc('zoominfo',{cost:10,tested:1,usable:2}),/valid values/);
assert.match(calc('zoominfo',{cost:NaN,tested:1,usable:0}),/valid values/);
assert.match(calc('fieldcrm',{cost:2700,reps:5,rate:45,weeks:50}),/14.4.*72.0/);
assert.match(calc('fieldcrm',{cost:0,reps:5,rate:45,weeks:50}),/0.0/);
assert.match(calc('fieldcrm',{cost:2700,reps:0,rate:45,weeks:50}),/valid values/);
assert.match(calc('fieldcrm',{cost:2700,reps:1,rate:0,weeks:50}),/valid values/);
const slugs=['zoominfo-alternatives','best-cold-calling-dialers','best-crm-for-outside-sales'];
const root=path.resolve(__dirname,'../_site');
for(const slug of slugs){const file=path.join(root,'resources',slug,'index.html'),doc=parseDocument(fs.readFileSync(file,'utf8'));const nodes=fn=>dom.findAll(fn,doc.children);const ids=new Set(nodes(n=>n.attribs?.id).map(n=>n.attribs.id));
 assert.equal(nodes(n=>n.name==='h1').length,1);assert.equal(nodes(n=>n.attribs?.id==='about-callteam').length,1);assert.equal(nodes(n=>n.attribs?.['data-ct-opening']!==undefined).length,1);
 assert.equal(nodes(n=>n.attribs?.['data-copy-citation']!==undefined).length,1);assert(nodes(n=>n.name==='video').length>=1);
 assert.equal(nodes(n=>n.name==='a'&&n.attribs.href?.includes('/b2b-appointment-setting-quote/?via=')).length,2);
 for(const a of nodes(n=>n.name==='a'&&n.attribs.href)){const h=a.attribs.href;if(h.startsWith('#'))assert(ids.has(h.slice(1)),slug+' broken anchor '+h);if(h.startsWith('/')){const u=new URL(h,'https://www.callteam.ca');const p=path.join(root,decodeURIComponent(u.pathname));assert(fs.existsSync(p),slug+' '+h);}}
 for(const n of nodes(n=>['video','source','track'].includes(n.name))){for(const key of ['src','poster']){const a=n.attribs[key];if(a?.startsWith('/'))assert(fs.existsSync(path.join(root,a)),a);}}
}
console.log('3 refreshed guides: calculator bounds, proofs, citations, media, about, tracked CTA and local links passed.');
