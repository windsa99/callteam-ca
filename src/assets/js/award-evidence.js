(() => {
  const hub = document.querySelector('main.ar');
  if (!hub) return;
  function event(name, key) {
    if (typeof window.clarity !== 'function') return;
    window.clarity('set', 'award_record', key);
    window.clarity('event', name);
  }
  const status = document.getElementById('ar-status');
  hub.querySelectorAll('[data-ref]').forEach(button => {
    button.hidden = false;
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const label = button.querySelector('span');
    const id = panel.id.slice(5);
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(button.dataset.ref);
        label.textContent = 'Copied';
        panel.hidden = true;
        status.textContent = 'Citation copied to the clipboard.';
        event('ct_award_citation_copy', id);
        timer = setTimeout(() => {label.textContent = 'Copy citation';status.textContent = '';}, 2000);
      } catch {
        panel.hidden = false;
        const field = panel.querySelector('textarea');
        field.focus();
        field.select();
        status.textContent = 'Citation selected. Use the copy command on your device.';
      }
    });
  });
  hub.addEventListener('click', e => {
    const a=e.target.closest('a');
    if (!a) return;
    if (a.dataset.verify) event('ct_award_issuer_visit',a.dataset.verify);
    else if (a.pathname.startsWith('/case-studies/')) event('ct_award_results_visit',a.pathname);
    else if (a.pathname==='/b2b-appointment-setting-quote/') event('ct_award_hub_quote',new URL(a.href).searchParams.get('via'));
  });
})();
