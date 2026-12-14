// The HTML table, citation text and structured data all share these records.
const site = require('../_data/site.json');
const us = require('../_data/dialToClientStudy.json');
const clip = require('../_data/videoLibrary.js').all.find(c => c.key === 'cold-calling-2841-dials');
const canonicalUrl = site.url + '/case-studies/';
const title = 'B2B Lead Generation and Appointment Setting Case Studies';
const seoTitle = 'B2B Lead Generation & Appointment Setting Case Studies | CallTeam';
const description = 'Compare 14 CallTeam case studies by industry, service and outcome. See meetings booked, customers won and the time each outbound campaign took.';
const industries = {
  communications:'Communications', research:'Market research', property:'Real estate', fitness:'Fitness',
  auctions:'Auctions', payments:'FinTech', security:'Cybersecurity', software:'Software & SaaS',
  lending:'Credit unions', consulting:'Professional services', finance:'Financial services', it:'IT services'
};
const services = {calling:'Cold calling', meetings:'Appointment setting', sdr:'Outsourced SDR', recovery:'Lead reactivation', partners:'Partner recruitment'};
const outcomes = {clients:'New clients & deals', meetings:'Meetings booked', demos:'Product demos', pipeline:'Sales opportunities', proposals:'Proposals', signups:'Registrations & sign-ups', referrals:'Referral partners'};
const records = [
  ['bellwether-technologies-outbound-client-acquisition','Bellwether Technologies','communications','calling sdr','clients','Political organizations buying town halls, texting and polling',['27+ new clients'],'12 months'],
  ['mainstreet-research-lead-generation','Mainstreet Research','research','calling','clients','Companies, agencies and nonprofits planning research',['4+ research deals'],'First 90 days','April 2024 to February 2025 campaign'],
  ['maxwell-realty-canada-appointment-setting','MaxWell Realty Canada','property','calling meetings','meetings','Buyers looking for commercial properties and private listings',['36 appointments booked'],'6 months'],
  ['homelife-realty-lead-reactivation','HomeLife Realty','property','calling meetings recovery','signups meetings','Past leads with residential or commercial property plans',['36 webinar registrations','18 follow-up appointments booked'],'6 months'],
  ['anytime-fitness-membership-reactivation','Anytime Fitness','fitness','calling recovery','signups','Former members of a Calgary club',['27 membership sign-ups'],'6 months'],
  ['maxsold-partnership-outreach','MaxSold','auctions','calling partners','referrals signups','Estate lawyers, trust companies and auctioneers',['5+ estate referral partnerships','17+ auctioneer sign-ups'],'6 months for recruitment','Separate referral campaign'],
  ['fintech-payment-platform-appointment-setting','Payments platform','payments','calling meetings','demos clients','Merchants reviewing payment processing',['15 qualified demos','3 closed deals'],'90 days'],
  ['manufacturing-cybersecurity-appointment-setting','Cybersecurity provider','security','calling meetings','meetings pipeline','Manufacturers reviewing plant security and uptime',['9 qualified appointments','3 sales opportunities'],'90 days'],
  ['saas-demo-appointment-setting','Location data platform','software','calling meetings','demos pipeline clients','Real estate brokers, developers and analysts',['11 qualified demos','4 sales opportunities','2 customers signed'],'90 days for demos','Customers within 6 months'],
  ['credit-union-income-verification-appointment-setting','Income verification software','lending','calling meetings','meetings pipeline clients','Credit union leaders responsible for lending',['8 qualified meetings','2 customers signed','2 additional opportunities'],'90 days'],
  ['professional-services-appointment-setting','Outsourced services provider','consulting','calling meetings','meetings pipeline clients','Business leaders who needed extra capacity on projects',['6 qualified meetings','3 sales opportunities','1 new client'],'90 days'],
  ['hr-software-lead-generation','HR software provider','software','calling meetings','demos proposals','HR, quality and compliance leaders managing staff qualifications',['9 demos booked','2 proposals'],'First 90 days'],
  ['financial-services-appointment-setting','Financial research provider','finance','calling meetings','meetings','Finance teams needing analysts for deal work',['18 meetings booked'],'First 90 days'],
  ['it-disaster-recovery-appointment-setting','Disaster recovery provider','it','calling meetings','meetings','IT leaders responsible for recovering critical systems',['22 meetings booked'],'6 months']
];
const rows = records.map(([slug,client,industry,service,outcome,buyer,results,period,note],i) => {
  const path='/case-studies/'+slug+'/';
  const url=site.url+path;
  const named=i<6;
  const result = results.join(', ') + '. ' + period + (note ? '. '+note : '') + '.';
  const citation='CallTeam. '+client+' ('+industries[industry]+(named?'':', confidential client')+'). '+result+' '+url;
  return {slug,client,industry,service,outcome,buyer,results,period,note,path,url,named,result,citation};
});
const featured=rows.find(r=>r.industry==='payments');
const faq = [
  ['How many booked meetings became paying customers?', 'A credit union software campaign produced eight qualified meetings and two signed customers in 90 days. In a separate SaaS campaign, buyers booked 11 demos in 90 days and two customers signed within six months. The sales cycle and qualification rules differed.', 'Read the credit union case study', '/case-studies/credit-union-income-verification-appointment-setting/'],
  ['How does CallTeam count a qualified appointment?', 'We agree on the target company, buyer role and reason to meet before calling. A booked meeting means the buyer agreed to a time. We count attendance separately. A request to call back stays on the follow-up list.', 'Check the quality of your meetings', '/b2b-meeting-quality-check/'],
  ['Can CallTeam follow up with leads already in our CRM?', 'Yes. For HomeLife Realty, we called past leads about their property plans. Over six months, 36 people registered for a webinar and 18 follow-up appointments were booked. We tracked registrations and appointments separately.', 'Explore lead reactivation', '/services/lead-reactivation/'],
  ['How should we estimate the return on a calling campaign?', 'Start with the campaign cost and the gross profit from a new customer. Divide the cost by that profit and round up to find how many wins cover your spend. Then use your own attendance and close rates to estimate the bookings you need.', 'Calculate your campaign ROI', '/b2b-lead-generation-roi-calculator/'],
  ['How can I verify the results and cite a case study?', 'Open a client name for the full campaign or use Cite to copy the figures, timeframe and source link. Six studies name the client. Eight describe the business without identifying it. The two separate calling reports include their data and counting rules.', 'Browse CallTeam research', '/research/']
];
const canada = {path:'/resources/canadian-b2b-cold-calling-report/',doi:'https://doi.org/10.5281/zenodo.24771557'};
const usa = {path:'/resources/cold-call-to-signed-client-study/',doi:us.archive.doiUrl};
const ref=id=>({'@id':id});
const studies=canonicalUrl+'#case-study-list';
const crumb=canonicalUrl+'#breadcrumb';
const questions=canonicalUrl+'#questions';
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage','@id':canonicalUrl+'#webpage',url:canonicalUrl,name:title,description,
    isPartOf:ref(site.websiteId),publisher:ref(site.organizationId),inLanguage:'en-CA',
    mainEntity:ref(studies),breadcrumb:ref(crumb),hasPart:[ref(questions),ref(clip.video['@id'])],
    citation:[site.url+canada.path,canada.doi,site.url+usa.path,usa.doi]},
  {'@type':'ItemList','@id':studies,name:'CallTeam campaign results',numberOfItems:rows.length,
    itemListElement:rows.map((r,i)=>({'@type':'ListItem',position:i+1,item:{
      '@type':'Article','@id':r.url+'#article',name:r.client+' case study',url:r.url,description:r.result,
      publisher:ref(site.organizationId)}}))},
  {'@type':'BreadcrumbList','@id':crumb,itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:site.url+'/'},{'@type':'ListItem',position:2,name:'Case studies',item:canonicalUrl}]},
  {'@type':'FAQPage','@id':questions,mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  clip.video
]};
module.exports={title,seoTitle,description,canonicalUrl,faqSchema: JSON.stringify(schema).replace(/</g,'\\u003c'),
  caseBook:{rows,featured,faq,canada,usa,clip,filters:[
    {key:'industry',label:'Industry',all:'All industries',options:industries},
    {key:'service',label:'Service',all:'All services',options:services},
    {key:'outcome',label:'Outcome',all:'All outcomes',options:outcomes}
  ],industries}
};
