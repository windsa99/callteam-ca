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
const faq=[
 ['What awards has CallTeam won?', 'CallTeam has won four awards from Global 100, International Elite 100, the Global Excellence Awards and the Corporate LiveWire Global Awards. The categories cover B2B lead generation, outbound calling, appointment setting and sales execution.', '#recognition','See the four award titles'],
 ['Is CallTeam a 2027 Canadian Choice Award finalist?', 'Yes. On December 16, 2026, CallTeam received confirmation that it was one of three finalists in the Marketing Agencies category for Calgary, Alberta. This recognition is separate from the four wins.',choice.url,'Read the Calgary announcement'],
 ['Which organizations have recognized CallTeam?', 'Global Publishing Media Group (GPMG), International Elite 100, Acquisition International and Corporate LiveWire presented the four awards. Canadian Choice Award selected CallTeam as a Calgary finalist.', '#recognition','Find the organizers'],
 ['What did the Global 100 judges highlight?', 'The panel valued the information callers give sales teams, including buyer concerns and agreed next steps. They also cited published campaign examples and free sales resources.',awards.global100.url,'Read the judging feedback'],
 ['What B2B lead generation services does CallTeam provide?', 'CallTeam researches prospects or works from a client list, makes live calls, follows up, qualifies buyers and books meetings. Sales teams receive CRM notes with the reason for the meeting and the agreed next step.', '/services/b2b-lead-generation/','Explore lead generation'],
 ['Does CallTeam publish original campaign data and research?', 'Yes. CallTeam Research publishes first-hand campaign data, study dates, definitions and downloadable files. Our team collects and analyses the data. Each report explains which outcomes the team tracked.', '/research/','Browse research and data'],
 ['What results has CallTeam recorded in Canada and the United States?', 'In Calgary, 27 former gym members signed up again in six months. In a separate study of calls to US prospects, six representatives logged 201 bookings from 24,901 dials. The US study measured bookings and did not track attendance.', '/resources/b2b-cold-calling-report/','Check the US study'],
 ['How can I verify the awards and campaign results?', 'The GPMG winner profile names CallTeam and the Canadian award category. The other organizer links explain their programs. Each client result links to a case study that describes the campaign, the audience and what the team counted.',proof.global100[1],'Open the GPMG winner profile']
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
