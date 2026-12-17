(() => {
  'use strict';
  const root = document.querySelector('[data-workshop]');
  if (!root) return;
  const one = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const fields = all('[data-field]');
  const select = one('#sw-choice');
  const result = one('#sw-result');
  const number = one('[data-number]');
  const copy = one('[data-copy-target="sw-result"]');
  const fmt = n => n.toLocaleString('en-US');
  const route=one('#sw-route');
  const direction=one('#sw-direction');
  const steps=all('[data-step]');
  function compose([a,b,c,d]){
    const branch=route?.selectedIndex || 0;
    switch(root.dataset.workshop){
      case 'trade': {
        const pending=steps.filter(field=>!field.checked);
        const title=(steps.length-pending.length)+' of '+steps.length+' checked';
        const todo=['Identify the person who reviews this trade.','Confirm the form and trade category.','Ask which completed projects to include.','Check the submission deadline.'];
        return [title, [a+' · '+b, ...steps.map((field,i)=>field.checked?null:'□ '+todo[i]),pending.length?'Hold the application until these items are clear.':'Ready for a final document check. Save the submission receipt and wait for the GC’s decision.'].filter(Boolean).join('\n')];
      }
      case 'voice': {
        const end=['I can try connecting you to '+d+'. Would you like me to transfer you now?','I can take a callback request for '+d+'. Would you like to leave a message?','I can’t reach '+d+' tonight. Please call back during business hours.'][branch];
        const intro='“Hi, I’m the automated assistant for '+a+'. ';
        const opening=direction.selectedIndex ? intro+'You asked us to call about '+b+'. Is now a good time?”\n\nIf no, end the call. If yes, give the approved answer.' : intro+'How can I help?”\n\nIf asked about '+b;
        return [['Live transfer','Callback','Desk closed'][branch], 'Greeting\n'+opening+'\n“'+c+'.”\n\nIf they ask for a person, stop and say\n“'+end+'”'];
      }
      case 'freight': {
        const note=a+' · '+b+'\nList review · '+c+'\nBid window · '+d;
        return [['Coverage requested','Register first','Close this lead'][branch],branch===2?a+'\nDirect carriers only. Close the lead. No callback.':branch===1?a+' · '+b+'\nRegister in the shipper’s portal and save the receipt. No callback agreed.':note+'\n\nSend one page about the route. Call back during the list review. No invitation yet.'];
      }
      case 'staff': {
        if(branch===3) return ['Job filled',a+' · Close the job and stop looking for candidates.'];
        if(branch===2) return ['No new agencies',a+' · This employer is not accepting new agencies. Do not submit candidates.'];
        return [branch?'Get approval first':'Call the manager',a+'\nWeek one · '+b+'\nStart · '+c+'\n\n'+(branch?'Ask the hiring team how to register. Wait for approval before sending résumés.':'Confirm the rate, contract length and where to send résumés.')];
      }
      case 'cyber': {
        if(branch===2) return ['Review complete',a+' · Close the request. No further meeting needed.'];
        return [branch?'Wait for the provider':'Offer a short call',a+' · '+b+'\nTiming · '+c+'\n\n'+(branch?'Let their provider check first. Ask if they want a call if anything is still open.':'Ask for 15 minutes to review the open question, see what’s covered and agree who will follow up.')];
      }
    }
  }
  function cash(cents) {
    return (cents / 100).toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2});
  }
  function render() {
    if (!result) return;
    const [a,b,c] = fields.map(f => f.value.trim().replace(/[.!?]+$/,''));
    // When a buyer rules out the work, skip details the caller no longer needs.
    const branch=route?.selectedIndex;
    const limit=root.dataset.workshop==='staff' && branch>=2 ? 1 :
      root.dataset.workshop==='freight' && branch>=1 ? (branch===2 ? 1 : 2) :
      root.dataset.workshop==='cyber' && branch===2 ? 1 : fields.length;
    if(route) fields.forEach((field,i)=>{
      field.hidden=i>=limit;
      field.disabled=field.hidden;
      field.labels[0].hidden=field.hidden;
    });
    let error = fields.some(f => !f.disabled && !f.value.trim().replace(/[.!?]+$/,'')) ? (route||steps?'Fill in the empty field to continue.':'Complete each field to get a copyable result.') : '';
    number.textContent = '';
    let output;
    if (['paid','fx'].includes(root.dataset.workshop)) {
      const values=fields.map(f=>f.valueAsNumber);
      const invalid=fields.find(f=>!Number.isFinite(f.valueAsNumber)||!f.validity.valid);
      if (invalid) {
        error=invalid.labels[0].textContent+' must be between '+invalid.min+' and '+invalid.max+
          (invalid.step==='1' ? ' in whole numbers.' : invalid.step==='0.01' ? ' with up to two decimal places.' : ' with up to six decimal places.');
      } else if(root.dataset.workshop==='paid') {
        const [spend,forms,accepted]=values;
        const cents=Math.round(100*spend);
        if (accepted>forms) error='Accepted leads cannot exceed forms received.';
        else {
          const share=100*accepted/forms;
          const pct=share<0.01?'<0.01':share>99.99&&accepted<forms?'>99.99':share.toLocaleString('en-CA',{maximumFractionDigits:2});
          number.textContent=accepted ? pct+'% accepted' : 'No accepted leads';
          output='$'+cash(cents)+' in spend across '+fmt(forms)+' forms. Cost per form $'+cash(Math.round(cents/forms))+'. '+(accepted ? fmt(accepted)+' accepted. Cost per accepted lead $'+cash(Math.round(cents/accepted))+'.' : 'No leads qualified. Check the rejection reasons before comparing costs.');
        }
      } else {
        // Use integer micro-rates and round each cost to the nearest CAD cent.
        const [amount,rateA,feeA,rateB,feeB]=values;
        const total=(rate,fee)=>Number((BigInt(Math.round(amount*100))*BigInt(Math.round(rate*1e6))+500000n)/1000000n)+Math.round(fee*100);
        const costA=total(rateA,feeA),costB=total(rateB,feeB);
        const diff=Math.abs(costA-costB);
        const conclusion=diff?'Quote '+(costA<costB?'A':'B')+' costs C$'+cash(diff)+' less':'Same CAD cost';
        number.textContent=diff ? 'Lower total · Quote '+(costA<costB?'A':'B') : 'Both quotes match';
        output='Buying US$'+cash(Math.round(amount*100))+'. Quote A totals C$'+cash(costA)+'. Quote B totals C$'+cash(costB)+'. '+conclusion+' including separate fees. Confirm both prices cover the same delivery date.';
      }
    } else if (steps.length || route) {
      if(!error) [number.textContent,output]=compose(fields.map(f=>f.value.trim().replace(/[.!?]+$/,'')));
    } else if (root.dataset.workshop === 'meeting') {
      output = 'You mentioned '+a+'. Could we take ten minutes with '+b+' to '+c+'?';
    } else if (select) {
      const next = [
        'Holding. Confirm whether the owner wants a sale record before sending anything.',
        'Considering a sale. Confirm the lease review date and who should join before suggesting a meeting.',
        'Already represented. No follow-up. Leave the conversation with the owner’s broker.'
      ];
      output = a+' · '+b+'. '+next[select.selectedIndex];
    } else {
      const [due,shipped,speed] = fields.map(f=>f.valueAsNumber);
      if (fields.some(f=>!f.validity.valid)) error = 'Use whole numbers up to 10,000,000. Packing rate must be at least one order per hour.';
      if (!error && shipped > due) error = 'Orders shipped on time cannot exceed orders due for this window.';
      if (!error) {
        const extra = due - shipped;
        const hours = Math.ceil(extra * 100 / speed) / 100;
        const label = fmt(hours)+(hours===1?' hour':' hours');
        number.textContent = label;
        output = extra ? fmt(extra)+' of '+fmt(due)+' orders missed cutoff. At '+fmt(speed)+' orders per hour, the backup team needs about '+label+' of packing time.' : 'All '+fmt(due)+' orders are accounted for. No extra packing time is needed for this window.';
      }
    }
    copy.disabled = Boolean(error);
    if (copy.dataset.originalLabel) copy.textContent = copy.dataset.originalLabel;
    copy.classList.remove('is-copied');
    result.textContent = error || output;
  }
  function show(i) {
    root.classList.add('sw-ready');
    all('[data-switch]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.switch===i)));
    all('[data-scene]').forEach(s=>s.hidden=s.dataset.scene!==i);
    one('[data-count]').textContent = '0'+(Number(i)+1)+' / 03';
    if (select) {select.value = i; render();}
  }
  all('[data-switch]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.switch)));
  if (select) select.addEventListener('change',()=>show(select.value));
  if(direction) direction.addEventListener('change',render);
  if(route) route.addEventListener('change',render);
  steps.forEach(f=>f.addEventListener('change',render));
  fields.forEach(f=>f.addEventListener('input', render));
  one('[data-reset]')?.addEventListener('click',()=>{
    fields.forEach(f=>f.value=f.defaultValue);
    if(route) route.selectedIndex=0;
    if(direction) direction.selectedIndex=0;
    steps.forEach(f=>f.checked=f.defaultChecked);
    if (select) show('0');
    render();
  });
  show('0');
  render();
  const script = one('#full-script');
  const lines = script.textContent.split('\n');
  script.replaceChildren();
  for (const [i,line] of lines.entries()){
    if (i) script.append('\n');
    const part = line.match(/^(\[.*\]$|Buyer:|Owner:|You:|Broker:|Shipper:|IT director:)/);
    if (!part) { script.append(line); continue; }
    const prefix = document.createElement('span');
    prefix.className = line.startsWith('[') ? 'sw-cue' : 'sw-speaker';
    prefix.textContent = part[1];
    script.append(prefix,line.slice(part[1].length));
  }
})();
