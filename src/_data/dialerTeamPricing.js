const {providers} = require('./dialerProviders.json');
const {calculateCost} = require('../assets/js/dialer-comparison');

const plans = [
  ['close', 'growth'], ['aircall', 'professional'], ['justcall', 'pro'],
  ['cloudtalk', 'essential-power'], ['mojo', 'single'], ['phoneburner', 'standard'],
  ['apollo', 'advanced'], ['nooks', 'quote'], ['kixie', 'single'], ['orum', 'quote']
];

function describeRate(result) {
  if (result.kind === 'quote') return 'Custom quote';
  if (result.kind === 'unconfirmed') return 'Confirm rate';
  const price = '$' + result.monthly.toLocaleString('en-US');
  if (result.kind === 'partial') return price + ' team add-on only';
  if (result.annual) return price + '/mo · $' + result.annual.toLocaleString('en-US') + '/year';
  return price + '/mo';
}

module.exports = plans.map(([id, planId]) => {
  const provider = providers.find(item => item.id === id);
  const plan = provider.plans.find(item => item.id === planId);
  const cost = billing => calculateCost(providers, {provider:id, plan:planId, reps:3, billing});
  return {
    provider, plan,
    monthly: describeRate(cost('monthly')),
    annual: plan.rates.annual === undefined ? 'Monthly plan only' : describeRate(cost('annual'))
  };
});
