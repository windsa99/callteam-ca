/* Local examples only. No form submission, analytics events or storage. */
(() => {
  'use strict';
  function init(box) {
    const kind=box.dataset.buyerTool;
    const out=box.querySelector('output');
    const initial=out.textContent;
    const fields=[...box.querySelectorAll('input,select')];
    const cost=n=>'US$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
    const show=(a,b='')=>{out.textContent=a+(b?'\n'+b:'');};
    function update() {
      const v=Object.fromEntries(fields.map(f=>[f.dataset.field,f.type==='number'?f.valueAsNumber:f.value]));
      if (kind==='phantom') {
        const a=box.querySelector('[data-task-link]');
        a.href='#'+v.task;
        a.textContent='Review '+({evaboot:'Evaboot',clay:'Clay',apify:'Apify',heyreach:'HeyReach'})[v.task]+' →';
      }
      const invalid=fields.find(f=>!f.validity.valid);
      if (invalid) {
        if (kind==='clay' && fields.every(f=>f.value==='')) return show(initial);
        const field=invalid.parentElement.textContent.trim();
        return show(field+' needs '+(invalid.step==='1'?'a whole number':'a value with up to two decimals')+' from '+invalid.min+' to '+Number(invalid.max).toLocaleString('en-US')+'.');
      }
      const checks=box.querySelector('.bd-options');
      if (checks) {
        const next=fields.find(f=>!f.checked);
        return show(fields.filter(f=>f.checked).length+' of '+fields.length+' confirmed.',next ? next.dataset.next : checks.dataset.finish);
      }
      if (kind==='intent') {
        const levels=[25,v.matched,v.fresh,v.people,v.numbers];
        const steps=levels.slice(1).map((n,i)=>levels[i]-n);
        if (steps.some(n=>n<0)) return show('Each count must be equal to or smaller than the previous one. Start with 25 accounts.');
        const loss=Math.max(...steps);
        const bottlenecks=['account matching','signal freshness','buyer identification','number verification'].filter((name,i)=>steps[i]===loss);
        const note=loss ? 'Biggest drop at '+bottlenecks.join(' and ')+' ('+loss+(bottlenecks.length>1?' each':'')+').' : 'All 25 have a recent signal, a buyer and a usable number.';
        return show(v.numbers+' of 25 ready to call ('+4*v.numbers+'%).',note);
      }
      if (kind==='tele') {
        if (v.held>v.booked) return show('Meetings held cannot exceed bookings for this group.');
        const total=v.fee+v.extra;
        return show(v.held ? cost(total/v.held)+' per meeting held.' : 'No held meetings to price yet.',v.booked ? cost(total/v.booked)+' per booking · '+(100*v.held/v.booked).toFixed(1)+'% attendance.' : cost(total)+' spent · No bookings recorded.');
      }
      if (kind==='nk') {
        const table=document.querySelector('.nk-costs');
        const col=['1','5','10'].indexOf(v.seats)+1;
        const keys={parallel:['trellus','cloudtalk','salesfinity'],crm:['close'],outbound:['justcall','phoneburner']}[v.setup];
        const choices=[];
        for(const row of table.rows){
          for(const cell of row.cells) cell.classList.toggle('bn-chosen',cell.cellIndex===col);
          if(!row.dataset.plan || !keys.includes(row.dataset.plan)) continue;
          const label=row.cells[0].querySelector('a').textContent;
          const value=row.cells[col].textContent.trim();
          choices.push({label,value,rate:value.startsWith('$')?Number(value.replace(/[$,]/g,'')):Infinity});
        }
        choices.sort((a,b)=>a.rate-b.rate);
        return show(choices.map(c=>c.label+' '+c.value).join(' · '), v.setup==='crm' ? 'Close Growth includes a CRM. Check your current CRM first.' : 'Lowest listed total in this group is '+choices[0].label+'. Check usage and compatibility.');
      }
      if (kind==='email') {
        const extra=v.boxes*v.boxcost+v.data;
        const per=(tier,dollars)=>tier+' '+cost(dollars+extra)+' / month · '+cost(1000*(dollars+extra)/v.contacts)+' per 1,000';
        // Monthly, three touches per new prospect. Both team plans cover 25k / 75k.
        return show(v.access==='team'||v.contacts>1000 ? per('Instantly Hypergrowth',107) : per('Instantly Growth',47),
          v.access==='team'||v.contacts>2000 ? per('Smartlead Pro',94) : per('Smartlead Base',39));
      }
      if (kind==='phantom') {
        if(v.usable>v.exported) return show('Usable records cannot exceed the number in the file.');
        return show(v.usable ? cost(v.cost/v.usable)+' per usable record.' : 'No usable records to price yet.',(100*v.usable/v.exported).toFixed(1)+'% usable · '+(v.exported-v.usable)+' excluded.');
      }
      if (kind==='clay') {
        const unit=(spent,n)=>n ? cost(spent/n)+' per verified number' : 'no verified numbers';
        return show('Apollo · '+unit(v.ap,v.an),'Clay · '+unit(v.cl,v.cn));
      }
    }
    box.addEventListener('input',update);
    box.addEventListener('change',update);
    box.querySelector('[data-bd-reset]').addEventListener('click',()=>{
      fields.forEach(f=>{
        if(f.tagName==='SELECT') f.selectedIndex=Math.max(0,[...f.options].findIndex(o=>o.defaultSelected));
        else if(f.type==='checkbox') f.checked=f.defaultChecked;
        else f.value=f.defaultValue;
      });
      update();
    });
    update();
  }
  document.querySelectorAll('[data-buyer-tool]').forEach(init);
})();
