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
  function render() {
    const [a,b,c] = fields.map(f => f.value.trim().replace(/[.!?]+$/,''));
    let error = fields.some(f => !f.value.trim().replace(/[.!?]+$/,'')) ? 'Complete each field to get a copyable result.' : '';
    number.textContent = '';
    let output;
    if (root.dataset.workshop === 'meeting') {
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
  fields.forEach(f=>f.addEventListener('input', render));
  one('[data-reset]').addEventListener('click',()=>{
    fields.forEach(f=>f.value=f.defaultValue);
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
    const part = line.match(/^(\[.*\]$|Buyer:|Owner:|You:)/);
    if (!part) { script.append(line); continue; }
    const prefix = document.createElement('span');
    prefix.className = line.startsWith('[') ? 'sw-cue' : 'sw-speaker';
    prefix.textContent = part[1];
    script.append(prefix,line.slice(part[1].length));
  }
})();
