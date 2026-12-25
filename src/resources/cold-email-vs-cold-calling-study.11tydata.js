'use strict';
const d=require('../_data/emailPhoneStudy.json');
const {url:origin,organizationId,websiteId}=require('../_data/site.json');
const assert=require('node:assert/strict');
const total=d.phoneBookings+d.emailBookings;
assert.equal(d.phoneHeld+d.phoneScheduledLater,d.phoneBookings);
assert.equal(d.phoneBookingsWithoutPriorReply,d.phoneBookings);
assert.equal(d.paidEmailedNoReplyBeforeCall,d.signedPaidFromProposals);
assert(d.phoneHeld>=d.proposalsFromHeld && d.proposalsFromHeld>=d.signedPaidFromProposals);
const fmt=n=>n.toLocaleString('en-US');
const percent=(n,of)=>+(100*n/of).toFixed(1)+'%';
const url=origin+d.route;
const data='/assets/downloads/callteam-email-phone-v1';
const pub={'@id':organizationId}, cid=url+'#data', aid=url+'#article', wid=url+'#webpage';
const film=require('../_data/videoLibrary').all.find(item=>item.key===d.videoKey);
assert(film && film.related===d.route && film.seconds===30);
const images=d.figures.map(item=>({
  '@type':'ImageObject','@id':url+'#chart-'+item.slug,
  name:item.name,caption:item.alt,contentUrl:origin+'/assets/images/'+item.file,
  url:origin+'/assets/images/'+item.file,width:item.width,height:item.height,encodingFormat:'image/png',
  creator:pub,representativeOfPage:item.slug==='share'
}));
const about='CallTeam tracked 12 bookings in one U.S. and Canadian B2B campaign. Eleven came by phone. CallTeam emailed both paying clients. Neither had replied before the call.';
const stats=[
  {name:'Meetings booked by phone',count:d.phoneBookings,copy:'All 11 bookings involved companies in our email campaign. None had replied before we called.'},
  {name:'Meetings held',count:d.phoneHeld,copy:'Six buyers met with us by December 18. Five appointments were still ahead.'},
  {name:'Proposals sent',count:d.proposalsFromHeld,copy:'We sent a proposal after 5 of 6 completed meetings. That’s 83.3% of those meetings.'},
  {name:'Clients who signed and paid',count:d.signedPaidFromProposals,copy:'Two of five buyers signed and paid by December 18. That’s 40% of those who got a proposal.'}
];
const citation='CallTeam Research (2026). '+d.title+' U.S. and Canadian B2B outreach, November 18 to December 18, 2026. Version 1.0.0. '+(d.archiveDoi?'https://doi.org/'+d.archiveDoi:url);
const graph=[
 ...images,film.video,
 {'@type':'WebPage','@id':wid,url,name:d.title,isPartOf:{'@id':websiteId},publisher:pub,mainEntity:{'@id':aid},inLanguage:'en-US',breadcrumb:{'@id':url+'#trail'}},
 {'@type':'Article','@id':aid,url,headline:d.title,description:about,image:images.map(image=>({"@id":image["@id"]})),video:{"@id":film.video["@id"]},author:pub,publisher:pub,mainEntityOfPage:{'@id':wid},datePublished:d.reviewed,dateModified:d.reviewed,inLanguage:'en-US',about:{'@id':cid}},
 {'@type':'Dataset','@id':cid,name:'Cold email and phone follow-up in a U.S. and Canadian B2B campaign',url:url+'#data',description:about+' '+d.source+' Outreach channels overlapped. Results describe this campaign only.',version:d.version,creator:pub,publisher:pub,inLanguage:'en-US',isAccessibleForFree:true,temporalCoverage:d.start+'/'+d.through,spatialCoverage:['United States','Canada'].map(name=>({'@type':'Country',name})),dateModified:d.reviewed,
 ...(d.archiveDoi?{identifier:'https://doi.org/'+d.archiveDoi}:{}),
 variableMeasured:['Companies targeted (approximate)','Email attempts (approximate)','Telephone attempts','Bookings by channel','Meetings held','Meetings scheduled after cutoff','Proposals sent','Signed and paid customers'],
 distribution:[['csv','text/csv'],['json','application/json']].map(([ext,mime])=>({'@type':'DataDownload',encodingFormat:mime,contentUrl:origin+data+'.'+ext}))},
 {'@type':'BreadcrumbList','@id':url+'#trail',itemListElement:[['CallTeam','/'],['Research','/research/'],[d.title,d.route]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))},
 {'@type':'FAQPage','@id':url+'#questions',mainEntity:d.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
];
module.exports={ep:{...d,film,stats,total,fmtCalls:fmt(d.phoneAttempts),fmtEmails:fmt(d.emailAttemptsApprox),share:percent(d.phoneBookings,total),other:percent(d.emailBookings,total),data,citation,graph:{'@context':'https://schema.org','@graph':graph}}};
