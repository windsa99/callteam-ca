'use strict';
const fs=require('node:fs'),path=require('node:path');
const {parseDocument,DomUtils:dom}=require('htmlparser2');
const defaultData=require('../src/_data/clutch');
const {verifiedByRoute}=require('../src/_data/canadianRanks');
const image=c=>fs.existsSync(path.join('_site',c.image))?c.image:c.original;
const cls=e=>(e.attribs?.class||'').split(/\s+/);
function proof(html,route){
 const data=verifiedByRoute[route] || defaultData;
 const key=data.placements[route];
 if(!key || html.includes('data-ct-ranking='))return html;
 const us=key==='us', c=data.entries[us?'lead':key==='city'?'localOut':key];
 const doc=parseDocument(html,{withStartIndices:true,withEndIndices:true});
 const all=dom.findAll(n=>Boolean(n.name),doc.children);
 const main=all.find(n=>n.name==='main') || all.find(n=>n.name==='article') || doc;
 const nodes=dom.findAll(n=>Boolean(n.name),main.children);
 const comparison=/^\/(articles|resources|compare)\//.test(route);
 const heading=nodes.find(n=>/^h[23]$/.test(n.name)&&/\bCallTeam\b/i.test(dom.textContent(n))&&!/research|vs\.? |methodology/i.test(dom.textContent(n)));
 const old=nodes.find(n=>n.name==='aside'&&cls(n).includes('ct-recognition'));
 const title=c.rank?'#'+c.rank+' for '+c.label.replace(/^./,v=>v.toLowerCase()).replace('b2B','B2B'):'Top Company for call centres';
 const more=key==='city'?'<p><a href="'+data.entries.city.url+'">#2 for call centres in Calgary</a> · <a href="'+data.manifest[0].url+'">#1 for Calgary lead generation on The Manifest</a></p>':key==='training'?'<p><a href="'+data.local[1].url+'">#1 for sales consultants in Calgary</a> · <a href="'+data.local[5].url+'">#2 for corporate coaching in Alberta</a></p>':'';
 const note=us?'<a href="'+data.study+'">U.S. campaign</a> · Eight meetings held, four quoted opportunities and one signed client. ':key==='city'?'<a href="/articles/callteam-canadian-choice-award-finalist-2027/">Canadian Choice Award · Calgary finalist</a> · ':'';
 const historic=['/b2b-lead-generation-calgary/','/b2b-lead-generation-edmonton/','/services/staffing-agency-lead-generation/','/services/professional-services-lead-generation/'];
 const panel='<aside class="'+(historic.includes(route)?'ct-recognition ':'')+'ct-rank-context" data-ct-ranking="'+key+'" aria-label="CallTeam recognition" data-ct-recognition'+(old?.attribs.id?' id="'+old.attribs.id+'"':'')+'>'+
 '<a class="ct-rank-symbol" href="'+c.url+'" target="_blank" rel="noopener" data-award-placement="page" data-award-key="clutch-'+c.id+'"><img loading="lazy" decoding="async" src="'+image(c)+'" width="139" height="150" alt="'+c.alt+'"></a>'+
 '<div>'+(note?'<p>'+note.trim().replace(/ ·$/,'')+'</p>':'')+
 '<strong>CallTeam · '+title+' '+(c.market==='Global'?'worldwide':'in '+c.market)+'</strong>'+more+
 '<small><a href="'+c.url+'" target="_blank" rel="noopener">Clutch '+(c.rank?'Leaders Matrix':'directory')+'</a> · '+data.date+' <a href="/awards/#clutch-rankings">Rankings and reviews →</a></small></div></aside>';
 // Use a complete block boundary so grids, buttons, article copy and existing proof stay intact.
 let at;
 if(comparison&&heading){
   let parent=heading.parent;
   while(parent&&parent!==main&&!['section','article'].includes(parent.name))parent=parent.parent;
   if(parent&&parent!==main&&parent.endIndex!=null&&parent.endIndex-heading.endIndex<14000)at=parent.endIndex+1;
   else {
    const p=nodes.find(n=>n.name==='p'&&n.startIndex>heading.endIndex&&n.parent===heading.parent);
    if(p)at=p.endIndex+1;
   }
 }
 if(!comparison&&!us){
   const h=nodes.find(n=>n.name==='h1');
   if(h){
     let b=h.parent;
     while(b&&b!==main&&b.parent!==main&&b.name!=='header'&&b.name!=='section'&&!/hero|intro/.test(b.attribs?.class||''))b=b.parent;
     while(b&&b!==main&&b.parent!==main&&b.parent?.name&&b.parent.endIndex-b.endIndex<5500)b=b.parent;
     if(b&&b!==main&&b.endIndex!=null&&b.endIndex-h.endIndex<24500&&(!old||b.endIndex<old.startIndex))at=b.endIndex+1;
     if(!at){
       const next=nodes.find(n=>n.name==='section'&&n.startIndex>h.endIndex&&n.startIndex-h.endIndex<22000);
       if(next&&(!old||next.startIndex<old.startIndex))at=next.startIndex;
     }
   }
 }
 if(!at&&!old){
   const h1=nodes.find(n=>n.name==='h1');
   const first=nodes.find(n=>n.name==='section'&&n.startIndex>(h1?.endIndex||0)&&!cls(n).includes('contact-section')&&n.endIndex!=null);
   const faq=nodes.find(n=>n.name==='section'&&/faq/i.test(n.attribs.id||n.attribs.class||''));
   if((comparison||us)&&faq)at=faq.startIndex;
   else if(first){let block=first;while(block.parent!==main&&block.parent?.name&&block.parent.endIndex-first.endIndex<4500)block=block.parent;at=block.endIndex+1}
   else if(main.name)at=main.endIndex-main.name.length-2;
   else at=html.length;
 }
 if(old&&!at)return html.slice(0,old.startIndex)+panel+html.slice(old.endIndex+1);
 if(old){html=html.slice(0,old.startIndex)+html.slice(old.endIndex+1);if(at>old.endIndex)at-=old.endIndex+1-old.startIndex}
 return html.slice(0,at)+'\n'+panel+'\n'+html.slice(at);
}
module.exports={image,proof};
