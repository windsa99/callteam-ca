(() => {
  if (window.CALLTEAM_LOCAL_PREVIEW) return;
  const links = document.querySelectorAll('a[href^="/b2b-appointment-setting-quote/?via="]');
  if (!links.length) return;
  // Keep the existing event names. Page and placement are included in the form receipt.
  const track = event => {
    if (typeof window.clarity === 'function') window.clarity('event', 'written_quote_' + event);
  };
  const seen = new WeakSet();
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < 0.5 || seen.has(target)) continue;
      seen.add(target);
      observer.unobserve(target);
      track('viewed');
    }
  }, { threshold: 0.5 }) : null;
  for (const link of links) {
    link.addEventListener('click', () => track('clicked'));
    link.addEventListener('auxclick', e => { if (e.button === 1) track('clicked'); });
    if (observer) observer.observe(link);
  }
})();
