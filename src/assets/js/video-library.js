(() => {
  'use strict';
  const root = document.querySelector('main.vl');
  if (!root) {
    const openTranscript = () => {
      if (location.hash === '#transcript' || location.hash === '#opener-transcript') {
        const panel = document.querySelector('details.ctv-transcript, details#opener-transcript');
        if (panel) panel.open = true;
      }
    };
    openTranscript();
    window.addEventListener('hashchange', openTranscript);
    return;
  }
  const track = (action, key) => {
    if (typeof window.clarity === 'function') window.clarity('event', 'ct_video_' + action + '_' + key);
  };
  const start = (video, seconds) => {
    if (Number.isFinite(seconds) && seconds >= 0) video.currentTime = seconds;
    video.play().catch(error => {
      if (error.name !== 'AbortError') video.focus({preventScroll:true});
    });
  };
  const watch = root.querySelector('#lesson-video');
  if (watch) {
    const lines = [...root.querySelectorAll('[data-seek]')];
    const offset = Number(new URLSearchParams(location.search).get('t'));
    if (Number.isFinite(offset) && offset > 0) {
      const seek = () => { if (offset < watch.duration) watch.currentTime = offset; };
      if (watch.readyState >= 1) seek();
      else watch.addEventListener('loadedmetadata', seek, {once:true});
      watch.preload = 'metadata';
    }
    for (const link of [...lines,...root.querySelectorAll('[data-chapter]')]) link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.replaceState(null, '', link.href);
      start(watch, Number(link.dataset.seek ?? link.dataset.chapter));
      watch.scrollIntoView({block:'center'});
      track('seek', root.dataset.key);
    });
    watch.addEventListener('timeupdate', () => {
      const active = lines.filter(a => Number(a.dataset.seek) <= watch.currentTime).pop();
      for (const link of lines) link.parentElement.classList.toggle('vl-current', link === active);
    });
    watch.addEventListener('playing', () => track('play', root.dataset.key), {once:true});
    watch.addEventListener('ended', () => track('end', root.dataset.key));
    return;
  }

  const search = root.querySelector('.vl-search input');
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const cards = [...root.querySelectorAll('.vl-card')].map(card => ({
    card, words:normalize(card.textContent+' '+(card.dataset.words||'')+' '+card.dataset.summary)
  }));
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const practiceHash = '#cold-calling-practice';
  const practiceTopic = 'Cold Calling Practice';
  let topic = location.hash === practiceHash ? practiceTopic : '';
  function selectTopic(value) {
    topic = value;
    if (topic === practiceTopic || location.hash === practiceHash)
      history.replaceState(null, '', location.pathname + location.search + (topic === practiceTopic ? practiceHash : '#clips'));
    update();
  }
  window.addEventListener('hashchange', () => {
    if (location.hash === practiceHash || location.hash === '#clips' || !location.hash) {
      search.value = '';
      topic = location.hash === practiceHash ? practiceTopic : '';
      update();
    }
  });
  root.querySelectorAll('.vl-hero a[href="#cold-calling-practice"], .vl-hero a[href="#clips"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      search.value = '';
      topic = link.hash === practiceHash ? practiceTopic : '';
      update();
    });
  });
  function update() {
    let count = 0;
    const query = normalize(search.value);
    for (const {card, words} of cards) {
      card.hidden = (topic && card.dataset.topic !== topic) || !words.includes(query);
      if (!card.hidden) count++;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter===topic));
    root.querySelector('#vl-count').textContent = count + (count===1?' clip':' clips');
    root.querySelector('#vl-none').hidden = count!==0;
  }
  for (const b of buttons) b.addEventListener('click', () => { selectTopic(b.dataset.filter); });
  root.querySelector('#vl-none button').addEventListener('click', () => {
    search.value=''; selectTopic(''); search.focus();
  });
  search.addEventListener('input', update);
  search.parentElement.hidden=false;
  root.querySelector('.vl-filters').hidden=false;
  update();

  const dialog=root.querySelector('dialog');
  if (!dialog?.showModal) return;
  const player=dialog.querySelector('video');
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    player.pause();
    player.replaceChildren();
    player.removeAttribute('src');
    player.load();
  };
  for (const link of root.querySelectorAll('[data-quick]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const found=cards.find(({card})=>card.dataset.key===link.dataset.quick);
      if (!found) return;
      event.preventDefault();
      const {card}=found;
      const clip=card.dataset;
      const details=card.querySelector('h3 a');
      dialog.querySelector('h2').textContent=details.textContent;
      dialog.querySelector('p').textContent=clip.summary;
      dialog.querySelector('.vl-open').setAttribute('href',details.getAttribute('href'));
      dialog.querySelector('.vl-open').textContent='Open video and transcript';
      player.poster=clip.poster;
      player.src=clip.src;
      const captions=document.createElement('track');
      Object.assign(captions,{kind:'captions',label:'English',srclang:'en',src:clip.caption});
      player.append(captions);
      player.onplaying=()=>{track('preview',clip.key);player.onplaying=null;};
      dialog.showModal();
      start(player,Number(link.dataset.start||0));
    });
  }
})();
