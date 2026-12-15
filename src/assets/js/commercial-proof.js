(()=>{
 const root=document.querySelector('main.cp');
 if(!root)return;
 const key=root.dataset.service, find=s=>root.querySelector(s), out=find('.cp-tool output');
 const fields=[...root.querySelectorAll('.cp-tool input')], num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}), cash=n=>'US$'+num(n);
 function show(t,s){const b=document.createElement('b');b.textContent=t;out.replaceChildren(b,s)}
 function recalc(){
  if(key==='gtm'){
   const yes=fields.map(x=>x.checked),score=yes.filter(Boolean).length;
   return show(score+' of 5 checks',!yes[0]?'Set aside for now. Confirm account fit first.':!yes[4]?'Check delivery coverage before calling.':!yes[2]?'Identify the person responsible before outreach.':!yes[1]?'Verify what changed and when.':!yes[3]?'Find a specific question for the buyer.':'Ready for a call. Ask the buyer to confirm the need.');
  }
  let [a,b,c,d]=fields.map(x=>x.valueAsNumber);
  if(fields.some(x=>!x.validity.valid || !Number.isFinite(x.valueAsNumber))||b<=0||c<=0||(key!=='ai'&&a<=0)||(key==='ai'&&d<=0))return show('Check your numbers','Enter positive values up to 100 million. Software can be zero.');
  if((key==='us'&&b>100)||(key==='small'&&c>100))return show('Check the percentage','Enter a percentage above 0 and up to 100.');
  if((key==='us'&&!Number.isInteger(a))||(key==='fin'&&!Number.isInteger(b)))return show('Use a whole number','Enter a whole number of meetings or demos.');
  if(key==='ai'){const cost=a+b*c;return show(cash(cost)+' in-house per month',cash(d)+' managed. '+(cost===d?'The costs are equal.':cash(Math.abs(cost-d))+' less per month '+(cost>d?'with managed calling.':'in-house.'))+' Compare equivalent scope, including list costs.')}
  if(key==='small'){let val=b*c/100,n=Math.ceil(a/val);if(val<.01)return show('Check the margin','Contribution must reach one cent.');return show(num(n)+' new customer'+(n===1?'':'s'),cash(val)+' gross profit each. Divide campaign cost by gross profit per customer and round up.')}
  if(key==='fin'){let n=Math.ceil(a/c);return show(cash(a/b)+' per demo',num(n)+' deal'+(n===1?'':'s')+' to cover the campaign. '+(n>b?'That exceeds the demo count at one deal per demo.':num(n/b*100)+'% of these demos would need to close.'))}
  if(key==='us'){let n=Math.ceil(a*100/b);return show(num(n)+' bookings to target',num(Math.ceil(n*c))+' estimated dials at '+num(c)+' per booking. Round bookings up before multiplying.')}
 }
 fields.forEach(x=>x.addEventListener('input',recalc));find('[data-reset]').onclick=()=>{fields.forEach(x=>{x.value=x.defaultValue;x.checked=x.defaultChecked});recalc()};recalc();
 const box=find('.cp-check');if(box){const check=()=>{const c=[...box.querySelectorAll('input')].map(x=>x.checked);box.querySelector('output').textContent=c.filter(Boolean).length+' of 4 confirmed. '+(!c[2]?'Confirm local delivery before expanding.':!c[0]?'Reach the decision maker.':!c[1]?'Check for a repeated need.':!c[3]?'Ask for a specific next step.':'Review the evidence and cost before expanding.')};box.onchange=check;check()}
 const btn=find('[data-cite]'),ref=find('.cp-cite'),status=find('.cp-status');btn.hidden=false;
 btn.onclick=async()=>{let copy=find('#cp-fact').innerText+' '+ref.textContent;try{await navigator.clipboard.writeText(copy);status.textContent=' Citation copied.'}catch{ref.hidden=false;status.textContent=' Select the study reference above to copy it.'}};
})();
