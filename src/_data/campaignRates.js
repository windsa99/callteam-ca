// Derive each market's starting rate from its published schedule, without currency conversion.
const { monthlyCad, monthlyLabel: ca, threeMonthLabel: caTerm } = require('./canadianBudget');
const { monthlyUsd } = require('./leadGenerationPricingReport');
const usd = n => 'US$' + n.toLocaleString('en-US');
const us = usd(monthlyUsd);
const usTerm = usd(3 * monthlyUsd);
module.exports = {
  ca, us, caTerm, usTerm, monthlyCad, monthlyUsd,
  brief: 'With a list ready to call, managed outbound starts at '+ca+' per month in Canada and '+us+' per month in the U.S. New prospect research costs extra.',
  canadianFAQ: {
    question: 'How much does B2B appointment setting cost in Canada?',
    answer: 'CallTeam starts at '+ca+' per month with a clear offer and a prospect list ready to call. Three months at that rate cost '+caTerm+' before tax and extras. We quote new list research separately.'
  }
};
