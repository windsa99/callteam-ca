(() => {
  const parent = document.querySelector('main.ep');
  if (!parent) return;
  const get = key => parent.querySelector(key);
  const metric = event => { if (!window.CALLTEAM_LOCAL_PREVIEW && typeof window.clarity === 'function') window.clarity('event','study_followup_'+event); };
  const channels = [...parent.querySelectorAll('button[data-channel]')];
  for (const el of channels) el.addEventListener('click', () => {
    for (const item of channels) item.setAttribute('aria-pressed',String(item===el));
    get('.ep-plot').dataset.selected = el.dataset.channel;
    get('#ep-channel').textContent = 'by '+el.dataset.channel;
    get('#ep-share').textContent = el.dataset.share;
    metric(el.dataset.channel);
  });
  const bars = [...parent.querySelectorAll('button[data-stage]')];
  function showStage(button) {
    for (const el of bars) {
      const active = el===button;
      el.setAttribute('aria-pressed',String(active));
      get('#'+el.getAttribute('aria-controls')).hidden=!active;
    }
  }
  for (const button of bars) button.addEventListener('click',()=>{showStage(button);metric('stage_'+button.dataset.stage);});
  get('.ep-reading').classList.add('is-active');
  showStage(bars[0]);
  get('#ep-cite').addEventListener('click',async()=>{
    const ref=get('#ep-reference'),msg=get('#ep-status');
    let copied=false;
    try {await navigator.clipboard.writeText(ref.textContent);copied=true;}
    catch {
      const range=document.createRange();range.selectNodeContents(ref);
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
      try {copied=document.execCommand('copy');} catch {}
      if (copied) sel.removeAllRanges();
    }
    msg.textContent=copied?'Citation copied.':'Citation selected. Use Copy to save it.';
    if(copied)metric('citation');
  });
  for (const a of parent.querySelectorAll('.ep-files a, .ep-gallery a[download]')) a.addEventListener('click',()=>metric('download_'+(a.closest('figure')?.id || a.querySelector('span').textContent.toLowerCase())));
  get('.ep-movie video').addEventListener('playing',()=>metric('video'),{once:true});
})();
