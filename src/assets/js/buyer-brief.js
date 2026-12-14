(() => {
  const root = document.querySelector('[data-calc]');
  if (!root) return;
  const inputs = [...root.querySelectorAll('input,select')];
  const caption = root.querySelector('[data-caption]');
  const result = root.querySelector('output');
  const detail = root.querySelector('[data-detail]');
  const reset = root.querySelector('.bg-reset');
  const heading = caption.textContent;
  const initial = inputs.map(el=>el.value);
  const fmt = value => value.toLocaleString('en-CA',{maximumFractionDigits:2});
  function display(value, description, label=heading) {
    caption.textContent = label;
    result.textContent = value;
    detail.textContent = description;
  }
  function update() {
    const data={};
    let error;
    for (const input of inputs) {
      if(input.name === 'currency'){data.currency=input.value;continue;}
      const n = input.valueAsNumber;
      const invalid = !Number.isFinite(n) || !input.validity.valid || (input.name==='months' && n===0);
      input.setAttribute('aria-invalid',String(invalid));
      if (invalid && !error) {
        const unit = input.step==='1'?'whole number':'number';
        error = input.parentElement.textContent.trim() + ' — enter a ' + unit + ' from ' + (input.name==='months'?1:0) + ' to ' + fmt(+input.max) + '.';
      }
      data[input.name]=n;
    }
    if (error) return display('—',error,'Check your figures');
    const cash = n => (data.currency==='USD'?'US$':'C$') + n.toLocaleString('en-CA',{minimumFractionDigits:Number.isInteger(Math.round(n*100)/100)?0:2,maximumFractionDigits:2});
    if(root.dataset.calc === 'canada'){
      const {monthly,months,extras,booked,held,bid}=data;
      if(held>booked){
        root.querySelector('[name="held"]').setAttribute('aria-invalid','true');
        return display('—','Meetings held cannot exceed bookings for the same group.','Check attendance');
      }
      const total=monthly*months+extras;
      if (!held) return display('—',cash(total)+' total spend. Enter at least one held meeting to calculate a unit cost.');
      const alt=bid*held, diff=Math.round((alt-total)*100)/100;
      const note=diff===0?'Both quotes cost the same.':(diff>0?'The monthly plan':'The per-meeting plan')+' costs '+cash(Math.abs(diff))+' less.';
      return display(cash(total/held),cash(total)+' total · '+fmt(held/booked*100)+'% attended. The alternative costs '+cash(alt)+'. '+note);
    }
    if(root.dataset.calc === 'hotel'){
      const {rooms,nights,visits,share,rate}=data;
      const total=rooms*nights*visits, used=total*share/100;
      return display(cash(used*rate),fmt(total)+' possible room nights · '+fmt(used)+' expected occupied room nights at '+cash(rate)+' each.');
    }
    const {records,reach,meet,win,value,fee}=data;
    const conversations=records*reach/100,held=conversations*meet/100,won=held*win/100;
    const count = n=>n>0 && n<0.01?'<0.01':fmt(n);
    display(cash(won*value),count(conversations)+' reached · '+count(held)+' held meetings · '+count(won)+' estimated wins. '+(won?cash(fee/won)+' per estimated win.':'Cost per win is unavailable with zero wins.'));
  }
  inputs.forEach(el=>{el.addEventListener('input',update);el.addEventListener('change',update);});
  reset.addEventListener('click',()=>{inputs.forEach((el,i)=>{el.value=initial[i];});update();});
  reset.hidden=false;
  update();
})();
