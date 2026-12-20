(()=>{
const get=id=>document.getElementById(id);
const el=get('choice'),buttons=[...document.querySelectorAll('.ts-guide .picker input')];
const opts=[el.innerHTML,
'<h3>Outsourced sales development</h3><p>Choose a team that keeps a list current, calls back at the right time and brings your rep a steady record of buyer conversations. Agree on who reopens quiet accounts.</p><a href="https://www.callteam.ca/services/outsourced-sdr/" target="_blank" rel="noopener">See outsourced SDR services ↗</a>',
'<h3>Full-cycle sales</h3><p>Look at Televerde or Acquirent. Ask who can agree on a discount, issue the contract and follow up until the buyer decides.</p><a href="#providers">Check closing responsibilities ↑</a>'];
function select(i){buttons.forEach((b,j)=>b.checked=(i===j));el.innerHTML=opts[i];document.querySelectorAll('.ts-guide .matrix tr').forEach(r=>Array.from(r.cells).forEach((c,j)=>c.classList.toggle('activeCol',j===i+1)))}
buttons.forEach((b,i)=>b.onchange=()=>select(i));select(0);
const placement=document.querySelector('#contact [name="quote_placement"]');
document.querySelectorAll('[data-ts-quote]').forEach(a=>a.addEventListener('click',()=>{
  placement.value=a.dataset.tsQuote;
  if(typeof window.clarity==='function')window.clarity('event','written_quote_clicked');
}));
get('reset').onclick=()=>{select(0);buttons[0].focus()};
get('copy').onclick=async()=>{const p=get('citation');try{await navigator.clipboard.writeText(p.textContent);get('feedback').textContent='Citation copied.'}catch(e){p.parentElement.open=true;const r=document.createRange();r.selectNodeContents(p);window.getSelection().removeAllRanges();window.getSelection().addRange(r);get('feedback').textContent='Citation selected. Use Copy on your device.'}};
})();
