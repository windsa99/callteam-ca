(() => {
  const toggle = document.querySelector('.ct-rail-toggle');
  if (!toggle) return;
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
})();
