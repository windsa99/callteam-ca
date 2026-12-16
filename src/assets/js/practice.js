(() => {
  const q = (sel, root=document) => root.querySelector(sel);
  const all = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  const calc = q('.pr-calc');
  if (calc) {
    q('.pr-film video').classList.add('ready');
    q('.pr-film video').addEventListener('playing',e=>e.target.classList.add('started'),{once:true});
    q('.pr-film video').addEventListener('error',e=>e.target.classList.remove('ready'));
    const fields = all('input',calc), result=q('#pr-result'), copy=q('[data-copy-target]',calc);
    function update(){
      const [rooms,nights,visits] = fields.map(f=>f.valueAsNumber);
      const bad=fields.find(f=>!Number.isSafeInteger(f.valueAsNumber)||!f.validity.valid);
      copy.disabled=!!bad;
      const unit=(n,name)=>n.toLocaleString('en-CA')+' '+name+(n===1?'':'s');
      result.textContent=bad ? 'Enter a whole number from 1 to '+bad.max+' for '+bad.parentNode.textContent.trim().toLowerCase()+'.' :
        [unit(rooms,'room'),unit(nights,'night'),unit(visits,'visit')].join(' × ')+' = '+unit(rooms*nights*visits,'potential room night');
    }
    function preset(rooms=3,nights=2){
      fields.forEach((f,i)=>f.value=[rooms,nights,1][i]);
      update();
      fields[0].focus({preventScroll:true});
      calc.scrollIntoView({block:'center'});
    }
    calc.addEventListener('input',update);
    q('.pr-reset',calc).onclick=()=>preset();
    all('[data-rooms]').forEach(b=>b.onclick=()=>preset(b.dataset.rooms,b.dataset.nights));
    update();
    return;
  }
  const decks=all('[data-deck]'),cards=all('.pr-card'),filters=all('[data-filter]');
  const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  function filter(group){
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===group)));
    cards.forEach(c=>c.hidden=!!group && c.dataset.group!==group);
    const count=cards.filter(c=>!c.hidden).length;
    q('.pr-filters [role=status]').textContent=count+(count===1?' clip':' clips');
  }
  filters.forEach(b=>b.onclick=()=>filter(b.dataset.filter));
  function reveal(){
    const target=document.getElementById(location.hash.slice(1));
    const card=target?.closest('.pr-card');
    if(!card)return;
    if(card.hidden)filter('');
    if(target.closest('details'))q('details',card).open=true;
    target.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',reveal);
  reveal();
  decks.forEach(deck=>{
    const video=q('video',deck), play=q('.pr-play',deck), seek=q('input',deck), watch=q('.pr-watch',deck);
    const title=q('h2',deck).textContent, label=q('.pr-clock',deck);
    const toggle=()=>{
      if(!video.paused){video.pause(); return}
      video.play().catch(e=>{
        if(e.name==='AbortError')return;
        q('.pr-screen',deck).hidden=false;
        watch.setAttribute('aria-expanded','true');watch.textContent='Hide video';
        q('small',deck).textContent='Playback unavailable. Open the transcript or use the captioned video link.';
      });
    };
    play.onclick=toggle;
    video.onplay=()=>{decks.forEach(d=>{if(d!==deck) q('video',d).pause()});play.textContent='Ⅱ';play.setAttribute('aria-label','Pause '+title)};
    video.onpause=()=>{play.textContent='▶';play.setAttribute('aria-label','Play '+title)};
    video.ontimeupdate=()=>{
      seek.value=video.currentTime;
      label.textContent=clock(video.currentTime);
      seek.parentNode.style.setProperty('--at',100*video.currentTime/Number(seek.max)+'%');
    };
    seek.oninput=()=>{
      const time=+seek.value;
      if(video.readyState)video.currentTime=time;
      else {video.addEventListener('loadedmetadata',()=>video.currentTime=time,{once:true});video.load()}
    };
    watch.onclick=()=>{
      const screen=q('.pr-screen',deck);
      screen.hidden=!screen.hidden;
      watch.setAttribute('aria-expanded',String(!screen.hidden));
      watch.textContent=screen.hidden?'Show video':'Hide video';
    };
    const card=document.getElementById(deck.dataset.deck);
    q('[data-read]',deck).onclick=()=>{
      if(card.hidden)filter('');
      q('details',card).open=true;
    };
    q('.pr-listen',card).onclick=()=>{
      decks.forEach(d=>{if(d!==deck)q('video',d).pause();d.hidden=d!==deck});
      if(video.paused)toggle();
      play.focus({preventScroll:true});
      q('#player').scrollIntoView({block:'center'});
    };
  });
  const points=all('.pr-score input');
  all('.pr-check span').forEach(s=>s.onclick=()=>s.previousElementSibling.click());
  const assess=()=>{
    const next=points.findIndex(c=>!c.checked);
    const advice=['Introduce yourself and give a reason to call.','Ask one question, then wait.','Build the next question on the reply.','Confirm who makes the decision.','Agree on a specific next step or close politely.'];
    q('#pr-score-text').textContent=points.filter(c=>c.checked).length+' / 5 · '+(next<0?'All five observed. Try a tougher objection.':'Next attempt — '+advice[next]);
    q('.pr-score [role=status]:not(#pr-score-text)').textContent='';
  };
  points.forEach(c=>c.onchange=assess);
  q('.pr-score .pr-reset').onclick=()=>{points.forEach(c=>c.checked=false);assess()};
})();
