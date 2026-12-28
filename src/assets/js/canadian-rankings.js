(()=> {
 for(const key of ['scope']){
 const controls=document.getElementById(key),items=Array.from(controls.parentNode.querySelectorAll('tbody tr'));
 const buttons=[...controls.querySelectorAll('button')];
 function pick(button){
   const mode=button.dataset.filter;
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
   for(const row of items){
     const group=row.dataset.set||row.dataset.kind;
     row.hidden=!(group===mode||mode==='all'||(mode==='eight'&&group==='four'));
   }
   document.getElementById(key+'-msg').textContent=items.filter(x=>!x.hidden).length+(key==='scope'?' companies shown':' campaigns shown');
 }
 controls.hidden=false;
 buttons.forEach(b=>b.addEventListener('click',()=>pick(b)));
 pick(buttons[0]);
 }
 const copy=document.getElementById('copy'),source=document.getElementById('citation'),msg=document.getElementById('copied');
 copy.hidden=false;
 copy.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(source.textContent);msg.textContent='Citation copied.'}
 catch(err){const r=document.createRange();r.selectNodeContents(source);const s=window.getSelection();s.removeAllRanges();s.addRange(r);msg.textContent='Citation selected. Use Copy to save it.'}
 });
})();
