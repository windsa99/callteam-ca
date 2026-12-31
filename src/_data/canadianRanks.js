// This dated set is limited to the 15 approved routes. Other campaigns keep their own snapshots.
const source = require('./clutch');
const routes = {
  "/": "Home",
  "/b2b-lead-generation-calgary/": "Calgary",
  "/b2b-lead-generation-edmonton/": "Edmonton",
  "/b2b-lead-generation-canada/": "Canada",
  "/b2b-lead-generation-toronto/": "Toronto",
  "/b2b-lead-generation-vancouver/": "Vancouver",
  "/b2b-lead-generation-montreal/": "Montreal",
  "/services/b2b-appointment-setting/": "Appointments",
  "/services/b2b-cold-calling/": "Calling",
  "/services/b2b-lead-generation/": "Leads",
  "/pricing/": "Pricing",
  "/services/sdr-training/": "SDR",
  "/sales-execution-lab/": "Lab",
  "/awards/": "Awards",
  "/research/canadian-b2b-outbound-rankings/": "Alberta"
};
const links = {
  "lead": "https://clutch.co/ca/call-centers/lead-generation#leaders-matrix",
  "meet": "https://clutch.co/ca/call-centers/appointment-setting#leaders-matrix",
  "out": "https://clutch.co/ca/call-centers/outbound#leaders-matrix",
  "localOut": "https://clutch.co/ca/call-centers/outbound/calgary#leaders-matrix",
  "coachCalgary": "https://clutch.co/ca/corporate-training/calgary#leaders-matrix",
  "coachAlberta": "https://clutch.co/ca/corporate-training/alberta#leaders-matrix",
  "city": "https://clutch.co/ca/call-centers/calgary#leaders-matrix",
  "province": "https://clutch.co/ca/call-centers/alberta#leaders-matrix",
  "salesCalgary": "https://clutch.co/ca/corporate-training/sales-business-development/calgary#leaders-matrix",
  "outsourcing": "https://clutch.co/ca/call-centers/sales-outsourcing#leaders-matrix",
  "qualification": "https://clutch.co/ca/call-centers/lead-qualification#leaders-matrix",
  "centres": "https://clutch.co/ca/call-centers#leaders-matrix",
  "bpo": "https://clutch.co/ca/bpo#leaders-matrix",
  "smallBpo": "https://clutch.co/ca/bpo/small-business#leaders-matrix",
  "salesCanada": "https://clutch.co/ca/corporate-training/sales-business-development#leaders-matrix",
  "coaching": "https://clutch.co/ca/corporate-training#leaders-matrix",
  "consulting": "https://clutch.co/ca/consulting#leaders-matrix",
  "strategy": "https://clutch.co/ca/consulting/strategy-development/calgary#leaders-matrix",
  "smallConsulting": "https://clutch.co/ca/consulting/small-business/calgary#leaders-matrix",
  "calgaryConsulting": "https://clutch.co/ca/consulting/calgary#leaders-matrix",
  "manifestLead": "https://themanifest.com/ca/lead-generation/companies/calgary",
  "training": "https://clutch.co/corporate-training/sales-business-development#leaders-matrix"
};
const ranks = {lead:3, meet:5, out:6, training:5};
const cards = source.cards.map(card => ({...card, rank:ranks[card.id] ?? card.rank}));
const current = {...source, checked:'2026-12-29',date:'December 29, 2026',cards,
  entries:Object.fromEntries(cards.map(card=>[card.id,card])), canada:cards.slice(0,3)};
// The six December 31 updates retain the existing badge, placement and links.
const verified = {...current, checked:'2026-12-31', date:'December 31, 2026'};
const verifiedByRoute = Object.fromEntries([
  '/services/msp-lead-generation/',
  '/services/professional-services-lead-generation/',
  '/services/staffing-agency-lead-generation/',
  '/services/done-for-you-b2b-lead-generation/',
  '/compare/salesroads-alternatives/',
  '/b2b-appointment-setting-quote/'
].map(route=>[route,verified]));
module.exports={routes,links,current,verifiedByRoute};
