(() => {
  'use strict';
  const root = document.getElementById('case-results');
  if (!root) return;
  const controls = root.querySelector('#cr-filters');
  const filters = [...controls.querySelectorAll('select')];
  const rows = [...root.querySelectorAll('#cr-body tr')];
  const empty = root.querySelector('.cr-empty');
  const total = root.querySelector('#cr-count');
  const reset = controls.querySelector('.cr-reset');
  const dialog = root.querySelector('#cr-dialog');
  const citation = dialog.querySelector('textarea');
  const message = dialog.querySelector('#cr-message');
  function matches(row, except) {
    return filters.every(f => f === except || !f.value || row.dataset[f.name].split(' ').includes(f.value));
  }
  function update() {
    // Keep each menu open to alternatives that fit the other two selections.
    for (const filter of filters) {
      const available = new Set(rows.filter(row => matches(row, filter))
        .flatMap(row => row.dataset[filter.name].split(' ')));
      for (const option of filter.options) {
        option.disabled = !!option.value && !available.has(option.value);
      }
    }
    let count = 0;
    for (const row of rows) {
      const match = matches(row);
      row.hidden = !match;
      if (match) count++;
    }
    total.textContent = count + ' of ' + rows.length + ' case studies';
    root.querySelector('#cr-table').hidden = count === 0;
    empty.hidden = count !== 0;
    reset.disabled = !filters.some(f => f.value);
  }
  function clear(event) {
    event.preventDefault();
    for (const filter of filters) filter.value = '';
    update();
    filters[0].focus({preventScroll:true});
  }
  controls.addEventListener('change',update);
  reset.addEventListener('click',clear);
  empty.querySelector('button').addEventListener('click',clear);
  window.addEventListener('pageshow',update);
  controls.hidden = false;
  update();
  if (!dialog.showModal) return;
  dialog.querySelector('.cr-close').addEventListener('click',() => dialog.close());
  for (const cell of root.querySelectorAll('.cr-js')) cell.hidden = false;
  for (const button of root.querySelectorAll('.cr-cite')) {
    button.addEventListener('click',() => {
      const link = button.closest('tr').querySelector('a');
      dialog.querySelector('h2').textContent = link.textContent.trim();
      dialog.querySelector('a').href = link.href;
      citation.value = button.dataset.citation;
      message.textContent = '';
      dialog.showModal();
    });
  }
  dialog.querySelector('#cr-copy').addEventListener('click',async () => {
    try {
      await navigator.clipboard.writeText(citation.value);
      message.textContent = 'Citation and source link copied.';
    } catch {
      citation.focus();
      citation.select();
      message.textContent = 'Text selected. Use Copy on your device.';
    }
  });
  dialog.addEventListener('click',e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
})();
