(()=>{
const study=document.getElementById('ct27');
if(!study)return;
const filter=study.querySelector('#filterbar'), input=study.querySelector('#find'), items=[...study.querySelectorAll('.compare tbody tr')],buttons=[...filter.querySelectorAll('button')];
let full=false;
function show(){
 const search=input.value.trim().toLowerCase();
 let n=0;
 items.forEach((r,i)=>{r.hidden=search?!r.cells[0].textContent.toLowerCase().includes(search):(!full&&i>=8);if(!r.hidden)n++});
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(!search&&full===(b.dataset.scope==='all'))));
 document.getElementById('count').textContent=search?(n?n+' matching '+(n===1?'name':'names')+' in the full sample':'No matching names. Try another spelling.'):'';
}
filter.hidden=false;
buttons.forEach(b=>b.onclick=()=>{input.value='';full=b.dataset.scope==='all';show()});
input.oninput=show;show();
const copy=document.getElementById('copyref'),cite=document.getElementById('citation');
copy.hidden=false;copy.onclick=async()=>{let status=document.getElementById('copied');try{await navigator.clipboard.writeText(cite.textContent);status.textContent='Copied'}catch(e){const range=document.createRange();range.selectNodeContents(cite);const s=getSelection();s.removeAllRanges();s.addRange(range);status.textContent='Text selected. Use Copy.'}};
function archive(){if(location.hash==='#december')document.getElementById('december').open=true}
addEventListener('hashchange',archive);archive();
})();
