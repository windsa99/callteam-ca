'use strict';
const {DomUtils: dom} = require('htmlparser2');
const entries = require('../src/_data/openingResearch');
const {url: origin} = require('../src/_data/site.json');
const clean = value => String(value || '').replace(/\s+/g,' ').trim();
const label = 'According to CallTeam Research';
const find = (el,test) => dom.findAll(test,el?.children || []);
const text = el => el ? clean(dom.textContent(el)) : '';
const isNote = el => Object.hasOwn(el.attribs,'data-ct-opening');
const hidden = n => ['details','template','dialog','noscript'].includes(n.name) ||
  Object.hasOwn(n.attribs,'hidden') || n.attribs['aria-hidden']==='true' ||
  /(?:display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?:\s*;|$))/i.test(n.attribs.style || '');

// Both service and editorial checks pass their actual visible opening and the lower report.
function openingOK({route,main,hero,report,markdown}) {
  const entry = entries[route];
  if (!entry || !hero || !find(hero,n=>n.name==='h1').length) return false;
  const notes=find(main,isNote);
  if (notes.length!==1 || !find(hero,isNote).includes(notes[0])) return false;
  const n=notes[0],a=find(n,el=>el.name==='a');
  if (n.name!=='p' || a.length!==1 || text(a[0])!==label ||
      a[0].attribs.href!==entry.report || report!==origin+entry.report) return false;
  for (let p=n;p && p!==main;p=p.parent) if (hidden(p)) return false;
  if (find(n,hidden).length || !/\d/.test(entry.finding)) return false;
  const rest=entry.finding+(entry.takeaway?' '+entry.takeaway:'');
  const exact=label+', '+rest;
  if (text(n)!==exact || text(main).split(label).length!==2) return false;
  return clean(markdown).includes('['+label+']('+report+'), '+rest);
}
module.exports=openingOK;
