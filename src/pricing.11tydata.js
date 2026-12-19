// Use the same terms, published results and FAQs in the visible page and its markup.
const site = require('./_data/site.json');
const { caseBook } = require('./case-studies/index.11tydata.js');
const study = require('./_data/dialToClientStudy.json');
const video = require('./_data/videoLibrary.js').all.find(v => v.asset === 'callteam-process-demo');
const rates = require('./_data/campaignRates');
const price = rates.monthlyUsd;
const usd = value => 'US$' + value.toLocaleString('en-US');
const fee = usd(price);
const url = site.url + '/pricing/';
const org = {'@id':site.organizationId};
const id = key => ({'@id':url+'#'+key});
const faqs = [
  ['How much does B2B appointment setting cost with CallTeam?',
   rates.brief],
  ['Does the starting price include a new prospect list?',
   'New lists cost extra. We quote research, data licensing and verification based on your market, buyer roles and list size.'],
  ['What is included in the monthly fee?',
   'We plan the campaign, write scripts, call and qualify buyers, follow up, book meetings, update your CRM and report weekly.'],
  ['How long is the initial engagement?',
   'Most campaigns start with three months. At the starting rates, that totals '+rates.caTerm+' in Canada or '+rates.usTerm+' in the U.S. before tax and extras. Your quote confirms the term.'],
  ['Do you charge per appointment or guarantee a meeting count?',
   'We charge a monthly fee. We agree on qualification criteria before launch. Meeting volume depends on your offer, list and buyer availability. There is no fixed guarantee.'],
  ['What can change my monthly price?',
   'Adding markets, buyer groups, calling capacity or custom reporting can change the price. We confirm the scope and fees with you first.'],
  ['What counts as a qualified meeting?',
   'We check the company, buyer role and business reason for meeting. We track attendance separately and review the fit with your sales team. A callback request stays on the follow-up list.'],
  ['When can I judge the results?',
   'Review list quality and buyer objections after the first week of calls. As meetings take place, compare attendance and opportunities. Track wins over your usual sales cycle.']
];
const scope = [
  ['Plan the campaign','We agree on target companies, buyer roles and exclusions. You review the opening, responses to objections and the questions we use to qualify buyers.'],
  ['Call and follow up','Experienced callers speak to prospects and schedule callbacks. When a call goes to voicemail, they leave a personal message or use an approved prerecorded voicemail drop.'],
  ['Book and confirm meetings','We book directly on your calendar, confirm the appointment and follow up on changes and missed meetings. Your salesperson gets the reason to meet, open questions and next steps in your CRM.'],
  ['Review results together','Your dashboard shows call activity and bookings. Each week we review buyer feedback, meeting quality and the changes to make to your list or script.']
];
const compare = [
  ['CallTeam','Campaign planning, callers, follow-up, qualification, booking and reporting.','Provide access to your CRM and calendar. Take the meetings and move deals forward.'],
  ['In-house SDR','A dedicated employee who works inside your sales team.','Hire, coach and manage the rep. Supply data, scripts, software and reporting.'],
  ['Freelance caller','Calling time for a list and message you provide.','Set the strategy, review calls, manage follow-up and track outcomes.'],
  ['Software only','Tools to find contacts, dial numbers or record activity.','Choose the audience, run the calls and manage every step through to a sale.']
];
const stages = [
  ['Bookings',20],['Meetings held',16],['Qualified meetings held',10]
].map(([label,count])=>({label,count,cost:usd(price/count)}));
const find = slug => caseBook.rows.find(r=>r.slug===slug);
const clients=['bellwether-technologies-outbound-client-acquisition','maxwell-realty-canada-appointment-setting','mainstreet-research-lead-generation'].map(find);
const examples=['fintech-payment-platform-appointment-setting','manufacturing-cybersecurity-appointment-setting','saas-demo-appointment-setting'].map(find);
const { perryReview, clientResults } = require('./_includes/csn-client-evidence.js');
const evidence = clientResults(url, 'client-results', 'What our clients achieved',
  [...clients, find('csn-collision-repair-client-acquisition')]);
const page = {
  perryReview,
  price,fee,faqs,scope,compare,stages,clients,examples,video,study,
  count:caseBook.rows.length,canada:caseBook.canada,usa:caseBook.usa,
  quote:'/b2b-appointment-setting-quote/',roi:'/b2b-lead-generation-roi-calculator/',
  book:'https://calendly.com/hello-callteam/new-meeting',
  caption:'Most programs start with a three-month engagement.'
};
const schema = (data) => ({
  '@context':'https://schema.org','@graph':[
    evidence,
    {'@type':'WebPage',...id('webpage'),url,name:data.seoTitle,description:data.description,
      author:{'@id':data.authors.harjSingh.id},isPartOf:{'@id':site.websiteId},publisher:org,mentions:[{'@id':evidence['@id']}],about:id('service'),mainEntity:id('service'),
      breadcrumb:id('breadcrumb'),hasPart:id('faq'),video:{'@id':video.video['@id']},
      citation:[caseBook.canada,caseBook.usa].flatMap(s=>[site.url+s.path,s.doi]),
      inLanguage:'en-CA',dateModified:data.modified},
    {'@type':'Service',...id('service'),name:'B2B outbound calling and appointment setting',
      provider:org,serviceType:['B2B cold calling','B2B appointment setting','Outsourced SDR services'],
      areaServed:['Canada','United States','North America','Worldwide'],offers:[id('offer'),id('offer-ca')]},
    ...[['offer','US','USD',price,'United States'],['offer-ca','CA','CAD',rates.monthlyCad,'Canada']].map(
      ([key,eligibleRegion,priceCurrency,amount,country])=>({
        '@type':'Offer',...id(key),url,eligibleRegion,name:'Starting monthly outbound fee in '+country,
        description:'Starting monthly fee with a ready prospect list. New list sourcing and expanded scope cost extra.',
        price:amount,priceCurrency,itemOffered:id('service'),seller:org,
        priceSpecification:{'@type':'UnitPriceSpecification',price:amount,priceCurrency,unitText:'MONTH',
          referenceQuantity:{'@type':'QuantitativeValue',value:1,unitCode:'MON'}}
      })),
    {'@type':'BreadcrumbList',...id('breadcrumb'),itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:site.url+'/'},
      {'@type':'ListItem',position:2,name:'Pricing',item:url}]},
    {'@type':'FAQPage',...id('faq'),mainEntity:faqs.map(([name,text])=>({
      '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
    video.video
  ]
});
module.exports={pricingPlan:page,eleventyComputed:{
  faqSchema:data=>JSON.stringify(schema(data),null,2).replace(/</g,'\\u003c')
}};
