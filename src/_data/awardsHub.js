const awards = require('./awards.json');
const choice = require('./canadianChoiceAward2027.json');
const {url:origin} = require('./site.json');
const canon = origin + '/awards/';
const proof = {
 global100: ['GPMG', 'https://www.gpmg.uk/awarded-companies/callteam', 'Verify CallTeam on GPMG'],
 ie100: ['International Elite 100', 'https://internationalelite100.com/', 'Visit the organizer'],
 globalexcellence: ['Acquisition International', 'https://www.acquisition-international.com/awards/global-excellence-awards/', 'How the awards work'],
 corporatelivewire: ['Corporate LiveWire', 'https://corporatelivewireglobalawards.com/', 'View the award program']
};
const entries = Object.entries(proof).map(([key,[issuer,source,sourceLabel]])=>{
 const a=awards[key];
 return {...a,key,issuer,source,sourceLabel,reference:`${issuer}. ${a.programme}, ${a.edition}. Winner: CallTeam. ${a.title}. ${key==='global100'?source:origin+a.url} — ${key==='global100'?'CallTeam announcement: '+origin+a.url:'Award program: '+source}`};
});
const cl=require('./canadianRanks').current;
const faq=[
 ['Is CallTeam one of the top lead generation companies in Canada?', 'Yes. CallTeam placed in the top five for B2B lead generation in Canada, ranking #3 in the Clutch Leaders Matrix on '+cl.date+'.',cl.entries.lead.url,'Check the Canadian top five'],
 ['How does CallTeam rank on Clutch?', 'On '+cl.date+', CallTeam ranked #3 for lead generation, #5 for appointment setting and #6 for outbound call centres in Canada. The global #5 ranking covers business development training.', '#local-rankings','Check the Canadian rankings'],
 ['Is CallTeam a legitimate appointment setting company?', 'Yes. Perry Brooks of Douglas Repair Group described the work for CSN Fort Saskatchewan in a verified Clutch review. He reported two new clients and four repair jobs in total.',cl.profile,'Read the Clutch profile'],
 ['What international recognition has CallTeam received?', 'Global 100 recognised CallTeam for B2B lead generation and appointment setting in Canada in its 2027 edition. The other three awards came from International Elite 100, Acquisition International and Corporate LiveWire.',proof.global100[1],'Check the Global 100 winner listing'],
 ['Does CallTeam work with American companies?', 'Yes. CallTeam serves U.S. sales teams. In one U.S. campaign, one caller made 2,841 dials. The team reported eight meetings held, four quoted opportunities and one signed client.',cl.study,'Review the U.S. campaign'],
 ['What results have CallTeam clients achieved?', 'At a Calgary Anytime Fitness location, 27 former members returned in six months. In a separate MaxSold campaign, at least 17 auctioneers signed up in six months.','#campaign-results','Compare the client case studies'],
 ['How does Clutch determine its rankings?', 'Clutch considers reviews, clients and experience, market presence and service focus. The Leaders Matrix ranks providers by category. Sponsored directory placements can appear in a different order.',cl.method,'Read the Clutch methodology']
].map(([q,a,url,label])=>({q,a,url,label}));
const cases=[
 ['Anytime Fitness','27','former members returned in six months','Our callers reached former members of a Calgary gym with an offer to rejoin. A separate campaign introduced the owner to local employers.','anytime-fitness-membership-reactivation','Read the review from the owner'],
 ['MaxSold','5+','estate referral partnerships','We called estate law firms and trust companies about referring clients who needed help selling the contents of an estate.','maxsold-partnership-outreach','See the referral campaign'],
 ['MaxSold','17+','auctioneer sign-ups in six months','In a separate recruitment campaign, we invited auctioneers to list their sales on the MaxSold platform.','maxsold-partnership-outreach','See the recruitment campaign'],
 ['SaaS','11','qualified demos in 90 days','Four demos became sales opportunities. Two customers signed within six months.','saas-demo-appointment-setting','Read the SaaS case study'],
 ['Manufacturing cybersecurity','9','qualified appointments in 90 days','Three meetings with manufacturing buyers progressed to sales opportunities.','manufacturing-cybersecurity-appointment-setting','Read the cybersecurity case study'],
 ['HR software','9','product demos booked in 90 days','The sales team sent two proposals during the first 90 days of outreach for workforce training software.','hr-software-lead-generation','Read the HR software case study']
].map(([name,value,metric,copy,slug,label])=>({name,value,metric,copy,url:slug==='anytime-fitness-membership-reactivation' ? require('./anytimeFeedback.json').permalink : '/case-studies/'+slug+'/',label}));
const choiceRef='CallTeam. 2027 Canadian Choice Award Top 3 finalist, Marketing Agencies, Calgary, Alberta. Confirmed December 16, 2026. '+origin+choice.url+' Finalist process: '+choice.sourceUrl;
const list={'@type':'ItemList','@id':canon+'#wins',name:'Four CallTeam award wins',numberOfItems:entries.length,itemListElement:entries.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title+' | '+a.programme+' | '+a.edition,url:origin+a.url}))};
module.exports={entries,faq,cases,choiceRef,list};
