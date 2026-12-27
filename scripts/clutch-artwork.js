// Mirror the approved static artwork unchanged. Never serve HTML or active SVG as a badge.
const fs=require('node:fs'),path=require('node:path');
const {cards}=require('../src/_data/clutch');
const valid=s=>s.length<600000 && /<svg[\s>]/i.test(s) && /<\/svg>\s*$/i.test(s) &&
 !/<(?:script|foreignObject|iframe|object|embed)\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?!#)|<!ENTITY/i.test(s);
async function artwork(){
 await Promise.all(cards.map(async c=>{
  const file=path.join('_site',c.image),cache=path.join('node_modules/.cache/ct-badges',c.file);
  try{
   let svg=fs.existsSync(cache)?fs.readFileSync(cache,'utf8'):'';
   if(!valid(svg)){
    const r=await fetch(c.original,{signal:AbortSignal.timeout(9500),redirect:'error'});
    if(!r.ok)throw Error(r.status);
    svg=await r.text();
    if(!valid(svg))throw Error('unexpected artwork');
    fs.mkdirSync(path.dirname(cache),{recursive:true});fs.writeFileSync(cache,svg);
   }
   fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,svg);
  }catch(e){console.warn('Using official Clutch CDN for '+c.id+': '+e.message)}
 }));
}
module.exports=artwork;
