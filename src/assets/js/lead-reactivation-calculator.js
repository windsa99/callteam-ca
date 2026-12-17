(function () {
  'use strict';
  // The same pure model runs in the browser and in the unit tests.
  function estimate({leads, reach, book, attend, budget}) {
    if (![leads, reach, book, attend, budget].every(Number.isFinite) ||
        !Number.isInteger(leads) || leads < 0 || leads > 1e8 ||
        [reach, book, attend].some(n => n < 0 || n > 100) || budget < 0 || budget > 1e8) return null;
    const reached = leads * reach / 100;
    const booked = reached * book / 100;
    const held = booked * attend / 100;
    return {reached, booked, held, cost: held > 0 ? budget / held : null};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = estimate;
  if (typeof document === 'undefined') return;
  const root = document.querySelector('[data-reactivation-calculator]');
  if (!root) return;
  const find = selector => root.querySelector(selector);
  const fields = [...root.querySelectorAll('input')];
  const currency = find('[name="currency"]');
  const output = find('[data-lr-output]');
  const error = find('[data-lr-error]');
  const number = n => n > 0 && n < 0.01 ? '<0.01' : n.toLocaleString('en-CA', {maximumFractionDigits: 2});
  const update = () => {
    const invalid = fields.find(field => !field.validity.valid || !Number.isFinite(field.valueAsNumber));
    fields.forEach(field => field.setAttribute('aria-invalid', String(!field.validity.valid || !Number.isFinite(field.valueAsNumber))));
    const values = Object.fromEntries(fields.map(field => [field.name, field.valueAsNumber]));
    const result = invalid ? null : estimate(values);
    output.hidden = !result;
    error.hidden = !!result;
    if (!result) {
      error.textContent = 'Check your entries: use whole lead counts, 0–100% rates and a non-negative budget. All fields are required.';
      return;
    }
    error.textContent = '';
    const prefix = currency.value === 'CAD' ? 'C$' : 'US$';
    find('[data-lr-held]').textContent = number(result.held);
    find('[data-lr-reached]').textContent = number(result.reached);
    find('[data-lr-booked]').textContent = number(result.booked);
    find('[data-lr-cost]').textContent = result.cost === null ? 'Not available' : prefix + number(result.cost);
  };
  fields.forEach(field => field.addEventListener('input', update));
  currency.addEventListener('change', update);
  find('[data-lr-reset]').addEventListener('click', () => {
    fields.forEach(field => { field.value = field.defaultValue; });
    currency.selectedIndex = 0;
    update();
  });
  update();
})();
