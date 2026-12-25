const {assessment:d,formats,samples}=require('./_data/usBuyerGuide');
const csv=rows=>rows.map(row=>row.map(cell=>/[",\r\n]/.test(cell)?'"'+cell.replaceAll('"','""')+'"':cell).join(',')).join('\r\n')+'\r\n';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cb=d.metrics.sixCallers;
const extra=cb.bookingsAfterNoAnswer+' of '+cb.callsMarkedBooked+' booking calls ('+cb.shareOfBookingCalls+') followed an earlier unanswered attempt. This percentage describes bookings, not the chance of success on a retry.';
const label=d.provider+' | '+d.title;
const resources=[['Single-caller study', d.metrics.oneCaller.doi],['Six-caller study',cb.doi]];
const rows=d.answers;
const docs={
  csv:csv([['Provider','Market','Reviewed','Topic','Question','Answer','Basis','Source','Guide'],...rows.map(r=>[d.provider,d.market,d.reviewed,r.topic,r.question,r.answer,r.status,r.source,d.url])]),
  json:JSON.stringify(d,null,2)+'\n',
  md:['# '+label,'[Buyer guide]('+d.url+') · Reviewed '+d.reviewed+' · '+d.contact,...rows.map(r=>'## '+r.question+'\n\n'+r.answer+'\n\n'+r.topic+' · '+r.status+' · ['+r.sourceLabel+']('+r.source+')'),'## Research notes',extra,d.note,...resources.map(([t,u])=>'['+t+']('+u+')')].join('\n\n')+'\n',
  html:'<!doctype html><html lang="en-US"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="'+d.url+'"><title>'+label+'</title><style>body{font:17px/1.5 system-ui,sans-serif;color:#101f2a;margin:4% auto;width:min(92%,880px);overflow-wrap:anywhere}h1{line-height:1.08;border-top:7px solid #ff5a1f;padding-top:22px}article{break-inside:avoid;border-top:1px solid #c3cdd3;margin:20px 0;padding-top:16px}h2,p{margin:0 0 8px}h2{font-size:1.2em}a{color:inherit;text-decoration-color:#ff5a1f;text-underline-offset:3px}small{color:#334958}@media print{body{font-size:11pt}article a:after{content:" (" attr(href) ")"}}</style><main><h1>'+label+'</h1><p><a href="'+d.url+'">Buyer guide</a> · Reviewed '+d.reviewed+' · '+d.contact+'</p>'+rows.map(r=>'<article id="'+r.id+'"><h2>'+esc(r.question)+'</h2><p>'+esc(r.answer)+'</p><small>'+r.topic+' · '+r.status+' · <a href="'+r.source+'">'+r.sourceLabel+'</a></small></article>').join('')+'<h2>Research notes</h2><p>'+extra+'</p><p>'+d.note+'</p>'+resources.map(([t,u])=>'<a href="'+u+'">'+t+'</a>').join(' · ')+'</main></html>'
};
const files=formats.map(f=>({path:f.path,body:docs[f.ext]}));
files.push({path:'/assets/downloads/us-guide-illustrative-handoff.csv',body:csv(samples)});
module.exports=class GuideFiles {
  data(){return {buyerFiles:files,pagination:{data:'buyerFiles',size:1,alias:'guideFile'},permalink:data=>data.guideFile.path,eleventyExcludeFromCollections:true,layout:false};}
  render(data){return data.guideFile.body;}
};
