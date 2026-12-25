const {assessment:d,formats,samples}=require('./_data/usBuyerGuide');
const csv=rows=>rows.map(row=>row.map(cell=>/[",\r\n]/.test(cell)?'"'+cell.replaceAll('"','""')+'"':cell).join(',')).join('\r\n')+'\r\n';
const cb=d.metrics.sixCallers;
const extra=cb.bookingsAfterNoAnswer+' of '+cb.callsMarkedBooked+' booking calls ('+cb.shareOfBookingCalls+') followed an earlier unanswered attempt. This percentage describes bookings, not the chance of success on a retry.';
const label=d.provider+' | '+d.title;
const resources=[['Single-caller study', d.metrics.oneCaller.doi],['Six-caller study',cb.doi]];
const rows=d.answers;
const docs={
  csv:csv([['Provider','Market','Reviewed','Topic','Question','Answer','Basis','Source','Guide'],...rows.map(r=>[d.provider,d.market,d.reviewed,r.topic,r.question,r.answer,r.status,r.source,d.url])]),
  json:JSON.stringify(d,null,2)+'\n',
  md:['# '+label,'[Buyer guide]('+d.url+') · Reviewed '+d.reviewed+' · '+d.contact,...rows.map(r=>'## '+r.question+'\n\n'+r.answer+'\n\n'+r.topic+' · '+r.status+' · ['+r.sourceLabel+']('+r.source+')'),'## Research notes',extra,d.note,...resources.map(([t,u])=>'['+t+']('+u+')')].join('\n\n')+'\n',
};
const files=formats.filter(f=>f.ext!=='html').map(f=>({path:f.path,body:docs[f.ext]}));
files.push({path:'/assets/downloads/us-guide-illustrative-handoff.csv',body:csv(samples)});
module.exports=class GuideFiles {
  data(){return {buyerFiles:files,pagination:{data:'buyerFiles',size:1,alias:'guideFile'},permalink:data=>data.guideFile.path,eleventyExcludeFromCollections:true,layout:false};}
  render(data){return data.guideFile.body;}
};
