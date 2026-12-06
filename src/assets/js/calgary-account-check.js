(() => {
  const site = document.getElementById('cgy-site');
  const buyer = document.getElementById('cgy-buyer');
  const result = document.getElementById('cgy-result');
  if (!site || !buyer || !result) return;

  const nextSteps = {
    site: 'Call the local decision-maker. Ask how they choose a supplier and what would make a meeting worth their time.',
    head: 'Ask the site for the head-office contact who approves suppliers. Call that person with the local need in hand.',
    unknown: 'Make a short routing call. Ask who last approved a supplier for this worksite before pitching the offer.'
  };

  function update() {
    let next = 'Choose both answers to see the next step.';
    if (site.value === 'no') {
      next = 'Leave this worksite off the list. Look for a branch your team can serve.';
    } else if (site.value === 'unknown') {
      next = 'Confirm the worksite address and your service radius before assigning the account to a caller.';
    } else if (site.value === 'yes' && buyer.value) {
      next = nextSteps[buyer.value];
    }
    result.textContent = next;
  }

  site.addEventListener('change', update);
  buyer.addEventListener('change', update);
  update();
})();
