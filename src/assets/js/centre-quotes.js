(() => {
  const panel = document.querySelector('.centre-cost');
  if (!panel) return;
  const money = new Intl.NumberFormat('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const cad = cents => 'C$' + money.format(cents / 100).replace(/\.00$/, '');
  const inputs = [...panel.querySelectorAll('input')];
  const update = () => {
    const [a, b] = [...panel.querySelectorAll('fieldset')].map(group => {
      const fields = [...group.querySelectorAll('input')];
      const valid = fields.every(field => field.validity.valid);
      const [monthly, extras, setup] = fields.map(field => Math.round(field.valueAsNumber * 100));
      const total = valid ? 3 * (monthly + extras) + setup : null;
      group.querySelector('[data-quote-total]').textContent = valid ? cad(total) : '—';
      return total;
    });
    panel.querySelector('[role=status]').textContent = inputs.some(field => !field.validity.valid && (!field.validity.valueMissing || field.validity.badInput))
      ? 'Use amounts from 0 to 99,999,999 with up to two decimal places.'
      : a === null || b === null ? 'Fill in both quotes to see the difference. Use 0 for fees that don’t apply.'
      : a === b ? 'Both quotes have the same three-month cost.'
      : 'Quote ' + (a < b ? 'A' : 'B') + ' costs ' + cad(Math.abs(a - b)) + ' less over three months.';
  };
  panel.addEventListener('input', update);
  panel.querySelector('button').addEventListener('click', () => {
    inputs.forEach(field => { field.value = field.defaultValue; });
    update();
  });
  update();
  panel.hidden = false;
})();
