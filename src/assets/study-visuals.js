// Only the matching Datawrapper frame may resize itself.
(() => {
  window.addEventListener('message', event => {
    if (event.origin !== 'https://datawrapper.dwcdn.net') return;
    const sizes = event.data && event.data['datawrapper-height'];
    if (!sizes || typeof sizes !== 'object') return;
    for (const frame of document.querySelectorAll('iframe[data-study-chart]')) {
      if (event.source !== frame.contentWindow) continue;
      const height = Number(sizes[frame.dataset.studyChart]);
      if (Number.isFinite(height) && height >= 100 && height <= 3000) {
        frame.style.height = Math.ceil(height) + 'px';
      }
    }
  });
})();
