'use strict';
// This transform only handles paths explicitly listed in the cover register.
const {parseDocument,DomUtils}=require('htmlparser2');
const path=require('node:path');
const crypto=require('node:crypto');
const fs=require('node:fs');
const data=require('../src/_data/insightCovers.json');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const assets=new Set(),checksum=new Set(),originals=new Set();
for(const [page,c] of Object.entries(data)){
 if(!/^\/(?:[a-z0-9-]+\/)+$/.test(page)||page!==c.page||!c.alt.trim()||!c.caption.trim()||!/^#[\w-]+$/.test(c.target)||!/^([.#])[\w-]+$/.test(c.before)||c.images.length!==2||!c.sourceSha256||originals.has(c.sourceSha256))throw Error('Check cover record '+page);
 originals.add(c.sourceSha256);
 for(const [i,file] of c.images.entries()){
  if(!/^\/assets\/insights\/[a-z0-9-]+\.webp$/.test(file.path)||assets.has(file.path)||checksum.has(file.sha256))throw Error('Bad or repeated cover '+file.path);
  const b=fs.readFileSync(path.join(__dirname,'../src',file.path));
  if(b.length!==file.bytes||b.length>[300000,115000][i]||crypto.createHash('sha256').update(b).digest('hex')!==file.sha256||b.toString('ascii',8,12)!=='WEBP')throw Error('Check file '+file.path);
  assets.add(file.path);checksum.add(file.sha256);
 }
}
const css='<link rel="stylesheet" href="/assets/css/insight-covers.css">';
module.exports=function(content,outputPath){
 const page=this.page?.url || this.url;
 const c=data[page];
 if(!c||!outputPath||!outputPath.endsWith('.html'))return content;
 const doc=parseDocument(content,{withStartIndices:true});
 function only(sel){
  const matches=DomUtils.findAll(n=>sel[0]==='#'?n.attribs.id===sel.slice(1):(n.attribs.class||'').split(/\s+/).includes(sel.slice(1)),doc.children);
  if(matches.length!==1)throw Error(page+' expected one '+sel+' found '+matches.length);
  return matches[0];
 }
 const slot=only(c.before);only(c.target);
 if(!content.includes('</head>')||content.includes('data-ct-insight='))throw Error('Invalid insert '+page);
 const [big,small]=c.images;
 const html=`<figure class="ct-insight" data-ct-insight="${esc(c.slug)}" itemscope itemtype="https://schema.org/ImageObject">
 <a class="ct-insight-art" href="${big.path}" target="_blank" rel="noopener" aria-label="Open full image in a new tab. ${esc(c.alt)}">
  <picture><source media="(max-width: 740px)" type="image/webp" srcset="${small.path}">
  <img src="${big.path}" width="${big.width}" height="${big.height}" loading="lazy" decoding="async" alt="${esc(c.alt)}" itemprop="contentUrl"></picture>
 </a>
 <figcaption><span class="ct-insight-tag">${esc(c.category)}</span>
 <strong itemprop="name">${esc(c.headline)}</strong>
 <span class="ct-insight-copy" itemprop="caption">${esc(c.caption)}</span>
 <a class="ct-insight-go" href="${esc(c.target)}">${esc(c.label)} <span aria-hidden="true">↗</span></a>
 </figcaption>
</figure>`;
 const pos=slot.startIndex;
 return (content.slice(0,pos)+html+content.slice(pos)).replace('</head>',css+'</head>');
};
