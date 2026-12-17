(() => {
  'use strict';
  const page = document.querySelector('.exkit');
  if (!page) return;
  const event = name => { if (typeof window.clarity === 'function') window.clarity('event', name); };
  const copy = async (button, value, name) => {
    const previous = button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Copied';
      page.querySelector('#exkit-copy-status').textContent = 'Copied to clipboard.';
      event(name);
    } catch (_) {
      button.textContent = 'Select and copy the text';
      page.querySelector('#exkit-copy-status').textContent = 'Clipboard unavailable. Select the script or use the page address to copy manually.';
    } finally {
      setTimeout(() => { button.textContent = previous; }, 2200);
    }
  };
  page.querySelectorAll('[data-kit-copy]').forEach(button => {
    const target = document.getElementById(button.dataset.kitCopy);
    if (!target || !navigator.clipboard) return;
    button.hidden = false;
    button.addEventListener('click', () => copy(button, target.textContent.trim(), 'exhibitor_kit_script_copy'));
  });
  page.querySelectorAll('[data-kit-download]').forEach(anchor => {
    anchor.addEventListener('click', () => event('exhibitor_kit_download_' + anchor.dataset.kitDownload));
  });
  const share = page.querySelector('[data-kit-share]');
  if (share && navigator.clipboard) {
    share.hidden = false;
    share.addEventListener('click', () => copy(share, 'https://www.callteam.ca/resources/trade-show-exhibitor-kit/', 'exhibitor_kit_share_copy'));
  }
})();
