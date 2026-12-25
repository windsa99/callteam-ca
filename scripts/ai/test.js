'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const dir=path.resolve(__dirname,'../../_site');
const origin=require('../../src/_data/site.json').url;
const read=p=>fs.readFileSync(path.join(dir,p),'utf8');
const index=read('llms.txt'), full=read('llms-full.txt');
const {documents}=JSON.parse(read('llms/manifest.json'));
const {studies}=JSON.parse(read('llms/research.json'));
const urls=new Set([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const canonical=new Set();
const priority=require('./catalog').flatMap(([,links])=>links.map(row=>origin+row[0]));
const targets=txt=>[...txt.matchAll(/\]\((https:\/\/www\.callteam\.ca\/[^)\s]+)\)/g)].map(m=>m[1]);
assert(index.indexOf('## Original research')>0 && index.indexOf('## Original research')<index.indexOf('## Client results'));
assert.equal(new Set(priority).size,priority.length);
assert.deepEqual(targets(index).filter(u=>u.endsWith('.md')),priority.map(u=>u+'index.md'));
const linked=targets(index).filter(u=>u.includes('/llms/')&&u.endsWith('.txt')).flatMap(url=>targets(read(new URL(url).pathname)).filter(u=>u.endsWith('.md')));
assert.equal(linked.length,urls.size);
assert.equal(new Set(linked).size,urls.size);
for(const row of documents){
  const u=new URL(row.canonical), md=read(u.pathname+'index.md'), html=read(u.pathname+'index.html');
  assert.equal(u.origin,origin);
  assert(urls.delete(row.canonical),'Unlisted or duplicate page '+row.canonical);
  canonical.add(row.canonical);
  assert.equal(row.markdown,row.canonical+'index.md');
  assert(linked.includes(row.markdown));
  assert.equal(new URL('./',row.markdown).href,row.canonical);
  assert.equal(crypto.createHash('sha256').update(md).digest('hex'),row.sha256);
  assert(md.includes('[Canonical source]('+row.canonical+')') && md.startsWith('# '));
  assert.equal((html.match(/rel="alternate" type="text\/markdown"/g)||[]).length,1);
  assert.equal((html.match(/rel="describedby" href="https:\/\/www\.callteam\.ca\/llms.txt"/g)||[]).length,1);
  assert(html.split('</head>')[0].includes('type="text/markdown" href="'+row.markdown+'"'));
  assert(!/<(?:input|button|form|style|script)\b|formspree\.io|_gotcha|data-clarity-mask|<\!--|localhost:|\/workspace\/scratch\//i.test(md));
  assert.equal(row.featured,priority.includes(row.canonical));
  if(row.featured)assert(full.includes(md),row.canonical);
}
assert.equal(urls.size,0);
assert.equal(documents.length,canonical.size);
for(const study of studies){
  assert(canonical.has(study.source)&&index.includes(study.doi)&&index.includes(study.summary));
  for(const url of study.downloads) {
    const d=new URL(url);
    assert.equal(d.protocol,'https:');
    if(d.origin===origin)assert(read(d.pathname).length>100);
  }
}
assert(!fs.existsSync(path.join(dir,'chrome-extension-privacy/index.md')));
assert(!read('chrome-extension-privacy/index.html').includes('text/markdown'));
assert(!read('robots.txt').includes('Disallow: /llms'));
const headers=require('../../vercel.json').headers.find(h=>h.source==='/:path*/index.md').headers;
assert(headers.some(h=>h.key==='Link'&&h.value.includes('<./>; rel="canonical"')));
assert(headers.some(h=>h.key==='Content-Type'&&h.value.startsWith('text/markdown')));
require('./check-markets')(read,origin);
console.log('AI directory checks passed: coverage, canonical targets, hashes, citations, HTML discovery, exclusions, content types and selected full text.');
