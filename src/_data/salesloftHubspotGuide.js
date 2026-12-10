const fiveReps = 5;
const usd = value => 'US$' + value.toLocaleString('en-US');

const hubspotPlans = [
  { name: 'Sales Hub Professional', term: 'Pay annually', rate: 90, onboarding: 1500 },
  { name: 'Sales Hub Professional', term: 'Pay monthly, annual commitment', rate: 100, onboarding: 1500 },
  { name: 'Sales Hub Enterprise', term: 'Billed annually', rate: 150, onboarding: 3500 },
].map(plan => {
  const monthly = fiveReps * plan.rate;
  return {
    name: plan.name,
    term: plan.term,
    seatPrice: usd(plan.rate),
    monthly: usd(monthly),
    subscription: usd(monthly * 12),
    onboarding: usd(plan.onboarding),
    firstYear: usd(monthly * 12 + plan.onboarding),
  };
});

module.exports = {
  hubspotPlans,
  downloadPath: '/assets/downloads/salesloft-hubspot-five-rep-evaluation.csv',
  sources: {
    hubspotPricing: 'https://www.hubspot.com/pricing/sales?currencyCode=USD',
    hubspotBilling: 'https://blog.hubspot.com/sales/hubspot-sales-hub-pricing',
    hubspotCatalogue: 'https://legal.hubspot.com/hubspot-product-and-services-catalog/products',
    hubspotSequences: 'https://knowledge.hubspot.com/sequences/create-and-edit-sequences',
    hubspotCalling: 'https://knowledge.hubspot.com/calling/make-calls-in-the-hubspot-browser',
    hubspotDrops: 'https://knowledge.hubspot.com/calling/use-pre-recorded-voicemail-drops-with-the-power-dialer',
    salesloftPricing: 'https://www.salesloft.com/pricing',
    salesloftPackages: 'https://help.salesloft.com/s/article/Salesloft-Packages-and-Availability',
    salesloftCadence: 'https://help.salesloft.com/s/article/Salesloft-Cadence',
    salesloftDialer: 'https://help.salesloft.com/s/article/Make-Calls-Using-the-Salesloft-Dialer',
    salesloftPhonePlans: 'https://help.salesloft.com/s/article/Dialer-Pricing-Guide',
    salesloftDrops: 'https://help.salesloft.com/s/article/Set-Up-the-Dialer',
    salesloftRules: 'https://help.salesloft.com/s/article/Cadences-Collections-Tab-UI',
    salesloftHubspotSync: 'https://help.salesloft.com/s/article/HubSpot-User-Guide',
    salesloftHubspotAdmin: 'https://help.salesloft.com/s/article/HubSpot-Admin-Guide',
  },
};
