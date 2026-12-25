const fs = require('fs');
const path = require('path');
const site = require('./site.json');
const catalog = require('../../config/video-library.json');
const previous = [...Object.values(require('./extensionVideos.json')), ...Object.values(require('./callingLessons.json'))];
const existing = new Set(['callteam-process-demo', 'cold-call-opener-example']);
const clock = value => Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2, '0');
const url = site.url + '/videos/';
const ref = suffix => ({'@id':suffix});
const breadcrumb = items => ({
  '@type':'BreadcrumbList',
  itemListElement:items.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))
});
const roots = [['Home',site.url+'/'],['Video library',url]];
// Use the same track for the player, searchable captions and the HTML transcript.
function transcript(asset) {
  const text=fs.readFileSync(path.resolve(__dirname,'../assets/video',asset+'-en.vtt'),'utf8');
  const cues=[];
  for(const chunk of text.trim().split(/\r?\n\s*\n/)){
    if(!chunk.includes('-->'))continue;
    const m=chunk.match(/(\d\d):(\d\d):(\d\d\.\d+) --> [^\n]*\n([\s\S]*)/);
    if(!m)throw Error(asset+' has an invalid cue');
    const start=Math.round((+m[1]*3600 + +m[2]*60 + +m[3])*1000)/1000;
    const speaker=m[4].match(/^<v ([^>]+)>/)?.[1]||'';
    const words=m[4].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
    const last=cues[cues.length-1];
    if(!speaker && last && (!/[.!?][”’"]?$/.test(last.words) || start-last.start<2.5))last.words+=' '+words;
    else cues.push({speaker,words,start,time:clock(start)});
  }
  if(!cues.length)throw Error('Missing transcript for '+asset);
  return cues;
}
const all=catalog.map((c,i)=>{
  const asset='callteam-'+c.key;
  const prior=previous.find(x=>x.asset===asset);
  const uploadDate=c.published||prior?.uploadDate;
  if(!uploadDate)throw Error('No publication date for '+c.key);
  const src=prior?.videoUrl || '/assets/video/'+asset+'.mp4';
  const poster='/assets/video/'+asset+'-poster.jpg';
  const watch='/videos/'+c.slug+'/';
  const canonical=site.url+watch;
  const cues=transcript(asset);
  const full=cues.map(x=>(x.speaker?x.speaker+' — ':'')+x.words).join(' ');
  const duration=prior?.durationISO || 'PT'+(c.seconds>=60?Math.floor(c.seconds/60)+'M':'')+(+(c.seconds%60).toFixed(3))+'S';
  const video={'@type':'VideoObject','@id':canonical+'#video',url:canonical,name:c.title,description:c.description,
    thumbnailUrl:[site.url+poster],contentUrl:new URL(src,site.url).href,uploadDate,duration,inLanguage:'en',transcript:full,
    mainEntityOfPage:ref(canonical+'#webpage'),publisher:ref(site.organizationId),creator:ref(site.organizationId)};
  if (c.key==='cold-email-phone-follow-up') {
    video.inLanguage = 'en-US';
    video.encodingFormat = 'video/mp4';
    video.isAccessibleForFree = true;
    video.caption = {'@type':'MediaObject',encodingFormat:'text/vtt',inLanguage:'en',contentUrl:site.url+'/assets/video/'+asset+'-en.vtt'};
    video.isBasedOn = site.url+c.related;
    video.thumbnail = {'@type':'ImageObject',url:site.url+poster,contentUrl:site.url+poster,width:c.width,height:c.height,encodingFormat:'image/jpeg',name:'CallTeam video thumbnail',caption:'CallTeam booked 11 meetings by phone and one by email in one U.S. and Canadian campaign.'};
  }
  if(c.chapters)video.hasPart=c.chapters.map((entry,j)=>({
    '@type':'Clip',name:entry.name,startOffset:entry.at,endOffset:c.chapters[j+1]?.at??Math.floor(c.seconds),
    url:canonical+'?t='+entry.at+'#watch'
  }));
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':canonical+'#webpage',name:c.title,url:canonical,description:c.description,
      inLanguage:c.language || 'en-CA',isPartOf:ref(site.websiteId),mainEntity:ref(video['@id'])},video,breadcrumb([...roots,[c.title,canonical]])]};
  const bars=(c.wave||[]).map((h,j)=>'M'+(j*5+2)+' '+(28-h/2)+'v'+h).join('');
  return {...c,asset,src,poster,watch,canonical,cues,full,schema,video,bars,uploadDate,
    shortTime:clock(Math.round(c.seconds)),vertical:c.width<c.height,theme:['ink','slate','peach'][i%3]};
});
const lessons = require('./practiceWatch.json');
const practiceCopy = {
  'CT-R110':['Getting on a general contractor’s bid list','An electrical subcontractor finds out which project photos to send and when the estimator reviews new crews.'],
  'CT-R101':['B2B appointment setting with a parts manager','A late pump seal held up a repair. Hear how a supplier turns that delay into a ten-minute meeting.'],
  'CT-R107':['Hotel sales when a crew needs extra rooms','Six rooms, four nights and two trailers. What should the hotel rep check before quoting a rate?'],
  'CT-R029':['Selling an AI receptionist to a service manager','The buyer wants a human on the line. Practise a demo that tests what happens if nobody picks up.'],
  'CT-R104':['Calling a commercial property owner who won’t sell','See how a broker helps two partners compare warehouses without pressing for a meeting.'],
  'CT-R116':['Freight broker calls before a shipper’s bid deadline','Rates are due in March, but the invitation list closes earlier. Find out which two dates to ask for.'],
  'CT-R102':['IT staffing calls to hiring managers','A team needs a contractor for a weekend changeover. Can a new agency submit a candidate?'],
  'CT-R003':['Cybersecurity sales after an annual review','New insurance questions give the IT director and finance lead a reason to meet before renewal.'],
  'CT-R023':['3PL fulfilment for a warehouse with overflow','Can a second site pack 400 gift bundles before the truck leaves? Check the loading window before committing.'],
  'CT-R106':['How to call after an unanswered sales email','A courier asks about a missed pickup and uncovers a delivery the warehouse team has been making itself.']
};
const practice=Object.entries(require('./salesRolePlays.json')).map(([id,lesson])=>{
  const [card,summary]=practiceCopy[id] || [lesson.title,lesson.caption];
  const data=lesson.schema;
  const page=new URL(data['@id']);
  const seconds=Number(data.duration.slice(2,-1));
  if(page.origin!==site.url || page.hash!=='#sales-role-play' || !(seconds>0))throw Error('Invalid practice video '+id);
  const [slug,title,description,moment,heading,why,action,service,serviceName,next]=lessons[id];
  const watch='/videos/'+slug+'/';
  const canonical=site.url+watch;
  const video={...data,'@id':canonical+'#video',name:title,description,url:canonical,thumbnailUrl:[data.thumbnailUrl],
    creator:ref(site.organizationId),mainEntityOfPage:ref(canonical+'#webpage')};
  delete video['@context'];
  delete video.isPartOf;
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':canonical+'#webpage',name:title,url:canonical,description,
      inLanguage:'en-CA',isPartOf:ref(site.websiteId),mainEntity:ref(video['@id']),relatedLink:page.origin+page.pathname},
    video,breadcrumb([...roots,[title,canonical]])]};
  const cues=lesson.cues.map(c=>({...c,time:clock(c.start)}));
  return {key:'practice-'+id.toLowerCase(),practice:true,category:'Cold Calling Practice',
    card,summary,answer:summary,title,description,heading,why,action,service,serviceName,id,next,schema,
    src:lesson.src+'.mp4',poster:lesson.src+'.jpg',caption:lesson.src+'.vtt',cues,moment:cues[moment],
    watch,canonical,script:page.pathname,
    seconds,shortTime:clock(Math.round(seconds)),uploadDate:data.uploadDate,video,full:data.transcript};
});
const cards=[...all.filter(c=>c.chapters),...practice,...all.slice(1).filter(c=>!c.chapters),all[0]];
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage','@id':url+'#webpage',url,name:'CallTeam B2B cold calling and appointment setting videos',
   publisher:ref(site.organizationId),isPartOf:ref(site.websiteId),inLanguage:'en-CA',mainEntity:ref(url+'#clips')},
  {'@type':'ItemList','@id':url+'#clips',name:'CallTeam video library',numberOfItems:cards.length,
   itemListElement:cards.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.title,url:c.canonical}))},
  breadcrumb(roots)]};
module.exports={practicePages:practice.map(c=>({...c,upNext:practice.find(x=>x.id===c.next)})),all:[...all,...practice],cards,schema,featured:all[0],categories:[...new Set(['Cold Calling Practice',...cards.map(x=>x.category)])],
  newClips:all.filter(c=>!existing.has(c.slug)).map(c=>({...c,upNext:all.find(x=>x.slug===c.next)}))};
