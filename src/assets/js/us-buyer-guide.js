(()=>{
  const root=document.getElementById('us-buyer');
  if(!root)return;
  const bar=root.querySelector('.ub-tabs');
  const items=[...root.querySelectorAll('[data-topic-row]')];
  const controls=[...bar.querySelectorAll('button')];
  function show(topic){
    let visible=0;
    for(const row of items){
      row.hidden=topic!=='All' && row.dataset.topicRow!==topic;
      if(!row.hidden)visible++;
    }
    controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)));
    root.querySelector('#ub-count').textContent=topic==='All'?'All '+visible+' questions':topic+' · '+visible+' of '+items.length+' questions';
  }
  bar.hidden=false;
  controls.forEach(b=>b.addEventListener('click',()=>show(b.dataset.topic)));
  show(controls[0].dataset.topic);
  function deepLink(){
    const row=items.find(q=>q.id===location.hash.slice(1));
    if(row){show(row.dataset.topicRow);row.scrollIntoView({block:'start'});}
  }
  deepLink();
  window.addEventListener('hashchange',deepLink);
  root.querySelectorAll('[data-copy-ref],[data-brief]').forEach(b=>{
    b.hidden=false;
    b.addEventListener('click',async()=>{
      const t=b.dataset.copyRef||root.querySelector('#brief-text').textContent;
      const status=b.closest('.ub-sources')?.nextElementSibling||b.nextElementSibling;
      try{await navigator.clipboard.writeText(t);status.textContent=b.dataset.copyRef?'Citation copied.':'Request copied.';}
      catch{
        status.textContent=t;
        const sel=getSelection();const r=document.createRange();r.selectNodeContents(status);
        sel.removeAllRanges();sel.addRange(r);
      }
    });
  });
  const menu=document.querySelector('#menu-toggle'),burger=document.querySelector('.burger-icon');
  if(menu && burger){
    burger.setAttribute('role','button');burger.tabIndex=0;
    const sync=()=>{burger.setAttribute('aria-expanded',String(menu.checked));burger.setAttribute('aria-label',menu.checked?'Close menu':'Open menu');};
    sync();menu.addEventListener('change',sync);
    burger.addEventListener('keydown',ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();menu.click();}});
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape' && menu.checked){menu.click();burger.focus();}});
  }
})();
