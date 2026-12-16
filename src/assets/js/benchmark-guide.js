(() => {
  const root=document.querySelector('[data-guide]');
  if(!root)return;
  const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
  const kind=root.dataset.guide;
  const money=(x,c='USD')=>(c==='CAD'?'C$':'US$')+x.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(Math.round(x*100)/100)?0:2,maximumFractionDigits:2});
  const box=$('[data-buyer-tool]'), output=$('output'), choices=all('[data-pick]');
  const fields=all('.bm-fields input'),plan=$('[name=plan]'),currency=$('[name=currency]');
  const base=amount=>Math.round(amount*100)/100;
  function calc(){
    const v=Object.fromEntries(fields.map(el=>[el.name,el.valueAsNumber]));
    const bad=fields.find(el=>!el.validity.valid);
    const invalidCount=kind==='sched'&&v.held>v.booked;
    fields.forEach(el=>el.setAttribute('aria-invalid',String(!el.validity.valid || (invalidCount&&el.name==='held'))));
    const write=(a,b,c)=>{[a,b,c].forEach((s,i)=>output.children[i].textContent=s)};
    if(bad)return write('Check input',bad.parentElement.firstChild.textContent,'Enter '+(bad.step==='1'?'a whole number':'a number')+' from '+bad.min+' to '+bad.max+' in steps of '+bad.step+'.');
    if(invalidCount)return write('Check totals','Held meetings exceed bookings.','Use one group of bookings and count each meeting once.');
    if(kind==='tele'){
      const m=n=>money(n,currency.value);
      const monthly=base(v.monthly+v.extra),per=base(v.rate*v.count+v.fixed),gap=base(Math.abs(monthly-per));
      const detail=m(monthly)+' monthly plan vs. '+m(per)+' per-meeting plan. ';
      return write(v.count?m(monthly/v.count):'No meetings',v.count?'per qualified meeting on the monthly plan':'No cost per meeting yet.',detail+(gap===0?'Both totals match.':(monthly<per?'Monthly billing':'Per-meeting billing')+' costs '+m(gap)+' less.'));
    }
    if(kind==='sched' && plan.value==='3' && v.seats>=50)
      return write('Request a quote','YouCanBookMe asks teams of 50 or more to contact sales.','Use the quoted rate before budgeting.');
    const p=plan.selectedOptions[0].dataset;
    const bill=base(+p.fixed+Math.max(0,v.seats-p.included)*p.price+Math.max(v.seats,+p.minimum)*p.line);
    if(kind==='sched'){
      const total=base(bill+v.extra);
      return write(v.held?money(total/v.held):'No meetings',v.held?'per attended meeting':'No cost per attended meeting yet.',money(bill)+' subscription · '+money(total)+' total per month. '+(v.booked?(v.held/v.booked*100).toFixed(1)+'% attendance.':'No bookings entered.'));
    }
    const usage=base(v.seats*v.minutes*v.rate),total=base(bill+usage+v.extra);
    write(money(total),'per month for the team',money(bill)+' licenses + '+money(usage)+' calls + '+money(v.extra)+' extras. '+money(total/v.seats)+' per agent.');
  }
  function chart(n){
    $('[data-chart-summary]').textContent=n+' '+$('.bm-pick span').textContent.toLowerCase();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pick===n)));
    all('.bm-line').forEach(row=>{
      const rate=+row.dataset.base;
      row.querySelector('b').textContent=money(kind==='tele'?rate/n:rate*n);
    });
    $('.bm-figure').setAttribute('aria-label',$('figcaption').textContent+' '+n+' '+$('.bm-pick span').textContent.toLowerCase());
  }
  const count=box.querySelector('[name='+(kind==='tele'?'count':'seats')+']');
  const initial=+count.defaultValue;
  choices.forEach(button=>button.addEventListener('click',()=>{
    const n=+button.dataset.pick;
    chart(n);count.value=n;calc();
  }));
  function onUpdate(evt){
    if(evt.target===count && choices.some(b=>+b.dataset.pick===count.valueAsNumber))chart(count.valueAsNumber);
    calc();
  }
  let presetFee=true;
  if(currency)box.querySelector('[name=monthly]').addEventListener('input',()=>{presetFee=false});
  if(currency)currency.addEventListener('change',()=>{
    if(!presetFee)return;
    const fee=box.querySelector('[name=monthly]');
    if(fee.value==='4000'&&currency.value==='CAD')fee.value='4500';
    else if(fee.value==='4500'&&currency.value==='USD')fee.value='4000';
  });
  box.addEventListener('input',onUpdate);box.addEventListener('change',onUpdate);
  $('[data-bd-reset]').addEventListener('click',()=>{
    fields.forEach(el=>el.value=el.defaultValue);
    if(plan)plan.value=kind==='sched'?'2':'0';
    if(currency){currency.value='USD';presetFee=true;}
    chart(initial);calc();
  });
  $('[data-copy-ref]').addEventListener('click',async ev=>{
    const citation=ev.currentTarget.dataset.copyRef;
    try{await navigator.clipboard.writeText(citation);$('[data-copy-status]').textContent='Copied';}
    catch{$('[data-copy-status]').textContent=citation;}
  });
  chart(initial);calc();
})();
