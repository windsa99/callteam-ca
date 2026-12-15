(() => {
  const section = document.querySelector('#ct-research #cite');
  const template = section?.querySelector('#rh-copy-control');
  const status = section?.querySelector('#rh-copy-status');
  if (!template || !status) return;

  let previousLabel;
  let reset;
  // Use the visible citation and its permanent DOI link, never the download URL.
  for (const row of section.querySelectorAll('.rh-citations dd, .rh-report')) {
    const source = row.querySelector('p');
    const title = source?.querySelector('cite')?.textContent.trim();
    const link = source?.querySelector('a[href^="https://doi.org/"]');
    if (!title || !link) continue;
    const text = source.cloneNode(true);
    text.querySelector('a').replaceWith(link.href);
    const citation = text.textContent.trim().replace(/\.$/, '').replace(/\s+/g, ' ');
    const controls = row.querySelector('.rh-links') || row;
    const button = template.content.querySelector('button').cloneNode(true);
    const label = button.querySelector('span');
    button.setAttribute('aria-label', 'Copy citation for ' + title);
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      if (previousLabel) previousLabel.textContent = 'Copy citation';
      previousLabel = label;
      status.textContent = '';
      section.querySelector('.rh-manual')?.remove();
      try {
        await navigator.clipboard.writeText(citation);
        if (previousLabel !== label) return;
        label.textContent = 'Copied';
        status.textContent = 'Citation copied for ' + title;
        reset = setTimeout(() => { label.textContent = 'Copy citation'; }, 2300);
      } catch {
        if (previousLabel !== label) return;
        // Keep the full DOI available when the browser blocks clipboard access.
        label.textContent = 'Copy citation';
        const manual = document.createElement('label');
        manual.className = 'rh-manual';
        manual.textContent = 'Use Copy on your device to copy the selected citation.';
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.rows = 4;
        field.value = citation;
        manual.append(field);
        controls.append(manual);
        field.focus();
        field.select();
        status.textContent = 'Citation selected. Use Copy on your device.';
      }
    });
    controls.append(button);
  }
})();
