// All estimates are computed from the published totals at build time.
(() => {
  const group = document.querySelector('.mb-targets');
  if (!group) return;
  const panel = group.closest('.mb-plan');
  const choices = [...group.querySelectorAll('button')];
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!choices.includes(button)) return;
    for (const choice of choices) choice.setAttribute('aria-pressed',String(choice === button));
    const goal = button.textContent.trim();
    panel.querySelector('[data-estimate]').textContent = button.dataset.total;
    panel.querySelector('[data-goal]').textContent = goal + (goal === '1' ? ' booking' : ' bookings');
    panel.querySelector('[data-day]').textContent = button.dataset.daily;
  });
  group.hidden = false;
})();
