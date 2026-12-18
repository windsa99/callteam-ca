(() => {
  const form = document.getElementById('quote-intake');
  if (!form) return;

  // Only pass published page labels to Formspree. Never copy user input or a referrer URL.
  const sources = JSON.parse(document.getElementById('quote-sources').textContent);
  const via = new URLSearchParams(window.location.search).get('via');
  const origin = sources.find(item => item.id === via);
  if (origin) {
    form.elements.namedItem('quote_source').value = origin.name;
    form.elements.namedItem('quote_source_page').value = origin.path;
    form.elements.namedItem('quote_placement').value = origin.placement;
  }

  // Partner references carry a random code only. Never copy arbitrary query text.
  const partner = new URLSearchParams(location.search).get('ctref');
  if (origin?.id.startsWith('partner-') && /^ct-[a-f0-9]{12}$/.test(partner || '')) {
    const ref = document.createElement('input');
    ref.type = 'hidden'; ref.name = 'partner_reference'; ref.value = partner;
    form.appendChild(ref);
  }
  const market = document.getElementById('quote-market');
  const buyer = document.getElementById('quote-buyer');
  const list = document.getElementById('quote-list');
  const scopeFields = [market, buyer, list];
  const previewButton = document.getElementById('quote-preview-button');
  const defaultScope = document.getElementById('quote-scope-default');
  const scope = document.getElementById('quote-scope-result');
  const scopeBuyer = document.getElementById('quote-scope-buyer');
  const scopeList = document.getElementById('quote-scope-list');
  const scopePrice = document.getElementById('quote-scope-price');

  const listWork = {
    'Ready to use': 'Review your list for fit and exclusions, then plan calls around the accounts you already have.',
    'Needs enrichment': 'Review the accounts you have. Identify missing roles, direct numbers and other gaps to fill before calling.',
    'Needs research': 'Define your target accounts and roles, then scope new prospect research and validation.'
  };

  function showScope() {
    const singleCoreMarket = market.value === 'United States' || market.value === 'Canada';
    scopeBuyer.textContent = `${buyer.value.trim()} · ${market.value}`;
    scopeList.textContent = listWork[list.value];
    const startingFee = market.value === 'Canada' ? form.dataset.canadaFee : form.dataset.startingFee;
    scopePrice.textContent = list.value === 'Ready to use' && singleCoreMarket
      ? `Starts at ${startingFee} per month for a campaign-ready team. Your written quote confirms the final scope and billing currency.`
      : 'We’ll price your list work and market coverage in the written quote and confirm the billing currency.';
    defaultScope.hidden = true;
    scope.hidden = false;
  }

  previewButton.hidden = false;
  previewButton.addEventListener('click', () => {
    if (!scopeFields.every(field => field.reportValidity())) return;
    showScope();
    scope.focus();
  });

  for (const field of scopeFields) {
    field.addEventListener('input', () => {
      if (scope.hidden) return;
      if (scopeFields.every(input => input.validity.valid)) {
        showScope();
      } else {
        scope.hidden = true;
        defaultScope.hidden = false;
      }
    });
  }
})();
