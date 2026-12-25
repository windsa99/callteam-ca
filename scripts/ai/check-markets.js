'use strict';
const assert = require('node:assert/strict');
const {parseDocument, DomUtils: dom} = require('htmlparser2');

// Deliberately independent of catalog.js. Removing a row there must fail the build.
const guide = '/us-buyer-guide/';
const caLead = '/b2b-lead-generation-canada/';
const caMeet = '/services/b2b-appointment-setting/';
const usLead = '/b2b-lead-generation-usa/';
const usMeet = '/services/us-b2b-appointment-setting/';
const caStudy = '/resources/canadian-b2b-cold-calling-report/';
const reports = [
  '/resources/b2b-cold-calling-report/',
  '/resources/cold-call-to-signed-client-study/',
  '/resources/us-cold-calling-benchmarks/'
];
const comparisons = [
  '/articles/best-b2b-cold-calling-companies-usa/',
  '/articles/best-b2b-lead-generation-companies-usa/'
];
const guideServices = [
  usLead, usMeet,
  '/services/msp-lead-generation/', '/services/commercial-cleaning-appointment-setting/',
  '/services/us-market-entry-sales/'
];
const services = [...guideServices, '/services/b2b-lead-qualification/', '/services/industrial-appointment-setting/'];
const canada = [caLead, caMeet];
const caLabel = /\bCanad(?:a|ian)\b/i;
const usLabel = /\bU\.S\.|\bUS\b|\bUnited States\b/;

function section(text, name) {
  const part = text.split('\n## '+name+'\n');
  assert.equal(part.length, 2, 'Expected one directory section for '+name);
  return part[1].split('\n## ')[0];
}

module.exports = function checkMarkets(read, origin) {
  const index = read('llms.txt'), serviceList = read('llms/services.txt');
  function group(text, name, paths, label) {
    const block = section(text, name);
    const rows = block.split('\n').filter(line=>line.startsWith('- '));
    for (const path of paths) {
      const row = rows.find(line=>line.includes(']('+origin+path+'index.md)'));
      assert(row, 'Missing priority page in '+name+': '+path);
      if (label) assert.match(row.split('](')[0],label,'Wrong market label for '+path);
    }
    return rows.length;
  }
  for (const text of [index, serviceList]) {
    const us = text===index ? [guide,...services] : services;
    assert.equal(group(text,'Canada',canada,caLabel),canada.length,'Unexpected Canadian destination');
    assert.equal(group(text,'United States',us,usLabel),us.length,'Unexpected U.S. destination');
  }
  group(index,'Original research and data',[caStudy],caLabel);
  group(index,'Original research and data',reports,usLabel);
  group(index,'Provider selection guides',comparisons,usLabel);
  assert(section(index,'United States').includes('[U.S. Buyer Guide,'),'Check the guide label');

  function checkLinks(path, targets, crossMarket, country) {
    const doc = parseDocument(read(path+'index.html'));
    const root = dom.findOne(n=>n.name==='main'||(n.name==='article'&&n.attribs.class?.split(' ').includes('article-page')),doc.children);
    assert(root,'Missing page content at '+path);
    const md = read(path+'index.md');
    const seen = new Set();
    // Include closing booking sections even where the Markdown export omits buttons.
    for (const a of dom.findAll(n=>n.name==='a'&&n.attribs.href,root.children)) {
      const u = new URL(a.attribs.href,origin+path);
      if (u.origin!==origin) continue;
      const label = dom.textContent(a).replace(/\s+/g,' ').trim();
      if (crossMarket.includes(u.pathname)) {
        assert.match(label,country,'Unlabelled cross-border link on '+path+' to '+u.pathname);
      }
      if (!targets.includes(u.pathname)) continue;
      if (reports.includes(path)) assert.match(label,usLabel,'U.S. report needs a clear service label at '+path);
      if (u.pathname===guide) assert.equal(label,'U.S. Buyer Guide',path+' guide label');
      if (label && md.includes(']('+u.href+')')) seen.add(u.pathname);
    }
    for (const target of targets) assert(seen.has(target),path+' needs a content link in HTML and Markdown to '+target);
  }
  const us = [usLead,usMeet];
  for (const path of [...reports,guide]) checkLinks(path,us,canada,caLabel);
  for (const path of [...guideServices,...comparisons]) checkLinks(path,[guide],canada,caLabel);
  checkLinks(caLead,[caMeet],us,usLabel);
  checkLinks(caMeet,[caLead],us,usLabel);
  checkLinks(caStudy,[caLead],us,usLabel);
  assert(read(guide+'index.md').includes('\nU.S. Buyer Guide\n'),'Check the public guide name');
  console.log('Market checks passed for both directories, country services, research and buyer guide links.');
};
