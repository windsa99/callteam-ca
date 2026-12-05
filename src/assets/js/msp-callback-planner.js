(function () {
  const situations = {
    provider: {
      quote: 'We already have an IT provider.',
      fact: 'An outside provider handles IT.',
      action: 'Find out when they review IT support.',
      question: 'When you last reviewed IT support, what made you keep your provider?',
      follow: 'What would you want to look at first about your current support?'
    },
    contract: {
      quote: 'We’re under contract.',
      fact: 'An IT contract is in place.',
      action: 'Ask about the review window.',
      question: 'When does your team start reviewing the contract before it renews?',
      follow: 'What would you like to settle before the contract comes up for review?'
    },
    internal: {
      quote: 'Our own team handles IT.',
      fact: 'An internal team handles IT.',
      action: 'Check whether the team needs outside help.',
      question: 'When your IT team needs a second pair of hands, what do they usually bring in help for?',
      follow: 'Where could your IT team use outside help, if anywhere?'
    },
    gap: {
      quote: 'After-hours support is a problem.',
      fact: 'The buyer reported a gap in after-hours support.',
      action: 'Find out what happens after hours.',
      question: 'When something goes down after hours, who gets the call and where does it get stuck?',
      follow: 'Has anything changed since we spoke about after-hours coverage?'
    },
    stop: { quote: 'Please don’t call us again.' }
  };

  const monthFormat = new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const dayFormat = new Intl.DateTimeFormat('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  function periodLabel(value, exact) {
    if (!(exact ? /^\d{4}-\d{2}-\d{2}$/ : /^\d{4}-\d{2}$/).test(value)) return '';
    const iso = exact ? value : value + '-01';
    const date = new Date(iso + 'T12:00:00Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== iso) return '';
    return (exact ? dayFormat : monthFormat).format(date);
  }

  function makePlan(situation, agreement, reviewMonth, callback, today) {
    if (situation === 'stop') return {
      action: 'Remove the account from the calling queue.',
      timing: 'Cancel open callbacks and record the stop request in your CRM.',
      opener: '', note: 'Buyer asked us to stop calling. Suppress future calls and cancel scheduled callbacks.'
    };
    const item = situations[situation];
    const review = periodLabel(reviewMonth, false);
    const reviewNote = review ? 'IT review: ' + review + '.' : 'IT review date unknown.';
    const facts = item.fact + ' ' + reviewNote;
    if (reviewMonth && !review) return { error: 'Enter the review month as YYYY-MM, or leave it blank.' };
    if (agreement === 'month' || agreement === 'day') {
      const exact = agreement === 'day';
      const label = periodLabel(callback, exact);
      if (!label) return { error: exact ? 'Enter the callback date the buyer gave you.' : 'Enter the callback month the buyer gave you.' };
      const past = callback < today.slice(0, exact ? 10 : 7);
      const due = exact ? 'on ' + label : 'in ' + label;
      const action = past ? 'Check the missed callback.' : 'Call back ' + due + '.';
      const timing = past ? 'Check the latest account notes before reopening the task.'
        : exact ? 'Set the task for the agreed day in the buyer’s time zone.' : 'Save the month as the callback window. The buyer left the day open.';
      let question = item.follow;
      if (review && (situation === 'provider' || situation === 'contract')) {
        question = callback.slice(0, 7) > reviewMonth || today.slice(0, 7) > reviewMonth
          ? 'Did your ' + review + ' IT review go ahead, or did the timing change?'
          : 'What’s on the agenda for your ' + review + ' IT review?';
      }
      return { action, timing, opener: 'You asked me to call ' + due + '. ' + question,
        note: facts + ' Buyer requested a callback ' + due + '.' + (past ? ' Agreed window has passed. Check account history.' : '') };
    }
    if (agreement === 'open') return {
      action: 'Agree on a callback window.',
      timing: 'They welcomed a call. Ask which week works before setting a task.',
      opener: review ? 'You mentioned a review in ' + review + '. Which week would be useful for a call?' : 'You said a follow-up would be useful. Which week works for you?',
      note: facts + ' Buyer welcomed a callback. Timing is still open.'
    };
    return {
      action: review ? 'Ask whether a callback would help.' : item.action,
      timing: review ? 'Record the review month. The buyer hasn’t agreed to a callback.' : 'Ask this on the current call before arranging a follow-up.',
      opener: review ? 'Would it help to talk before your ' + review + ' IT review?' : item.question,
      note: facts + ' No callback agreed.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { situations, makePlan };
    return;
  }
  const tool = document.getElementById('msp-callback-planner');
  if (!tool) return;
  const fields = tool.querySelector('fieldset');
  const { situation, agreement, review, month, day } = fields.elements;
  const output = tool.querySelector('[data-plan]');
  const message = tool.querySelector('[data-message]');
  const note = tool.querySelector('[data-note]');
  const copy = tool.querySelector('[data-copy]');
  const status = tool.querySelector('[data-copy-status]');
  function update() {
    const stop = situation.value === 'stop';
    tool.querySelector('[data-timing-fields]').hidden = stop;
    tool.querySelector('[data-month-field]').hidden = agreement.value !== 'month';
    tool.querySelector('[data-day-field]').hidden = agreement.value !== 'day';
    const now = new Date();
    const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
    const plan = makePlan(situation.value, agreement.value, review.value, agreement.value === 'day' ? day.value : month.value, today);
    status.textContent = '';
    message.textContent = plan.error || '';
    message.hidden = !plan.error;
    output.hidden = Boolean(plan.error);
    if (plan.error) return;
    tool.querySelector('[data-action]').textContent = plan.action;
    tool.querySelector('[data-timing]').textContent = plan.timing;
    tool.querySelector('[data-opener-group]').hidden = !plan.opener;
    tool.querySelector('[data-opener]').textContent = plan.opener;
    note.value = plan.note;
  }
  situation.addEventListener('change', () => {
    if (situation.value === 'stop') {
      agreement.value = 'none'; review.value = ''; month.value = ''; day.value = '';
    }
  });
  fields.addEventListener('input', update);
  fields.addEventListener('change', update);
  fields.querySelector('[data-example]').addEventListener('click', () => {
    const now = new Date();
    const year = now.getMonth() < 2 ? now.getFullYear() : now.getFullYear() + 1;
    situation.value = 'contract'; agreement.value = 'month';
    review.value = year + '-03'; month.value = year + '-02'; day.value = '';
    update();
  });
  fields.querySelector('[data-reset]').addEventListener('click', () => {
    situation.selectedIndex = 0; agreement.selectedIndex = 0;
    review.value = ''; month.value = ''; day.value = '';
    update();
  });
  copy.addEventListener('click', async () => {
    const text = note.value;
    try {
      await navigator.clipboard.writeText(text);
      if (text === note.value) status.textContent = 'Copied to clipboard.';
    } catch {
      note.focus(); note.select();
      status.textContent = 'Note selected. Use your device’s Copy command.';
    }
  });
  fields.hidden = false;
  copy.hidden = false;
  update();
})();
