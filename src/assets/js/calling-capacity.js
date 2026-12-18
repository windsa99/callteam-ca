(() => {
  const planner = document.querySelector('#calling-capacity');
  if (!planner) return;
  const fields = Array.from(planner.querySelectorAll('input'));
  const result = planner.querySelector('output');
  const reset = planner.querySelector('button');
  const fmt = value => value.toLocaleString('en-US');
  function update() {
    const invalid = fields.find(field => !field.validity.valid);
    for (const field of fields) field.setAttribute('aria-invalid',String(!field.validity.valid));
    if (invalid) {
      result.textContent = invalid.labels[0].textContent.trim() + ' must be a whole number from 1 to ' + fmt(Number(invalid.max)) + '.';
      return;
    }
    const [contacts, attempts, days] = fields.map(field => field.valueAsNumber);
    const total = contacts * attempts;
    result.textContent = 'Up to ' + fmt(total) + (total === 1 ? ' call' : ' calls') + ' · ' + fmt(Math.ceil(total/days)) + ' per day';
  }
  planner.addEventListener('input',update);
  reset.hidden = false;
  reset.addEventListener('click', () => {
    for (const field of fields) field.value = field.defaultValue;
    update();
  });
  update();
  const copy = document.getElementById('copy-calling-study');
  if (!copy || !navigator.clipboard) return;
  copy.hidden = false;
  copy.addEventListener('click',async () => {
    const note = copy.nextElementSibling;
    try {
      await navigator.clipboard.writeText(document.querySelector('.ct-reference .cp-cite').textContent);
      note.textContent = ' Copied';
    } catch {
      note.textContent = ' Select and copy the citation above.';
    }
  });
})();
