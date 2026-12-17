'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {parseDocument,DomUtils:dom}=require('htmlparser2');
const {quoteSources}=require('../src/b2b-appointment-setting-quote.11tydata');
const reg=new Map(quoteSources.map(r=>[r.id,r.path]));
const root=path.resolve(__dirname,'../_site'), seen=new Set(), routes=new Set();
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name.endsWith('.html'))check(f);}}
function check(f){const route='/'+path.relative(root,f).replace(/index\.html$/,'');
const doc=parseDocument(fs.readFileSync(f,'utf8'));
for(const a of dom.findAll(n=>n.name==='a'&&n.attribs.href,doc.children)){
 let href;try{href=new URL(a.attribs.href,'https://www.callteam.ca'+route);}catch{continue;}
 if(!['www.callteam.ca','callteam.ca'].includes(href.hostname)||href.pathname.replace(/\/$/,'')!=='/b2b-appointment-setting-quote')continue;
 const id=href.searchParams.get('via');
 // A quote-page same-page anchor isn't an incoming referral.
 if(route==='/b2b-appointment-setting-quote/'&&a.attribs.href.startsWith('#'))continue;
 assert.equal(reg.get(id),route,'Unattributed or mismatched quote link: '+route+' '+a.attribs.href);
 assert(!seen.has(id),'Duplicate quote placement '+id);seen.add(id);routes.add(route);
}}
walk(root);assert.equal(seen.size,reg.size,'A registered quote placement is missing from rendered pages');
console.log('Quote attribution coverage: '+seen.size+' links across '+routes.size+' pages; every placement registered.');
