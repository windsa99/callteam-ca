/* Used by Eleventy for the worked example and by the browser for custom budgets. */
(function () {
  function estimate(monthlyUsd, extras, extrasCurrency, cadPerUsd, held) {
    const recurringUsd = Math.round(monthlyUsd * 100) * 3;
    const extrasCents = Math.round(extras * 100);
    const feesInUsd = extrasCurrency === 'USD';
    const cadCents = feesInUsd
      ? Math.round((recurringUsd + extrasCents) * cadPerUsd)
      : Math.round(recurringUsd * cadPerUsd) + extrasCents;
    const usdCents = recurringUsd + (feesInUsd ? extrasCents : Math.round(extrasCents / cadPerUsd));
    return {
      cad: cadCents / 100,
      usd: usdCents / 100,
      perMeeting: held > 0 ? Math.round(cadCents / held) / 100 : null
    };
  }

  const dollars = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  function money(value, currency) {
    return (currency === 'USD' ? 'US$' : 'CA$') + dollars.format(value);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { estimate, money };
    return;
  }

  const planner = document.getElementById('canadian-budget-planner');
  if (!planner) return;
  const fields = planner.querySelector('fieldset');
  const { monthly, extras, currency, rate, held } = fields.elements;
  const total = planner.querySelector('[data-total]');
  const equivalent = planner.querySelector('[data-equivalent]');
  const unitCost = planner.querySelector('[data-unit-cost]');
  const unitNote = planner.querySelector('[data-unit-note]');
  const controls = [monthly, extras, rate, held];

  function update() {
    for (const input of controls) {
      const invalid = !input.validity.valid;
      input.setAttribute('aria-invalid', String(invalid));
      document.getElementById(input.getAttribute('aria-describedby')).hidden = !invalid;
    }
    const validFees = [monthly, extras, rate].every(input => input.validity.valid);
    if (!validFees) {
      total.textContent = '—';
      equivalent.textContent = 'Check the highlighted amounts.';
      unitCost.textContent = '—';
      unitNote.textContent = '';
      return;
    }
    const meetings = held.validity.valid ? held.valueAsNumber : null;
    const result = estimate(monthly.valueAsNumber, extras.valueAsNumber, currency.value, rate.valueAsNumber, meetings);
    total.textContent = money(result.cad, 'CAD');
    equivalent.textContent = money(result.usd, 'USD') + ' equivalent';
    unitCost.textContent = result.perMeeting === null ? '—' : money(result.perMeeting, 'CAD');
    unitNote.textContent = meetings === 0 ? 'With zero held meetings, there is no per-meeting cost to calculate.'
      : meetings === null ? 'Enter a whole number of held meetings.'
      : 'Based on ' + meetings + (meetings === 1 ? ' held meeting.' : ' held meetings.');
  }

  fields.addEventListener('input', update);
  fields.addEventListener('change', update);
  fields.querySelector('button').addEventListener('click', () => {
    for (const input of controls) input.value = input.defaultValue;
    currency.selectedIndex = 0;
    update();
  });
  update();
  fields.hidden = false;
})();
