// Opt-in: start after the site's analytics preference is resolved. No field contents.
(() => {
 const endpoint='/api/ct-event'
 if(!window.crypto?.randomUUID||!['callteam.ca','www.callteam.ca'].includes(location.hostname)||window.CALLTEAM_LOCAL_PREVIEW||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||navigator.webdriver||window.ctTrafficInstalled)return
 window.ctTrafficInstalled=true
 const random=()=>crypto.randomUUID().replaceAll('-','')
 const path=location.pathname
 if(!/^\/(?:[a-zA-Z0-9_.-]{1,160}\/){0,6}$/.test(path))return
 const storage=(target,key,value)=>{try{if(value)window[target].setItem(key,JSON.stringify(value));else return JSON.parse(window[target].getItem(key))}catch{return null}}
 let visitor=storage('localStorage','ct-browser-v1'),visit=storage('sessionStorage','ct-session-v1')
 if(!visitor||visitor.until<Date.now()){visitor={id:random(),until:Date.now()+56*86400000};storage('localStorage','ct-browser-v1',visitor)}
 function source(){
  let ref='';try{ref=new URL(document.referrer).hostname}catch{}
  let s=(window.CallTeamBookingAttribution?.snapshot?.()?.source||new URL(location.href).searchParams.get('utm_source')||ref||'').toLowerCase().replace(/^www\./,'')
  for(const [pattern,label] of [[/^(google|google\.[a-z.]+)$/,'Google'],[/^(chatgpt|chatgpt.com|chat.openai.com)$/,'ChatGPT'],[/^(linkedin|linkedin.com|lnkd.in)$/,'LinkedIn'],[/^(bing|bing.com)$/,'Bing'],[/^(youtube|youtube.com)$/,'YouTube'],[/^(claude|claude.ai)$/,'Claude'],[/^(perplexity|perplexity.ai)$/,'Perplexity'],[/^(gemini|gemini.google.com)$/,'Gemini'],[/^(newsletter|email)$/,'Email']])if(pattern.test(s))return label
  return (!s||s.includes('direct')||s.includes('unknown')||s==='callteam.ca')?'Direct / unknown':'Referral'
 }
 const device=/ipad|tablet/i.test(navigator.userAgent)?'Tablet':/mobile|android/i.test(navigator.userAgent)?'Mobile':'Desktop'
 const visitID=()=>{
  if(!visit||Date.now()-visit.last>=1800000||!visit.sid){visit={sid:random(),source:source(),last:Date.now()};storage('sessionStorage','ct-session-v1',visit)}
  return visit.sid
 }
 window.ctVisitId=visitID
 const send=(kind,target='')=>{
  try{
   visitID()
   visit.last=Date.now();storage('sessionStorage','ct-session-v1',visit)
   const body=JSON.stringify({id:random(),visitor:visitor.id,sid:visit.sid,source:visit.source,device,kind,path,target})
   fetch(endpoint,{method:'POST',body,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain'}}).catch(()=>{})
  }catch{}
 }
 send('view')
 window.dispatchEvent(new Event('ct-visit-ready'))
 addEventListener('pageshow',e=>{if(e.persisted)send('view')})
 function click(e){
  if(e.button>1)return
  const link=e.target.closest('a[href]');if(!link)return
  let u;try{u=new URL(link.href)}catch{return}
  if(!/^https?:$/.test(u.protocol))return
  if(['callteam.ca','www.callteam.ca'].includes(u.hostname))send(u.pathname==='/b2b-appointment-setting-quote/'?'quote':'link',u.pathname)
  else if(u.hostname==='calendly.com')send('book','calendly.com')
  else send('out',u.hostname)
 }
 document.addEventListener('click',click,true)
 document.addEventListener('auxclick',e=>{if(e.button===1)click(e)},true)
 const forms=new WeakSet(),name=()=>path==='/b2b-appointment-setting-quote/'?'Quote form':'Contact form'
 const tracked=f=>f&&/^https:\/\/formspree\.io\/f\//.test(f.action)
 document.addEventListener('input',e=>{let f=e.target.form;if(tracked(f)&&!forms.has(f)){forms.add(f);send('start',name())}},true)
 document.addEventListener('submit',e=>{if(tracked(e.target))send('submit',name())},true)
 // Fire only from a successful Formspree response or a successful clipboard write.
 document.addEventListener('ct:form-accepted',e=>{if(tracked(e.target))send('accepted',name())},true)
 document.addEventListener('ct:script-copied',()=>send('copy','Copy script'))
 const playing=new WeakSet(),half=new WeakSet(),ended=new WeakSet()
 for(const type of ['playing','timeupdate','ended'])document.addEventListener(type,e=>{
  const v=e.target;if(v.tagName!=='VIDEO')return
  const target='Video '+(Array.from(document.querySelectorAll('video')).indexOf(v)+1)
  if(type==='playing'&&!playing.has(v)){playing.add(v);send('play',target)}
  if(type==='timeupdate'&&!half.has(v)&&v.duration>0&&playing.has(v)){
   let total=0;for(let i=0;i<v.played.length;i++)total+=v.played.end(i)-v.played.start(i)
   if(total>=v.duration/2){half.add(v);send('half',target)}
  }
  if(type==='ended'&&playing.has(v)&&!ended.has(v)){ended.add(v);send('finish',target)}
 },true)
})()

