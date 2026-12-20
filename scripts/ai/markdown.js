'use strict';
const { parseDocument, DomUtils: dom } = require('htmlparser2');
const assert = require('node:assert/strict');
const tags = (node,name) => dom.findAll(n=>n.name===name,node.children);
const clean = s => s.replace(/\s+/g,' ').replace(/\s+([.,;!?])/g,'$1').trim();
const label = n=>clean(dom.textContent(n));
const titleText = n=>n.type==='text'?n.data:n.attribs?.['aria-hidden']==='true'?'':(n.children||[]).map(titleText).join(' ');
const ignored = new Set('style script template noscript iframe svg object canvas nav dialog video source audio track form select option label input textarea button output progress picture'.split(' '));
const omit = /^(site-header|site-footer|contact-section|cta-band|breadcrumb-trail|script-copy-actions|sr-only|visually-hidden|ct-inline-start|ct-recognition|article-library-context|platform-partners|article-read-next|script-related-section|ctx-tools|context-tool-cta|pp-recognition|ct-nominee-link|ct-inline-player|lp-actions|cr-js|report-close|report-nav|mp-final|pp-close|benchmark-actions|benchmark-booking|watch-controls|video-controls|script-resource-final-cta|report-toc|article-tools|copy-status|article-about|report-about|script-resource-toc|script-hero-actions|op-actions|pp-actions|lp-hero-actions|cr-actions|cr-jumps|mp-jump)$/;
const safe = s => s.replace(/</g,'&lt;').replace(/>/g,'&gt;');
const linkText = s => clean(s).replace(/[[\]]/g,'\\$&').replace(/[→↗↓]+$/,'').trim();
const bracket = s=>s.replace(/\(/g,'%28').replace(/\)/g,'%29');
function readPage(html, url, modified) {
  const document=parseDocument(html);
  const canonical=tags(document,'link').filter(n=>n.attribs.rel==='canonical');
  assert.equal(canonical.length,1,url+' canonical count');
  assert.equal(canonical[0].attribs.href,url,url+' canonical target');
  const meta = key => tags(document,'meta').find(n=>n.attribs.name===key)?.attribs.content || '';
  assert(!/\b(noindex|none|nosnippet)\b/i.test(meta('robots')),url+' blocked page in sitemap');
  const root=tags(document,'main')[0]||tags(document,'article').find(n=>n.attribs.class?.split(' ').includes('article-page'))||tags(document,'body')[0];
  const title=label(tags(document,'title')[0]);
  const data=tags(document,'script').filter(n=>n.attribs.type==='application/ld+json').flatMap(n=>{
    const j=JSON.parse(dom.textContent(n)); return j['@graph']||[j];
  });
  const datasets=data.filter(n=>n['@type']==='Dataset');
  const anchors=dom.findAll(n=>!!n.attribs?.id,document.children).map(n=>n.attribs.id);
  const h1=tags(root,'h1')[0];
  assert(h1,url+' missing heading');
  const heading=clean(titleText(h1));
  const links=new Set();
  function render(n) {
    if(n.type==='text') return safe(n.data.replace(/\s+/g,' '));
    if(!n.name) return '';
    const t=n.name, a=n.attribs, classes=(a.class||'').split(/\s+/);
    // The optional cover points back to existing page content. Keep it out of text exports.
    if(t==='figure' && classes.includes('ct-insight') && a['data-ct-insight'])return '';
    if(ignored.has(t)||a['data-clarity-mask']==='true'||'hidden' in a||a['aria-hidden']==='true'||'data-nosnippet' in a||a['role']==='dialog'||a['role']==='navigation'||classes.some(x=>omit.test(x))||a.id==='contact'||t==='h1'||t==='img'||t==='footer') return '';
    const block=s=>s.trim()?'\n\n'+s.trim()+'\n\n':'';
    if(t==='br')return ' ';
    if(t==='pre')return block(dom.textContent(n).trim().split('\n').map(l=>'> '+safe(l)).join('\n'));
    if(t==='table'){
      // The interactive Cite button has no text equivalent. Give each record
      // a permanent source in the text table, using the same visible row link.
      if (a.id==='cr-table' && new URL(url).pathname==='/case-studies/') {
        const cell=v=>clean(v).replace(/\|/g,'\\|');
        const lines=['| Client | Industry | Service | Audience | Results | Timeframe | Source |',
                     '| --- | --- | --- | --- | --- | --- | --- |'];
        for(const row of tags(n,'tbody').flatMap(body=>tags(body,'tr'))){
          const anchor=tags(row,'a')[0], cols=tags(row,'td');
          const source=new URL(anchor.attribs.href,url).href;
          links.add(source);
          const fields=[linkText(label(anchor)),label(tags(row,'small')[0]),
            label(tags(cols[0],'strong')[0]),label(tags(cols[0],'span')[0]),
            tags(cols[1],'span').map(label).join(' · '),
            cols[2].children.filter(c=>c.name).map(label).join(' · '),
            '[Case study]('+bracket(source)+')'];
          assert(fields.every(Boolean),'Incomplete case-study record at '+source);
          lines.push('| '+fields.map(cell).join(' | ')+' |');
        }
        return block(lines.join('\n'));
      }
      const rows=tags(n,'tr').map(row=>row.children.filter(c=>c.name==='td'||c.name==='th').map(c=>clean(render(c)).replace(/\|/g,'\\|')));
      if(!rows.length) return '';
      const size=Math.max(...rows.map(r=>r.length));
      const row=r=>'| '+r.concat(Array(size-r.length).fill('')).join(' | ')+' |';
      const cap=tags(n,'caption')[0];
      return (cap?block(label(cap)):'')+block([row(rows[0]),row(Array(size).fill('---')),...rows.slice(1).map(row)].join('\n'));
    }
    if(t==='ol'||t==='ul'){
      let i=Number(a.start)||1;
      return block(n.children.filter(c=>c.name==='li').map(c=>clean(render(c)).replace(/^#{2,6} /,'')).filter(Boolean).map(v=>(t==='ol'?(i++)+'. ':'- ')+v).join('\n'));
    }
    const body = n.children.map(render).join('');
    const flat=clean(body);
    if(t==='a'){
      if(!a.href||!flat)return body;
      const u=new URL(a.href,url);
      if(!['https:','http:'].includes(u.protocol)||/^(calendly\.com|widget\.clutch\.co)$/.test(u.hostname))return '';
      if(u.hash && u.pathname===new URL(url).pathname && u.origin===new URL(url).origin) return ' '+flat+' ';
      const txt=linkText(flat.replace(/#{2,6} /g,''));
      if(!txt)return '';
      // The via code describes a physical link on the website. Reusing it in
      // a Markdown citation would incorrectly credit a click to that button.
      if (u.origin === new URL(url).origin && u.pathname === '/b2b-appointment-setting-quote/')
        u.searchParams.delete('via');
      const href=bracket(u.href);
      links.add(href);
      const result='['+txt+']('+href+')';
      return /\n/.test(body.trim())?'\n'+result+'\n':' '+result+' ';
    }
    if(!flat)return '';
    if(/^h[2-6]$/.test(t))return block('#'.repeat(+t[1])+' '+flat);
    if(t==='summary')return block('### '+flat);
    if(t==='dt')return '\n- **'+flat+'** ';
    if(t==='dd')return flat+' ';
    if(t==='blockquote')return block('> '+flat);
    if(['p','figcaption','address'].includes(t))return block(flat);
    if(['header','section','aside','article','main','dl','figure','details','div'].includes(t))return block(body);
    if(['span','small','strong','b','em','cite','time','mark'].includes(t))return ' '+body.trim()+' ';
    return body;
  }
  const content=render(root).split('\n').map(clean).join('\n').trim().replace(/\n{3,}/g,'\n\n').replace(/\n\n(?=- \*\*)/g,'\n').replace(/ +([’']s\b)/g,'$1');
  const head = ['# '+safe(heading),'[Canonical source]('+url+')','Publisher: CallTeam'+(modified?'  \nPage updated: '+modified:'')];
  const text=[...head,content].join('\n\n')+'\n';
  return {url,title,heading,modified,text,links,anchors:new Set(anchors),datasets};
}
module.exports = readPage;
