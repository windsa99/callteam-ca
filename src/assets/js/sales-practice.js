(() => {
  'use strict';
  const box=document.querySelector('.sp-tool');
  if (!box) return;
  const q=s=>document.querySelector(s);
  const options=JSON.parse(q('#sp-options').textContent);
  const field=box.querySelector('select');
  const out=box.querySelector('output');
  const status=box.querySelector('[data-status]');
  const choice=()=>options[field.selectedIndex];
  const title=document.querySelector('h1').textContent.trim();
  const read=s=>q(s).textContent.trim();
  const opener=read('#call-example blockquote');
  function update(){
    const current=choice();
    out.textContent=current[1];
    q('[data-brief]').textContent=current[2];
    status.textContent='';
    box.querySelector('.bd-top span:last-child').textContent='0'+(field.selectedIndex+1)+'  /  03';
    q('#print-discovery').textContent=card();
  }
  function card(){
    const parts=['CallTeam   /   Discovery card',title,opener,'Buyer  ·  '+choice()[0],'Rep  ·  '+choice()[1],choice()[2],read('#discovery-title')];
    q('#discovery-card ol').querySelectorAll('li').forEach((el,i)=>parts.push((i+1)+'. '+el.textContent.trim()));
    return [...parts,'Notes\n___________________________________________\n\n___________________________________________',q('[rel=canonical]').href].join('\n\n');
  }
  field.addEventListener('change',update);
  box.querySelector('[data-bd-reset]').addEventListener('click',()=>{field.selectedIndex=0;update();});
  box.querySelector('[data-copy]').addEventListener('click',async()=>{
    try {await navigator.clipboard.writeText(out.textContent);status.textContent='Copied';}
    catch {const range=document.createRange();range.selectNodeContents(out);const sel=window.getSelection();
      sel.removeAllRanges();sel.addRange(range);status.textContent='Selected. Use Copy.';}
  });
  q('[data-print]').addEventListener('click',()=>{update();window.print();});
  q('[data-save]').addEventListener('click',()=>{
    const blob=new Blob([card()+'\n'],{type:'text/plain;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='CallTeam-'+box.dataset.buyerTool+'-discovery.txt';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
  update();
})();
