(function () {
  'use strict';
  var plan = document.getElementById('script-manager');
  if (!plan) return;
  var current;
  var toggle = plan.querySelector('[data-plan-open]');
  var draft = plan.querySelector('textarea');
  var editor = plan.querySelector('#ct-plan-editor');
  var note = plan.querySelector('[data-plan-status]');
  function track(label) {
    if (typeof window.clarity === 'function') window.clarity('event', label);
  }
  document.addEventListener('ct-script-copied', function (e) {
    var btn = e.target;
    if (!btn.matches('button[data-copy-target="full-script"]')) return;
    var host = btn.closest('.script-hero-actions, .script-copy-actions') || btn.parentElement;
    current = btn;
    host.insertAdjacentElement('afterend', plan);
    plan.hidden = false;
    note.textContent = '';
    track('manager_plan_shown');
  });
  function expand(show) {
    editor.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
    note.textContent = '';
  }
  plan.querySelector('[data-plan-close]').addEventListener('click', function () {
    expand(false);
    plan.hidden = true;
    current.focus();
  });
  toggle.addEventListener('click', function () {
    expand(editor.hidden);
    if (!editor.hidden) track('manager_plan_opened');
  });
  draft.addEventListener('input', function () { note.textContent = ''; });
  function selectPlan() {
    draft.focus();
    draft.select();
    note.textContent = 'Text selected. Use Copy on your device.';
  }
  plan.querySelector('[data-plan-copy]').addEventListener('click', function () {
    if (!draft.value.trim()) { note.textContent = 'Enter a message first.'; return; }
    if (!navigator.clipboard || !navigator.clipboard.writeText) return selectPlan();
    navigator.clipboard.writeText(draft.value).then(function () {
      note.textContent = 'Plan copied. Paste it into your message.';
      track('manager_plan_copied');
    }).catch(selectPlan);
  });
  plan.querySelector('[data-plan-email]').addEventListener('click', function () {
    if (!draft.value.trim()) { note.textContent = 'Enter a message first.'; return; }
    var url = 'mailto:?subject=Can%20we%20cover%20these%20calls%3F&body=' + encodeURIComponent(draft.value.replace(/\n/g, '\r\n'));
    if (url.length > 1950) { note.textContent = 'For a longer email, use Copy plan and paste it into your draft.'; return; }
    note.textContent = 'If your email app did not open, use Copy plan.';
    track('manager_email_requested');
    window.location.href = url;
  });
}());
