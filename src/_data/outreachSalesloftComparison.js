'use strict';
const guide = require('./outreachSalesloft.json');
const dollars = value => '$' + value.toLocaleString('en-US');
const plans = [
  ['Apollo Professional', 79],
  ['Close Growth', 99],
  ['lemlist Multichannel', 87]
];
guide.alternativeCostRows = plans.map(([name, rate]) => [
  name,
  ...[1, 3, 5].map(users => dollars(users * rate)),
  dollars(5 * rate * 12)
]);
const voicePlans = [
  { name: 'Outreach Voice Standard', monthlyRate: 10, allowance: '1,000 US/Canada minutes and one number per caller.' },
  { name: 'Outreach Voice Premium', monthlyRate: 20, allowance: 'One number and unlimited US/Canada calling under reasonable-use terms.' },
];
guide.costRows = voicePlans.map(plan => [
  plan.name + '<small>' + plan.allowance + '</small>',
  ...[1, 3, 5].map(callers => {
    const monthly = callers * plan.monthlyRate;
    return '<strong>' + dollars(monthly) + '/month</strong><small>' + dollars(monthly * 12) + ' for 12 months</small>';
  }),
]);
guide.costRows.push([
  'Salesloft Dialer<small>Ask for the North America calling module and the cost of local numbers.</small>',
  'Request a one-caller quote', 'Request a three-caller quote', 'Request a five-caller quote',
]);

module.exports = guide;
