const { test } = require('node:test');
const assert = require('node:assert/strict');
const { situations, makePlan } = require('../src/assets/js/msp-callback-planner');
const today = '2026-12-04';

test('each buyer reply produces a specific next move and copyable record', () => {
  const actions = new Set();
  for (const situation of Object.keys(situations)) {
    const plan = makePlan(situation, 'none', '', '', today);
    assert.ok(plan.action && plan.note);
    actions.add(plan.action);
    if (situation !== 'stop') assert.ok(plan.opener && plan.note.includes('No callback agreed.'));
  }
  assert.equal(actions.size, Object.keys(situations).length);
});

test('a review month alone does not create a callback', () => {
  const plan = makePlan('contract', 'none', '2027-03', '', today);
  assert.match(plan.note, /March 2027.+No callback agreed/);
  assert.match(plan.opener, /Would it help/);
});

test('a general invitation leaves the callback window open', () => {
  const plan = makePlan('internal', 'open', '', '', today);
  assert.match(plan.note, /Timing is still open/);
  assert.match(plan.opener, /Which week/);
});

test('a month-only request keeps the month without inventing a day', () => {
  const plan = makePlan('contract', 'month', '2027-03', '2027-02', today);
  assert.equal(plan.action, 'Call back in February 2027.');
  assert.match(plan.opener, /March 2027 IT review/);
  assert.match(plan.note, /IT review: March 2027.+callback in February 2027/);
});

test('an exact date and a missed window are handled separately', () => {
  assert.match(makePlan('gap', 'day', '', '2026-12-04', today).action, /Call back on/);
  assert.match(makePlan('gap', 'day', '', '2026-12-03', today).action, /missed/);
  assert.match(makePlan('provider', 'month', '2026-10', '2026-11', today).opener, /go ahead/);
});

test('missing and impossible dates cannot produce a CRM note', () => {
  for (const [agreement, value] of [['day',''], ['day','2027-02-29'], ['month','2027-13']]) {
    const plan = makePlan('contract', agreement, '', value, today);
    assert.ok(plan.error);
    assert.equal(plan.note, undefined);
  }
  assert.ok(makePlan('contract', 'day', '', '2028-02-29', today).note);
});

test('a stop request overrides all prior dates and removes the call opener', () => {
  const plan = makePlan('stop', 'day', '2027-03', '2027-02-01', today);
  assert.equal(plan.opener, '');
  assert.match(plan.note, /Suppress future calls/);
  assert.doesNotMatch(plan.note, /2027/);
});
