(() => {
  const panel=document.querySelector('#meeting-cost-example .pp-cost');
  if(!panel)return;
  const [currency,cost,...counts]=panel.querySelectorAll('select,input');
  const table=panel.querySelector('table'), status=panel.querySelector('output');
  function render(){
    const [booked,held,good]=counts.map(x=>x.valueAsNumber);
    const spend=cost.valueAsNumber;
    const error=[cost,...counts].some(x=>x.value===''||!x.validity.valid)?
      'Enter a non-negative spend and whole meeting counts within the field limits.':
      held>booked||good>held?'Qualified meetings cannot exceed meetings held. Meetings held cannot exceed bookings.':'';
    table.hidden=!!error;
    if(error){status.textContent=error;return;}
    const money=n=>currency.value+n.toLocaleString('en-US',{maximumFractionDigits:2});
    panel.querySelector('#pc-total').textContent=money(spend);
    status.textContent=good?money(spend/good)+' per qualified meeting held.':'No qualified meetings to price yet.';
    panel.querySelectorAll('tbody tr').forEach((row,i)=>{
      const n=counts[i].valueAsNumber;
      row.cells[1].textContent=n.toLocaleString('en-US');
      row.cells[2].textContent=n?money(spend/n):'—';
    });
  }
  panel.addEventListener('input',render);
  panel.querySelector('#pc-reset').addEventListener('click',()=>{
    currency.selectedIndex=0;for(const x of [cost,...counts])x.value=x.defaultValue;render();
  });
  render();
})();
