(() => {
  const root=document.getElementById('lead-generation-service');
  if(!root)return;
  const $=s=>root.querySelector(s), inputs=[...root.querySelectorAll('.lg-fields input')];
  const fmt=n=>n.toLocaleString('en-US');
  function render(){
    const [goal,reach,book,show]=inputs.map(i=>i.valueAsNumber);
    const bad=inputs.some(i=>!i.validity.valid);
    const zero=goal>0&&[reach,book,show].includes(0);
    const total=$('#lg-total'), unit=$('#lg-unit'), note=$('#lg-note');
    if(bad||zero){
      total.textContent='—'; unit.textContent='Check your inputs';
      note.textContent=bad?'Enter a whole meeting goal from 0 to 100,000 and rates from 0 to 100%.':'A positive target needs a rate above zero at every stage.';
      return;
    }
    const needed=(n,pct)=>n?Math.ceil(n*10000/Math.round(pct*100)):0;
    const bookings=needed(goal,show), conversations=needed(bookings,book), contacts=needed(conversations,reach);
    if(!Number.isSafeInteger(contacts)){
      total.textContent='—';unit.textContent='Check the rates';note.textContent='This estimate exceeds the supported list size.';return;
    }
    total.textContent=fmt(contacts);unit.textContent=contacts===1?'eligible contact':'eligible contacts';
    note.textContent=goal?'Conversations needed: '+fmt(conversations)+' · Qualified bookings: '+fmt(bookings)+' · Meetings held: '+fmt(goal):'Set a meeting target to estimate your list size.';
  }
  inputs.forEach(i=>i.addEventListener('input',render));
  $('#lg-reset').addEventListener('click',()=>{inputs.forEach(i=>i.value=i.defaultValue);render();inputs[0].focus()});
  render();
  $('#lg-copy').addEventListener('click',async e=>{
    const msg=e.currentTarget.nextElementSibling, note=$('.cp-cite');
    try{await navigator.clipboard.writeText(note.textContent.trim());msg.textContent='Citation copied.'}
    catch{const sel=getSelection();sel.selectAllChildren(note);msg.textContent='Citation selected. Use Copy on your device.'}
  });
})();
