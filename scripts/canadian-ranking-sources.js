'use strict';
// Read the rendered questions and the actual links so schema cannot drift from visible answers.
const {parseDocument, DomUtils: dom} = require('htmlparser2');
const {routes,links,current}=require('../src/_data/canadianRanks');
const directories=new Set(Object.values(links));
const faqRoutes=new Set(['Alberta','Edmonton','Toronto','Calgary','Montreal','Vancouver']);
const text=node=>dom.textContent(node).replace(/\s+/g,' ').trim();
const json=data=>JSON.stringify(data).replace(/</g,'\\u003c');
module.exports = function(html) {
  if (!html.includes('/assets/css/canadian-rankings-proof.css')) return html;
  const doc=parseDocument(html);
  const canonical=dom.findOne(n=>n.name==='link'&&n.attribs.rel==='canonical',doc.children)?.attribs.href;
  if(!canonical)return html;
  const key=routes[new URL(canonical).pathname];
  if(!key)return html;
  const main=dom.findOne(n=>n.name==='main',doc.children);
  const sources=dom.findAll(n=>n.name==='a'&&directories.has(n.attribs.href),main.children).map(n=>n.attribs.href);
  if(!sources.length)throw Error('Missing ranking sources on '+canonical);
  const questions=[];
  if(faqRoutes.has(key)){
    for(const e of dom.findAll(n=>n.name==='details',main.children)){
      const label=e.children.find(n=>n.name==='summary');
      if(!label||!text(label).endsWith('?'))continue;
      const body=e.children.filter(n=>n.name==='p').map(text).join(' ');
      if(body)questions.push({'@type':'Question',name:text(label),acceptedAnswer:{'@type':'Answer',text:body}});
    }
  }
  let hasFaq=false;
  html=html.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,(raw,start,body,end)=>{
    const schema=JSON.parse(body);
    let changed=false;
    for(const node of schema['@graph']||[schema]){
      if(node['@type']==='FAQPage')hasFaq=true;
      if(!['WebPage','CollectionPage'].includes(node['@type'])||node.url!==canonical)continue;
      node.citation=[...new Set([].concat(node.citation||[],sources))];
      if(!node.dateModified)node.dateModified=current.checked;
      changed=true;
    }
    return changed?start+json(schema)+end:raw;
  });
  if(questions.length&&!hasFaq){
    const faq={'@context':'https://schema.org','@type':'FAQPage','@id':canonical+'#campaign-faq',url:canonical,inLanguage:'en-CA',mainEntity:questions};
    html=html.replace('</head>',()=>'<script type="application/ld+json">'+json(faq)+'</script>\n</head>');
  }
  return html;
};
