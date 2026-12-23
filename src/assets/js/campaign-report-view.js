(function(){
  for (const board of document.querySelectorAll('main.market [data-campaign]')) {
    const controls=board.querySelector('[data-filters]');
    const buttons=Array.from(controls.querySelectorAll('button'));
    const records=Array.from(board.querySelectorAll('tbody tr'));
    const hint=board.querySelector('[data-view]');
    const choose=target=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
      records.forEach(row=>row.hidden=target.dataset.show!=='all' && row.dataset.status!==target.dataset.show);
      hint.textContent=target.dataset.note;
    };
    buttons.forEach(btn=>btn.addEventListener('click',()=>choose(btn)));
    controls.hidden=false;
  }
})();
