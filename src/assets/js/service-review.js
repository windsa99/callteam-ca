(()=>{
 const root=document.querySelector('[data-review]');
 if(!root)return;
 const kind=root.dataset.review, q=s=>root.querySelector(s), fields=[...root.querySelectorAll('fieldset input,fieldset select')];
 const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}), money=n=>(root.dataset.currency==='CAD'?'C$':'US$')+num(n);
 function result(title,text){
  const label=document.createElement('b');label.textContent=title;
  q('output').replaceChildren(label,document.createTextNode(text));
 }
 const coach=[
  'Give one specific reason for calling this company. Practise it in a single sentence.',
  'Ask one question, then let the buyer finish before you reply.',
  'Repeat one detail from the answer and ask how it affects the buyer’s day.',
  'Ask who handles the problem and what happens if it stays unresolved.',
  'Agree on a reason, owner and time for follow-up, or close the record if there is no fit.',
  'Review another call. Listen for whether the rep adapts when the answer changes.'
 ];
 const problems=[
  ['Check contact accuracy','Check ten numbers and roles before changing your script. Count how many reach the intended person.'],
  ['Review the opening question','Rewrite one opener around a specific buyer task. On five calls, count how often the buyer explains their process.'],
  ['Tighten qualification','Have the rep repeat the buyer’s reason to meet. Check five invitations for an agreed topic and the right attendee.'],
  ['Inspect discovery','Ask who approves the purchase and what evidence they need. Look for those details on five open proposals.'],
  ['Assign the next action','Give each agreed action an owner and due date. Count overdue tasks at the next pipeline review.']
 ];
 const evidence=['Listen to the exchange and write down the buyer’s exact words.','Compare the last buyer response with the rep’s next activity.','Collect one recent example first. Ask the rep what the buyer actually said.'];
 function calculate(){
  if(kind==='lab'){
   const [title,tip]=problems[fields[0].selectedIndex];
   return result(title,evidence[fields[1].selectedIndex]+' '+tip);
  }
  if(kind==='train'){
   const score=fields.filter(x=>x.checked).length, gap=fields.findIndex(x=>!x.checked);
   return result(score+' of 5 behaviours observed',coach[gap<0?5:gap]);
  }
  const invalid=fields.find(x=>!x.validity.valid||!Number.isFinite(x.valueAsNumber));
  if(invalid)return result('Check your entry',invalid.max==='100'?'Use a percentage between 0 and 100.':invalid.step==='1'?'Use whole numbers from 0 to 100 million.':'Enter a non-negative amount up to 100 million, with up to two decimal places.');
  const [a,b,c,d,e,f]=fields.map(x=>x.valueAsNumber);
  if(kind==='recover'){
   const reached=a*b/100,booked=reached*c/100,held=booked*d/100;
   return result('About '+num(Math.round(held))+' meetings held',num(Math.round(reached))+' contacts reached and '+num(Math.round(booked))+' bookings. Estimates are rounded to whole people and meetings.');
  }
  if(kind==='hire'){
   const staff=a*(1+b/100)/12+c+d, managed=e+f, diff=Math.round((staff-managed)*100)/100;
   return result(money(staff)+' in-house per month',money(managed)+' managed. '+(diff===0?'Monthly totals are equal.':money(Math.abs(diff))+' less per month '+(diff>0?'with managed service.':'in-house.')));
  }
  const due=b-c;
  if(due<0||d>due||e>d)return result('Check the meeting counts','Future bookings cannot exceed total bookings. Held meetings cannot exceed those due. Qualified meetings cannot exceed those held.');
  if(!due)return result('No meetings due yet','Check back after the first meeting date.');
  const rate=num(100*d/due)+'% attendance · '+num(d)+' of '+num(due)+' due.';
  if(!e)return result('No qualified meetings yet',rate+' Cost per qualified meeting is unavailable.');
  return result(money(a/e)+' per qualified meeting',rate+' '+num(100*e/d)+'% of held meetings qualified.');
 }
 if(!root.querySelector('[data-reactivation-calculator]')){
 fields.forEach(x=>x.addEventListener('input',calculate));
 q('[data-reset]').onclick=()=>{for(const x of fields){if(x.tagName==='SELECT')x.selectedIndex=0;else if(x.type==='checkbox')x.checked=false;else x.value=x.defaultValue}calculate()};
 calculate();
 }
 const btn=q('[data-copy-ref]');btn.hidden=false;
 btn.onclick=async()=>{
  const ref=q('.cp-cite'),status=q('.cp-status');
  try{await navigator.clipboard.writeText(q('.wave-finding').textContent+' '+ref.textContent);status.textContent=' Citation copied.'}
  catch{ref.hidden=false;status.textContent=' Select the citation above to copy it.'}
 };
})();
