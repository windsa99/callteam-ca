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
  if(c.chapters)video.hasPart=c.chapters.map((entry,j)=>({
    '@type':'Clip',name:entry.name,startOffset:entry.at,endOffset:c.chapters[j+1]?.at??Math.floor(c.seconds),
    url:canonical+'?t='+entry.at+'#watch'
  }));
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':canonical+'#webpage',name:c.title,url:canonical,description:c.description,
      inLanguage:'en-CA',isPartOf:ref(site.websiteId),mainEntity:ref(video['@id'])},video,breadcrumb([...roots,[c.title,canonical]])]};
  const bars=(c.wave||[]).map((h,j)=>'M'+(j*5+2)+' '+(28-h/2)+'v'+h).join('');
  return {...c,asset,src,poster,watch,canonical,cues,full,schema,video,bars,uploadDate,
    shortTime:clock(Math.round(c.seconds)),vertical:c.width<c.height,theme:['ink','slate','peach'][i%3]};
});
const cards=[...all.filter(c=>c.chapters),...all.slice(1).filter(c=>!c.chapters),all[0]];
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage','@id':url+'#webpage',url,name:'CallTeam B2B cold calling and appointment setting videos',
   publisher:ref(site.organizationId),isPartOf:ref(site.websiteId),inLanguage:'en-CA',mainEntity:ref(url+'#clips')},
  {'@type':'ItemList','@id':url+'#clips',name:'CallTeam video library',numberOfItems:cards.length,
   itemListElement:cards.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.title,url:c.canonical}))},
  breadcrumb(roots)]};
module.exports={all,cards,schema,featured:all[0],categories:[...new Set(cards.map(x=>x.category))],
  newClips:all.filter(c=>!existing.has(c.slug)).map(c=>({...c,upNext:all.find(x=>x.slug===c.next)}))};
