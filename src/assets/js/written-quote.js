(() => {
  const panel = document.querySelector('[data-quote-panel]');
  if (!panel || window.CALLTEAM_LOCAL_PREVIEW) return;
  const quote = panel.querySelector('.ctw-primary');
  // Clarity receives event names only. Form receipts are the record of submissions.
  const track = event => {
    if (typeof window.clarity === 'function') window.clarity('event', 'written_quote_' + event);
  };
  quote.addEventListener('click', () => track('clicked'));
  quote.addEventListener('auxclick', e => { if (e.button === 1) track('clicked'); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.intersectionRatio >= .5)) {
        observer.disconnect();
        track('viewed');
      }
    }, {threshold:.5});
    observer.observe(quote);
  }
})();
