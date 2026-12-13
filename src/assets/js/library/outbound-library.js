// The hub has a quick search at the top and a filterable catalogue below.
// Both read the same server-rendered links. No search text leaves the page.
(function () {
  'use strict';
  const root = document.querySelector('.outbound-library-home');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const finder = get('#library-finder');
  const grid = get('.library-resource-grid');
  const filters = Array.from(finder.querySelectorAll('[data-library-filter]'));
  const input = get('[data-library-search]');
  const form = get('[data-library-search-jump]');
  const topInput = form.querySelector('input');
  const panel = get('#library-results');
  const matches = get('[data-hub-matches]');
  const more = get('[data-hub-more]');
  const showAll = get('[data-library-more]');
  const words = new Map(Object.entries({
    calling: 'call', calls: 'call', scripts: 'script', meetings: 'meeting', calculators: 'calculator',
    dialers: 'dialer', dials: 'dial', lists: 'list', tools: 'tool', studies: 'study', guides: 'guide',
    proposals: 'proposal', rates: 'rate', creating: 'build', create: 'build', bookings: 'booking',
    booked: 'book', examples: 'example', benchmarks: 'benchmark', objections: 'objection'
  }));
  const stop = new Set('does a the i to for and in my of how do what is our an can'.split(' '));
  function normalize(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/(\d),(?=\d)/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim().split(/ +/)
      .filter(word => word && !stop.has(word)).map(word => words.get(word) || word).join(' ');
  }

  const records = Array.from(grid.querySelectorAll('[data-library-card]'), card => {
    const link = card.querySelector('h3 a');
    const { kind, track, search } = card.dataset;
    const title = link.textContent;
    const full = normalize([title, kind, search, card.querySelector('p').textContent,
      card.querySelector('.library-card-top span').textContent].join(' '));
    return { card, kind, track, link, title, key: normalize(title), full };
  });
  // Index the featured links in place. Reuse a card in the directory only when it is requested.
  const indexed = new Set(records.map(entry => entry.link.pathname));
  for (const link of root.querySelectorAll('[data-hub-route]')) {
    if (indexed.has(link.pathname)) continue;
    const title = link.querySelector('h3').textContent;
    const kind = link.dataset.hubRoute;
    const track = kind === 'Research' ? 'research' : 'resources';
    const full = normalize([title, kind, link.dataset.search, link.querySelector('p').textContent,
      link.querySelector('span').textContent].join(' '));
    records.push({ link, title, kind, track, key: normalize(title), full });
    indexed.add(link.pathname);
  }
  function directoryCard(entry) {
    if (!entry.card) {
      entry.card = entry.link.cloneNode(true);
      entry.card.removeAttribute('id');
      entry.card.removeAttribute('data-hub-route');
      entry.card.dataset.libraryCard = '';
      entry.card.dataset.track = entry.track;
    }
    return entry.card;
  }
  const toolPaths = new Set(records.filter(r => r.track === 'tools').map(r => r.link.pathname));
  function find(value, filter = 'all') {
    const items = filter === 'all' ? records : records.filter(x => x.track === filter);
    if (!value.trim()) return items;
    const phrase = normalize(value);
    if (!phrase) return [];
    if (/^(b2b )?((cold (call )?|sales ))?script$/.test(phrase)) return items.filter(x => x.track === 'scripts');
    if (/^(free )?(b2b )?(sales )?tool$/.test(phrase)) return items.filter(x => x.track === 'tools');
    const terms = phrase.split(' ');
    // Prefer exact titles, then phrase matches, before general description matches.
    const score = x => (x.key === phrase ? 1000 : 0) + (x.key.includes(phrase) ? 100 : 0) +
      (x.full.includes(phrase) ? 30 : 0) + terms.filter(t => x.key.includes(t)).length * 4 +
      (x.track === 'research' && /^\d+$/.test(phrase) ? 5 : x.track === 'tools' ? 1 : 0);
    return items.filter(x => terms.every(t => x.full.includes(t)))
      .map(item => ({ item, score: score(item) })).sort((a, b) => b.score - a.score).map(x => x.item);
  }

  function track(action) {
    if (typeof window.clarity === 'function') window.clarity('event', 'library_' + action);
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.closest('#library-results')) track('result_open');
    if (toolPaths.has(link.pathname)) track('tool_' + link.pathname.split('/')[1].replace(/-/g, '_'));
    if (link.dataset.hubAction && link.dataset.hubAction !== 'tool') track(link.dataset.hubAction);
  });

  let filter = 'all';
  let expanded = false;
  function updateDirectory() {
    const rows = find(input.value, filter);
    const size = expanded ? rows.length : Math.min(Number(finder.dataset.limit), rows.length);
    const visible = new Set(rows.slice(0, size));
    // Preserve the full list of HTML links even when filtered.
    records.forEach(entry => { if (entry.card) entry.card.hidden = !visible.has(entry); });
    grid.prepend(...rows.slice(0, size).map(directoryCard));
    get('[data-library-count]').textContent = 'Showing ' + size + ' of ' + rows.length +
      (rows.length === 1 ? ' resource' : ' resources');
    get('[data-library-empty]').hidden = !!rows.length;
    showAll.hidden = size >= rows.length;
    showAll.textContent = 'Show all ' + rows.length + ' resources';
  }
  function select(value) {
    expanded = false;
    filter = value;
    filters.forEach(button => {
      const active = button.dataset.libraryFilter === value;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updateDirectory();
  }
  input.addEventListener('input', () => { expanded = false; updateDirectory(); });
  filters.forEach(button => button.addEventListener('click', () => select(button.dataset.libraryFilter)));
  showAll.addEventListener('click', () => { expanded = true; updateDirectory(); });

  let results = [];
  function appendResults(amount) {
    const start = matches.childElementCount;
    for (const entry of results.slice(start, start + amount)) {
      const link = document.createElement('a');
      const tag = document.createElement('small');
      tag.textContent = entry.kind;
      link.href = entry.link.getAttribute('href');
      link.append(tag, entry.title);
      matches.append(link);
    }
    more.hidden = matches.childElementCount >= results.length;
  }
  function quickSearch() {
    panel.hidden = !topInput.value.trim();
    root.classList.toggle('hub-searching', !panel.hidden);
    matches.replaceChildren();
    if (panel.hidden) return;
    results = find(topInput.value);
    get('#hub-result-count').textContent = results.length + (results.length === 1 ? ' result' : ' results');
    appendResults(6);
    if (!results.length) {
      matches.textContent = 'Try a shorter phrase, a buyer or an industry. Clear your search to see all eight tools.';
    }
  }
  topInput.addEventListener('input', quickSearch);
  more.addEventListener('click', () => {
    const start = matches.childElementCount;
    appendResults(12);
    matches.children[start].focus({ preventScroll: true });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    quickSearch();
    if (panel.hidden) {
      input.value = '';
      select('all');
      finder.scrollIntoView();
      input.focus({ preventScroll: true });
      return;
    }
    track(results.length ? 'search' : 'search_empty');
    topInput.blur();
    form.scrollIntoView({ block: 'start' });
    const first = matches.querySelector('a') || get('[data-hub-reset]');
    first.focus({ preventScroll: true });
  });
  function reset() {
    topInput.value = '';
    quickSearch();
    topInput.focus({ preventScroll: true });
    get('#library-search').scrollIntoView();
  }
  get('[data-hub-reset]').addEventListener('click', reset);
  topInput.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) reset(); });
  updateDirectory();
  quickSearch();
})();
