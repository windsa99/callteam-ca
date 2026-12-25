// Keep the research citation usable without the old meeting estimator.
(() => {
  const panel = document.querySelector('#campaign-research');
  const button = panel?.querySelector('[data-copy-ref]');
  if (!button) return;
  const reference = panel.querySelector('.cp-cite');
  const status = panel.querySelector('.cp-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(panel.querySelector('.wave-finding').textContent + ' ' + reference.textContent);
      status.textContent = ' Citation copied.';
    } catch {
      reference.hidden = false;
      status.textContent = ' Select the citation above to copy it.';
    }
  });
})();
