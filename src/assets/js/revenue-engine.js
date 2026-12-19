(() => {
  'use strict';
  const $ = s => document.querySelector('#re90 '+s);
  const inputs = Array.from(document.querySelectorAll('#re90 .re-row input'));
  const result = $('#re-result'), error = $('#re-error'), save = $('#re-download');
  const stages = inputs.map(el => el.parentElement.firstElementChild.textContent);
  const advice = [
    'Check the target list, contact details and follow-up attempts. Review five leads you could not reach.',
    'Listen to five conversations. Did the buyer have a reason to meet and a specific time to choose?',
    'Check confirmations and rescheduling. Separate meetings still to come from cancellations and missed appointments.',
    'Review the qualification notes. Did the buyer confirm a need and agree to a next step?'
  ];
  let csv = '';
  const pct = (a,b) => (a === b ? '100' : a>0 && a/b<0.0005 ? '<0.1' : a/b>=0.9995 ? '>99.9' : String(Math.round(1000*a/b)/10))+'%';
  function paint(title,metric,action) {
    result.replaceChildren(...['strong','b','span'].map((tag,i) => {
      const el = document.createElement(tag);
      el.textContent = [title,metric,action][i];
      return el;
    }));
  }
  function calculate(mode) {
    $('#re-mode').textContent = mode;
    save.hidden = true;
    csv = '';
    const ns = inputs.map(el=>el.valueAsNumber);
    inputs.forEach(el=>{el.removeAttribute('aria-invalid');el.parentElement.querySelector('i').style.width='0%'});
    error.textContent = '';
    const invalid = inputs.findIndex((el,i)=>el.validity.badInput || (el.value!=='' && (!Number.isInteger(ns[i]) || ns[i]<0 || ns[i]>1000000)));
    const backwards = ns.findIndex((v,i)=>i>0 && v>ns[i-1]);
    if(invalid>=0 || backwards>=0) {
      inputs[invalid>=0?invalid:backwards].setAttribute('aria-invalid','true');
      error.textContent = invalid>=0 ? 'Use whole numbers from 0 to 1,000,000.' : stages[backwards]+' cannot exceed '+stages[backwards-1].toLowerCase()+' for this group.';
      paint('Check your counts','','Use one group of leads that moved through these stages in order.');
      return;
    }
    if(ns.some(Number.isNaN)){
      paint('Enter all five counts','','Use zero for a stage nobody reached. Leave unknown counts blank until you can check them.');
      return;
    }
    if(!ns[0]){
      paint('Start with a lead source','No leads to measure','Choose a target market and collect one group of leads before comparing conversion rates.');
      return;
    }
    const rates=ns.slice(1).map((v,i)=>ns[i]?v/ns[i]:Infinity);
    const weakest=Math.min(...rates);
    const i=rates.indexOf(weakest);
    const action=weakest===1?'Check the group size and track which opportunities turn into signed clients.':advice[i];
    const focus=weakest===1?'Every lead reached qualification':stages[i]+' → '+stages[i+1].toLowerCase();
    inputs.forEach((el,k)=>{el.parentElement.querySelector('i').style.width=100*ns[k]/ns[0]+'%'});
    paint(focus,ns[i+1]+' of '+ns[i]+' advanced · '+pct(ns[i+1],ns[i]),action);
    const rows=[['CallTeam | 90-Day Revenue Engine',mode],['Stage','Count','Share of previous stage','Did not reach this stage from previous stage']];
    ns.forEach((v,j)=>rows.push([stages[j],v,j&&ns[j-1]?pct(v,ns[j-1]):'',j?ns[j-1]-v:'']));
    rows.push([],['Review first',focus],['Suggested action',action],['Owner','Next step','Due date','Review date'],['','','','']);
    csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
    save.hidden=false;
  }
  inputs.forEach(el=>el.addEventListener('input',()=>calculate('Your numbers')));
  $('[data-reset]').addEventListener('click',()=>{inputs.forEach(el=>el.value='');calculate('Your numbers');inputs[0].focus()});
  $('#re-example').addEventListener('click',()=>{inputs.forEach(el=>el.value=el.defaultValue);calculate('Example numbers')});
  save.addEventListener('click',()=>{
    if(!csv)return;
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
    a.download='CallTeam-Pipeline-Scorecard.csv';a.href=url;
    a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  });
  $('#re-copy').addEventListener('click',async e=>{
    const note=$('.cp-cite'),msg=e.currentTarget.nextElementSibling;
    try {await navigator.clipboard.writeText(note.textContent.trim());msg.textContent=' Citation copied.'}
    catch {const range=document.createRange();range.selectNodeContents(note);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);msg.textContent=' Citation selected. Use your device’s Copy command.'}
  });
  calculate('Example numbers');
})();
