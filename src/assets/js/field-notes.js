(() => {
  'use strict';
  // Write only the visible example or selected reply to the clipboard.
  const clearCopy = button => {
    const feedback = button.nextElementSibling;
    feedback.textContent = '';
    button.classList.remove('fn-done');
  };
  for (const button of document.querySelectorAll('button[data-copy]')) {
    const source = document.getElementById(button.dataset.copy);
    if (!source) continue;
    button.hidden = false;
    let timeout;
    button.addEventListener('click', async () => {
      clearTimeout(timeout);
      const value = source.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        if (source.textContent.trim() !== value) return;
        button.nextElementSibling.textContent = 'Copied';
        button.classList.add('fn-done');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.nextElementSibling.textContent = 'Text selected. Use Copy.';
      }
      timeout = setTimeout(() => clearCopy(button), 3200);
    });
  }

  const math = document.querySelector('.fn-math');
  if (math) {
    const fields = [...math.querySelectorAll('input')];
    const total = math.querySelector('output');
    const line = math.querySelector('#fn-proposal');
    const button = math.querySelector('button');
    const num = val => val.toLocaleString('en-US', { maximumFractionDigits: 2 });
    const money = val => 'US$' + num(val);
    const recalculate = () => {
      clearCopy(button);
      let valid = true;
      for (const input of fields) {
        const ok = input.value.trim() !== '' && input.validity.valid && Number.isFinite(input.valueAsNumber);
        input.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
      }
      line.hidden = button.hidden = !valid;
      if (!valid) {
        total.textContent = 'Enter hours and rate from 0 to 100,000 with up to two decimals, and 1 to 120 whole months.';
        line.textContent = '';
        return;
      }
      const [hours, rate, months] = fields.map(input => input.valueAsNumber);
      const effort = Math.round(hours * 100) * months;
      const cost = Math.round(effort * Math.round(rate * 100) / 100) / 100;
      const duration = months === 1 ? 'one month' : (months === 6 ? 'six months' : months + ' months');
      total.textContent = num(hours) + ' × ' + money(rate) + ' × ' + months + ' = ' + money(cost);
      line.textContent = 'Over ' + duration + ', the current process would use ' + num(effort / 100) +
        (effort === 100 ? ' hour' : ' hours') + ' of staff time worth ' + money(cost) +
        (effort === 0 ? '.' : effort === 100 ? '. Could we free up that hour?' : '. How many of those hours could we free up?');
    };
    fields.forEach(input => { input.disabled = false; input.addEventListener('input', recalculate); });
    recalculate();
  }

  const directory = document.querySelector('.fn-directory [data-resource-finder]');
  if (!directory) return;
  const normal = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/(\d),(?=\d)/g,'$1').replace(/[^a-z0-9]+/g, ' ').trim()
    .split(/ +/).map(word => ({__proto__:null, calls:'call', calling:'call', scripts:'script', leads:'lead', meetings:'meeting',
      buyers:'buyer', industries:'industry', lists:'list', companies:'company', appointments:'appointment'})[word] || word).join(' ');
  const input = directory.querySelector('input');
  const filters = [...directory.querySelectorAll('[data-library-filter]')];
  const more = directory.querySelector('[data-library-more]');
  const reset = directory.querySelector('[data-fn-clear]');
  const grid = directory.querySelector('.library-resource-grid');
  const count = directory.querySelector('[data-library-count]');
  const empty = directory.querySelector('[data-library-empty]');
  const cards = [...grid.querySelectorAll('[data-library-card]')].map(card => {
    const linked = document.querySelector('.fn-market a[href="' + card.querySelector('h3 a').getAttribute('href') + '"]');
    const sample = linked ? linked.closest('.fn-market').querySelector('blockquote').textContent + ' cold call script' : '';
    return { card, group: card.dataset.group, title: normal(card.querySelector('h3').textContent),
      terms: normal([card.dataset.search, card.dataset.fnAlias, sample, card.dataset.group].join(' ')) };
  });
  let group = 'all', expanded = false;
  function update() {
    const phrase = normal(input.value);
    const terms = phrase.split(' ').filter(term => term && !['to','a','and','in','for','the','of','how'].includes(term));
    const found = cards.filter(x => (group === 'all' || x.group === group) &&
      terms.every(term => term.length < 3 ? x.terms.split(' ').includes(term) : x.terms.includes(term)));
    if (phrase) {
      const score = x => (x.title.includes(phrase) ? 10 : 0) + terms.filter(term => x.title.includes(term)).length;
      found.sort((a, b) => score(b) - score(a));
    }
    const size = expanded || phrase ? found.length : Math.min(found.length, Number(directory.dataset.limit));
    const visible = found.slice(0,size);
    cards.forEach(item => { item.card.hidden = !visible.includes(item); });
    if (phrase) grid.prepend(...visible.map(item => item.card));
    else grid.append(...cards.map(item => item.card));
    count.textContent = 'Showing ' + size + ' of ' + found.length + (found.length === 1 ? ' guide' : ' guides');
    empty.hidden = found.length !== 0;
    more.hidden = size === found.length;
    more.textContent = 'Show all ' + found.length + ' guides';
    reset.hidden = !(input.value || group !== 'all' || expanded);
    filters.forEach(btn => {
      const active = btn.dataset.libraryFilter === group;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-pressed',String(active));
    });
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    group = btn.dataset.libraryFilter;
    expanded = false;
    update();
  }));
  input.addEventListener('input', () => { expanded = false; update(); });
  more.addEventListener('click', () => {
    expanded = true;
    update();
    const firstNew = grid.children[Number(directory.dataset.limit)];
    if (firstNew) firstNew.querySelector('a').focus({preventScroll:true});
  });
  reset.addEventListener('click', () => { group = 'all'; expanded = false; input.value = ''; update(); input.focus(); });
  update();
})();
