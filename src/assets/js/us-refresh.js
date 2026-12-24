(() => {
  const root=document.querySelector('.ua-page');
  if (!root) return;
  const filters=root.querySelector('[data-us-filters]');
  if(filters){
    filters.hidden=false;
    filters.addEventListener('click',ev=>{
      const hit=ev.target.closest('button[data-show]');
      if(!hit)return;
      filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(hit===b)));
      root.querySelectorAll('[data-group]').forEach(row=>row.hidden=hit.dataset.show!=='all' && hit.dataset.show!==row.dataset.group);
    });
  }
  root.querySelectorAll('.ua-copy-ref').forEach(b=>b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(b.dataset.reference); b.nextElementSibling.textContent='Citation copied.'}
    catch{b.nextElementSibling.textContent=b.dataset.reference}
  }));
  function showSection(){
    const id=location.hash.slice(1);
    const el=id && document.getElementById(id);
    if(!el || !root.contains(el))return;
    const panel=el.closest('details');
    if(panel){panel.open=true; panel.scrollIntoView({block:'start'})}
  }
  window.addEventListener('hashchange',showSection);
  showSection();
})();
