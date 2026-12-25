// Read-only examples. Keep the site, Markdown and downloadable rows on the same published rates.
const rates = require('./campaignRates');
const cad = value => 'C$' + value.toLocaleString('en-CA');
const usd = value => 'US$' + value.toLocaleString('en-US');
const qualified = 5;
const unit = cad(rates.monthlyCad / qualified);
module.exports = {
  budget: {
    caption: 'Sample budget with a ready list',
    path: '/assets/downloads/canada-sample-budget.csv',
    headings: ['Calling programme', 'Before tax and extras'],
    rows: [['One month', rates.ca], ['Three months', rates.caTerm]]
  },
  meet: {
    caption: 'Sample month at ' + rates.ca,
    path: '/assets/downloads/canada-sample-meetings.csv',
    unit,
    headings: ['Meeting status', 'Count'],
    rows: [['Booked', '12'], ['Scheduled for later', '2'], ['Held', '8'], ['Held and qualified', String(qualified)]]
  },
  pricing: {
    caption: 'Sample month at ' + rates.us,
    path: '/assets/downloads/sample-meeting-costs.csv',
    headings: ['Stage', 'Count', 'Cost per meeting'],
    rows: [['Bookings',20], ['Meetings held',16], ['Qualified meetings held',10]]
      .map(([stage,count]) => [stage,String(count),usd(rates.monthlyUsd / count)])
  }
};
