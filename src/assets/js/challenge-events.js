'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const one = sel => document.querySelector(sel);
  const local = window.CALLTEAM_LOCAL_PREVIEW === true;
  const entry = one('a.jump[data-via]');
  const valid = ['home-note','pricing-rates','calling-hero','leads-proof','appt-proof'];
  const via = entry?.dataset.via || (local ? window.previewSource : new URL(location.href).searchParams.get('via'));
  const from = valid.includes(via) ? via : 'direct';
  const once = new Set();
  let button = entry ? 'entry' : 'inline';
  const code = () => entry ? from : 'cc-'+from+'-'+button;
  function log(event, unique=false) {
    if(unique && once.has(event)) return;
    once.add(event);
    if(local) {
      if(parent!==window) parent.postMessage({type:'sandbox-event',event,source:from,button,code:code()},'*');
      return;
    }
    if(window.ctTrafficInstalled && typeof window.clarity==='function'){
      window.clarity('set','challenge_source',from);
      window.clarity('set','challenge_button',button);
      window.clarity('event','cold_call_challenge_'+event);
    }
  }
  function watch(element,event) {
    if(!element || !window.IntersectionObserver) return;
    const io=new IntersectionObserver(rows=>{
      if(rows.some(r=>r.intersectionRatio>=0.5)){log(event,true);io.disconnect()}
    },{threshold:0.5});
    io.observe(element);
  }
  if(entry){
    watch(entry,'viewed');
    entry.addEventListener('click',e=>{
      log('clicked');
      if(local&&parent!==window){e.preventDefault();parent.postMessage({type:'open-challenge',source:from},'*')}
    });
    entry.addEventListener('auxclick',e=>{if(e.button===1)log('clicked')});
    return;
  }
  if(!one('#demo #times'))return;
  log('page_viewed',true);
  const pairs=[
    ['We already have a repair shop.','Makes sense. When a truck is off the road and your usual shop is booked, who do you call for backup?'],
    ['Just send me some information.','Happy to. Would it be more useful to see how quickly we can get a truck back on the road, or how we price the repairs?'],
    ['There’s no room in our budget.','Understood. Is that a freeze on new suppliers, or is there a cost per repair we’d need to meet?']
  ];
  const brief=one('#brief'), objection=one('#object'), card=one('#demo .calendar'), slot=one('#schedule');
  let selected=0;
  document.querySelectorAll('#sample [data-i]').forEach(input=>{
    input.addEventListener('change',()=>{
      selected=Number(input.dataset.i);
      one('#buyer').textContent='“'+pairs[selected][0]+'”';
      one('#reply').textContent='“'+pairs[selected][1]+'”';
      log('sample_tried',true);
    });
  });
  const direct=one('#direct-calendar');
  direct.dataset.bookingPlacement='cc-'+from+'-tab';
  document.querySelectorAll('a[href="#book"]').forEach(a=>a.addEventListener('click',()=>{
    if(brief.hidden)return;
    button=a.dataset.cta||'header';
    if(button==='example' && !objection.value)objection.value=pairs[selected][0];
    log('book_clicked');
  }));
  direct.addEventListener('click',()=>log('calendar_external'));
  watch(brief,'brief_viewed');
  const citation='CallTeam Research. Same caller, very different results. December 19, 2026. Figure 4. https://www.callteam.ca/research/ · https://doi.org/10.5281/zenodo.25435853';
  one('#copy-cite').onclick=async()=>{
    try{await navigator.clipboard.writeText(citation);one('#cited').textContent='Citation copied.'}
    catch{one('#cited').textContent=citation}
  };
  const completed=new Set();
  function onSchedule(event,id){
    if(event==='calendly.event_type_viewed')log('calendar_viewed',true);
    if(event==='calendly.date_and_time_selected')log('time_selected');
    if(event==='calendly.event_scheduled'&&id&&!completed.has(id)){
      completed.add(id);log(local?'simulated_booking':'scheduled');
    }
  }
  window.addEventListener('message',e=>{
    const f=slot.querySelector('iframe');
    if(!f||e.origin!=='https://calendly.com'||f.contentWindow!==e.source)return;
    onSchedule(e.data?.event,e.data?.payload?.invitee?.uri);
  });
  const times=one('#times');
  times.onclick=()=>{
    if(times.disabled)return;
    times.disabled=true;
    log('calendar_requested');
    if(local){window.previewTimes?.(onSchedule);return}
    const fail=()=>{times.disabled=false;slot.textContent='Please use the calendar link below or try again.'};
    const init=()=>{
      try{
        const base='https://calendly.com/hello-callteam/new-meeting';
        const url=new URL(window.CallTeamBookingAttribution?.urlFor(base,code())||base);
        url.searchParams.set('primary_color','ff5a1f');
        const info=['Cold Call Challenge'];
        const role=one('#role').value.trim();
        if(role)info.push('Ideal buyer: '+role);
        if(objection.value.trim())info.push('Objection: '+objection.value.trim());
        slot.textContent='';
        card.classList.add('active');brief.hidden=true;
        // The third event question asks about the offer and buyer. Keep answers out of tracking tags.
        if(info.length>1)url.searchParams.set('a3',info.join(' — '));
        window.Calendly.initInlineWidget({url:url.href.replace(/\+/g,'%20'),parentElement:slot});
        card.scrollIntoView({block:'start'});
      } catch {card.classList.remove('active');brief.hidden=false;fail()}
    };
    if(window.Calendly?.initInlineWidget){init();return}
    slot.textContent='Loading available times…';
    const js=document.createElement('script');
    js.src='https://assets.calendly.com/assets/external/widget.js';
    js.onload=init;js.onerror=fail;document.head.append(js);
  };
});
