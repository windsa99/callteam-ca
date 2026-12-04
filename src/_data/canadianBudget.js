const { estimate, money } = require('../assets/js/canadian-campaign-budget');
const { monthlyUsd } = require('./leadGenerationPricingReport');
const rate = 1.4213;
const held = 20;
const example = estimate(monthlyUsd, 0, 'CAD', rate, held);

module.exports = {
  monthlyUsd, rate, held,
  rateDate: '2026-12-04',
  rateLabel: 'December 4, 2026',
  rateSource: 'https://www.bankofcanada.ca/valet/observations/FXUSDCAD/json?start_date=2026-12-04&end_date=2026-12-04',
  exampleCad: money(example.cad, 'CAD'),
  exampleUsd: money(example.usd, 'USD'),
  examplePerMeeting: money(example.perMeeting, 'CAD')
};
