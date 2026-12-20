(() => {
  const hub = document.getElementById('ct-research');
  const gallery = document.getElementById('research-charts');
  if (!hub || !gallery) return;
  const status = hub.querySelector('#rh-copy-status');
  const permalink = id => new URL('#' + id, document.querySelector('link[rel="canonical"]').href).href;
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !gallery.contains(target)) return;
    gallery.open = true;
    target.scrollIntoView({block: 'start'});
  }
  window.addEventListener('hashchange', reveal);
  for (const a of hub.querySelectorAll('a[href="#research-charts"], a[href^="#figure-"]')) {
    a.addEventListener('click', () => {
      gallery.open = true;
      if (a.hash === location.hash) reveal();
    });
  }
  reveal();
  let last;
  for (const control of hub.querySelectorAll('[data-rf-action]')) {
    const {rfAction, rfId, rfLabel, rfSource} = control.dataset;
    const url = permalink(rfId);
    const isLink = rfAction === 'link';
    const title = control.closest('article,figure').querySelector('h3').textContent;
    const normal = isLink ? 'Copy link' : 'Copy citation';
    const reference = isLink ? url : 'CallTeam Research (2026). ' + rfLabel + '. ' + url + ' · ' + rfSource;
    if (isLink) {
      control.textContent = normal;
      control.setAttribute('aria-label', 'Copy link to ' + title);
    }
    control.hidden = false;
    control.addEventListener('click', async event => {
      if (isLink && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
      event.preventDefault();
      hub.querySelector('.rf-manual')?.remove();
      if (status) status.textContent = '';
      const token = last = {};
      try {
        await navigator.clipboard.writeText(reference);
        if (last !== token) return;
        control.textContent = 'Copied';
        control.dataset.done = '';
        if (status) status.textContent = (isLink ? 'Link' : 'Citation') + ' copied for ' + title;
        setTimeout(() => {control.textContent = normal; delete control.dataset.done;}, 2000);
      } catch {
        if (last !== token) return;
        const label = document.createElement('label');
        label.className = 'rf-manual';
        label.textContent = 'Select Copy on your device.';
        const box = document.createElement('textarea');
        box.readOnly = true;
        box.value = reference;
        box.rows = isLink ? 2 : 5;
        label.append(box);
        control.parentElement.append(label);
        box.focus();
        box.select();
        if (status) status.textContent = 'Text selected for copying.';
      }
    });
  }
})();
