/* Local calculations only. Values stay in the current page. */
(() => {
  'use strict';
  const usd = cents => 'US$' + (cents / 100).toLocaleString('en-US', {
    minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2
  });
  for (const box of document.querySelectorAll('[data-buyer-tool]')) {
    const mode = box.dataset.buyerTool;
    const fields = [...box.querySelectorAll('[data-field]')];
    const plans = [...box.querySelectorAll('[data-rate]')];
    const output = box.querySelector('output');
    const value = id => fields.find(x => x.dataset.field === id).value;
    const amount = id => Math.round(Number(value(id)) * 100);
    function update() {
      plans.forEach(p => {p.hidden = true;});
      const error = fields.find(f => !f.validity.valid);
      if (error) {
        output.textContent = error.step === '1' ?
          'Enter a whole number between ' + error.min + ' and ' + Number(error.max).toLocaleString('en-US') + '.' :
          'Enter an amount from $0 to $' + Number(error.max).toLocaleString('en-US') + ' with up to two decimal places.';
        return;
      }
      if (mode === 'crm') {
        const users = Number(value('seats'));
        const limit = amount('budget') * (value('basis') === 'team' ? 1 : users);
        let matches = 0;
        for (const plan of plans) {
          const cost = Math.round(Number(plan.dataset.rate) * 100) * Math.max(users, Number(plan.dataset.min));
          if (cost > limit) continue;
          matches++;
          plan.hidden = false;
          plan.querySelector('b').textContent = usd(cost) + '/mo' + (plan.dataset.annual === '1' ? ' · billed yearly' : ' · monthly plan');
        }
        output.textContent = matches ? matches + (matches === 1 ? ' plan fits' : ' plans fit') + ' your ' + usd(limit) + ' team budget.' :
          'No paid plan here fits ' + usd(limit) + '. Check free plans below.';
      } else if (mode === 'role' || mode === 'cloud') {
        const count = fields.filter(x => x.checked).length;
        const todo = fields.findIndex(x => !x.checked);
        const role = mode === 'role';
        const steps = role ? ['Name one reason this buyer might care.', 'Ask one question the buyer can answer.', 'Pause and let the buyer finish.', 'Build the next question from their words.', 'Agree on a next step or close politely.'] :
          ['Name the workload and its owner.', 'List affected feeds, apps and integrations.', 'Confirm outage and data loss limits.', 'Document access and operating constraints.', 'Name the decision maker and due date.'];
        output.textContent = count + ' of 5 ' + (role ? 'observed. ' : 'confirmed. ') + (todo < 0 ?
          (role ? 'Repeat with a tougher objection.' : 'Share the brief for technical review.') : steps[todo]);
      } else if (mode === 'orum') {
        const n = Number(value('seats')), cost = amount('extras');
        const note = {'United States':'Check caller ID and return calls.',Canada:'Confirm Canadian numbers and any cross-border charges.',
          'United Kingdom':'Confirm UK mobile rates and local number requirements.', 'Other markets':'Request destination rates and local number requirements.'};
        output.textContent = 'Trellus ' + usd(n * (14999 + cost)) + '  ·  CloudTalk ' + usd(n * (7800 + cost)) +
          ' per month.\nOrum requires a quote for at least ' + Math.max(n,9) + ' seats. ' + note[value('country')];
      } else if (mode === 'saas') {
        const b = Number(value('booked')), h = Number(value('held')), spend = amount('budget');
        if (h > b) output.textContent = 'Held demos cannot exceed booked demos for this group.';
        else if (!b) output.textContent = 'Enter at least one booking to calculate cost per demo.';
        else output.textContent = (h ? usd(Math.round(spend / h)) + ' per held demo.' : 'No demos held yet.') +
          '\n' + usd(Math.round(spend / b)) + ' per booking · ' + Number((100*h/b).toFixed(1)) + '% attendance.';
      }
    }
    box.addEventListener('input', update);
    box.addEventListener('change', update);
    box.querySelector('[data-bd-reset]').addEventListener('click', () => {
      fields.forEach(f => {
        if (f.type === 'checkbox') f.checked = f.defaultChecked;
        else if (f.tagName === 'SELECT') f.selectedIndex = Math.max(0, [...f.options].findIndex(o => o.defaultSelected));
        else f.value = f.defaultValue;
      });
      update();
    });
    update();
  }
})();
