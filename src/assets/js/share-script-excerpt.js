(function () {
  var canonical = document.querySelector('link[rel="canonical"]').href;
  function tagged(path, section) {
    var url = new URL(path, canonical);
    url.searchParams.set('utm_source', 'team_share');
    url.searchParams.set('utm_medium', 'referral');
    url.searchParams.set('utm_campaign', 'script_library');
    if (section) url.hash = section;
    return url.href;
  }
  document.querySelectorAll('[data-team-excerpt], [data-team-target]').forEach(function (slot) {
    var article = slot.hasAttribute('data-team-excerpt');
    var source = article ? slot.previousElementSibling : document.querySelector(slot.dataset.teamTarget);
    if (!source || (article && source.tagName !== 'BLOCKQUOTE')) return;
    if (article && !source.id) source.id = 'share-' + slot.dataset.teamExcerpt;
    var anchor = article ? source.id : slot.closest('section[id]')?.id || slot.id;
    if (article && location.hash === '#' + source.id) source.scrollIntoView();
    var label = slot.dataset.teamLabel;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'team-excerpt-button';
    button.textContent = 'Share this ' + label + ' with your team';
    var status = document.createElement('span');
    status.setAttribute('role', 'status');
    var manual = document.createElement('textarea');
    manual.hidden = true;
    manual.readOnly = true;
    manual.rows = 5;
    manual.setAttribute('aria-label', 'Team message to copy');
    slot.classList.add('team-excerpt-actions');
    slot.append(button, status, manual);
    button.addEventListener('click', async function () {
      var text = Array.from(source.querySelectorAll('p'), function (p) { return p.textContent.trim(); }).join('\n\n') || source.textContent.trim();
      if (source.tagName === 'DL') {
        text = Array.from(source.querySelectorAll('dt'), function (speaker) {
          return speaker.textContent + ': ' + speaker.nextElementSibling.textContent.trim();
        }).join('\n');
      }
      var context = article ? document.querySelector('h1').textContent.trim() : slot.dataset.teamBuyer;
      var message = 'For anyone making calls this week:\n\n' + context + '\n' + text +
        '\n\nRead the ' + label + ': ' + tagged(canonical, anchor) +
        '\n\nCheck your own opener: ' + tagged('/cold-call-script-checker/');
      clearTimeout(slot.resetStatus);
      try {
        await navigator.clipboard.writeText(message);
        manual.hidden = true;
        status.textContent = 'Copied. Paste into Slack or Teams.';
        slot.resetStatus = setTimeout(function () { status.textContent = ''; }, 3500);
      } catch {
        manual.value = message;
        manual.hidden = false;
        manual.focus();
        manual.select();
        status.textContent = 'Message selected. Use your device’s Copy command.';
      }
    });
  });
})();
