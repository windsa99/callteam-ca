// Reuse the figures, permalinks and research sources published on /case-studies/.
const { caseBook } = require('./case-studies/index.11tydata.js');
const site = require('./_data/site.json');
const { harjSingh: author } = require('./_data/authors.json');
const video = require('./_data/videoLibrary.js').all.find(v => v.asset === 'callteam-process-demo');
const study = require('./_data/dialToClientStudy.json');
const org = {'@id': site.organizationId};
const canonicalUrl = site.url + '/about/';
const title = 'About CallTeam';
const seoTitle = 'About CallTeam | B2B Lead Generation & Appointment Setting';
const description = '650,000+ calls made · 150+ clients served. Read client reviews, '+caseBook.rows.length+' case studies and original B2B calling research.';
const modified = '2026-12-18';
const booking = 'https://calendly.com/hello-callteam/new-meeting';
const clutch = 'https://clutch.co/profile/callteam';
const services = [
  ['B2B cold calling','/services/b2b-cold-calling/','Reach decision-makers at companies that fit your offer. We find out who buys, what they use today and when they might make a change.'],
  ['Appointment setting','/services/b2b-appointment-setting/','Agree on what qualifies a meeting. We book time on your calendar and send the buyer’s questions to your salesperson.'],
  ['Lead reactivation','/services/lead-reactivation/','Follow up with old enquiries, past customers and stalled deals. Find out whose plans have changed and who wants to talk again.'],
  ['Outsourced SDR services','/services/outsourced-sdr/','Add a managed sales development team to handle prospect research, calls, follow-up and reporting while your sellers focus on active deals.']
];
const faqs = [
  ['Where is CallTeam based and which markets do you serve?', 'CallTeam is based in Calgary, Alberta, Canada. We call buyers in English across Canada, the United States and other international markets. We also help companies outside North America reach their first U.S. buyers.', 'Explore U.S. market entry', '/services/us-market-entry-sales/'],
  ['Who actually speaks to our prospects?', 'A human caller represents your company. You approve the message before we dial. We use AI to research accounts and prepare for calls. The caller listens, handles objections and decides with the buyer whether a meeting makes sense.', 'How we use AI for research', '/ai-lead-generation-services/'],
  ['What counts as a qualified appointment?', 'Before launch, we agree on the company size, buyer role and business need. For example, a software company might want finance leaders at distributors with several locations. If a controller asks for a call next month, we schedule a callback. We record a booking only when the buyer agrees to meet.', 'Check meeting quality', '/b2b-meeting-quality-check/'],
  ['How can I verify your results?', 'Start with the '+caseBook.counts.named+' named campaigns above. You can read the original client feedback, check the review on Clutch and compare campaign dates. Our research reports include the data and explain how we counted bookings and attendance.', 'Read the verified Clutch review', '/about/#csn-about'],
  ['How do I know if CallTeam is a good fit?', 'We work best when you can describe the buyer you want to reach, the problem you solve and who will take the meeting. If you already have a sales team, we can work from your list, test a new market or follow up with buyers who went quiet.', 'Check campaign fit and benchmarks', '/should-you-hire-callteam/'],
  ['How much does CallTeam cost?', 'Managed outbound calling and appointment setting start at US$4,000 a month for a campaign with a defined market and a list ready to call. If you need us to source contacts, we price the research and data based on the size and complexity of the list.', 'See current pricing and what’s included', '/pricing/']
];
const named = caseBook.rows.filter(row => row.named);
const honours = Object.entries(require('./_data/awards.json')).map(([key,a])=>({
  ...a, key, title: a.title.replace(/ [\u2013\u2014] /g, ', ')
}));
const refs = [caseBook.canada,caseBook.usa].flatMap(r => [site.url+r.path,r.doi]);
const { perryReview, clientResults } = require('./_includes/csn-client-evidence.js');
const evidence = clientResults(canonicalUrl, 'about-client-campaigns', 'Results from '+caseBook.counts.named+' clients', named);
const graph = [
  evidence,
  {'@type':'AboutPage','@id':canonicalUrl+'#webpage',url:canonicalUrl,name:title,description,
    isPartOf:{'@id':site.websiteId},about:org,mainEntity:org,publisher:org,dateModified:modified,
    breadcrumb:{'@id':canonicalUrl+'#breadcrumb'},inLanguage:'en-CA',
    mentions:[{'@id':evidence['@id']},{'@id':author.id},...named.map(r=>({'@id':r.url+'#article'}))],
    video:{'@id':video.video['@id']},citation:refs,hasPart:{'@id':canonicalUrl+'#faq'}},
  // Extend the shared organisation node by its existing identifier.
  {'@type':'Organization',...org,name:site.name,sameAs:site.profiles,location:site.location,
    knowsAbout:services.map(s=>s[0]).concat(['B2B lead generation','B2B sales training','Sales prospect research']),
    hasOfferCatalog:{'@type':'OfferCatalog',name:'Managed outbound services',itemListElement:services.map(([name,path,description])=>({
      '@type':'Offer',url:site.url+path,itemOffered:{'@type':'Service',name,description,url:site.url+path,provider:org}
    }))}},
  {'@type':'Person','@id':author.id,name:author.name,jobTitle:author.role,url:site.url+author.url,description:author.description,worksFor:org},
  {'@type':'BreadcrumbList','@id':canonicalUrl+'#breadcrumb',itemListElement:[
    {'@type':'ListItem',position:1,name:'Home',item:site.url+'/'},
    {'@type':'ListItem',position:2,name:title,item:canonicalUrl}]},
  {'@type':'FAQPage','@id':canonicalUrl+'#faq',mainEntity:faqs.map(([name,text])=>({
    '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  video.video
];
module.exports={title,seoTitle,description,canonicalUrl,modified,
  faqSchema:JSON.stringify({'@context':'https://schema.org','@graph':graph},null,2).replace(/</g,'\\u003c'),
  teamPage:{perryReview,services,faqs,honours,clutch,author,booking,video,named,namedCount:caseBook.counts.named,count:caseBook.rows.length,
    canada:caseBook.canada,usa:caseBook.usa,study}
};
