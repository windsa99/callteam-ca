'use strict';
const groups = [
 ['Calling projects, phone surveys and accounting firms',[
  ['projects','One-time B2B cold calling','b2b-calling-projects'],
  ['surveys','B2B phone surveys and interviews','b2b-telephone-research'],
  ['accounting','Lead generation for accounting firms','accounting-firm-lead-generation']]],
 ['Outbound sales',[
  ['lead','B2B lead generation','b2b-lead-generation'],
  ['dfy','Done-for-you lead generation with list building','done-for-you-b2b-lead-generation'],
  ['meet','Appointment setting','b2b-appointment-setting'],
  ['call','B2B cold calling','b2b-cold-calling'],
  ['recover','Lead reactivation','lead-reactivation'],
  ['sdr','Outsourced SDR services','outsourced-sdr'],
  ['qualify','Lead qualification','b2b-lead-qualification'],
  ['phone','B2B telemarketing','b2b-telemarketing'],
  ['human','Human-led appointment setting','/human-led-appointment-setting/'],
  ['partner','Partner recruitment','partner-recruitment-outreach']]],
 ['Markets and expansion',[
  ['tradebrief','Trade mission B2B matchmaking','trade-mission-b2b-matchmaking'],
  ['ca','Lead generation in Canada','/b2b-lead-generation-canada/'],
  ['us','U.S. lead generation','/b2b-lead-generation-usa/'],
  ['usmeet','U.S. B2B appointment setting','us-b2b-appointment-setting'],
  ['entryus','U.S. market entry','us-market-entry-sales'],
  ['entryca','Canadian market entry','canada-market-entry-sales'],
  ['smb','Small business lead generation','small-business-b2b-lead-generation']]],
 ['Events, CRM and research',[
  ['partnerbrief','Partner marketing lead follow-up','partner-marketing-lead-follow-up'],
  ['event','Trade show follow-up','trade-show-lead-follow-up'],
  ['webinar','Webinar calling','webinar-lead-follow-up'],
  ['salesforce','Salesforce appointment setting','salesforce-appointment-setting'],
  ['hubspot','HubSpot cold calling','hubspot-cold-calling'],
  ['ai','AI-assisted lead research','/ai-lead-generation-services/'],
  ['gtm','CallTeam AI GTM','ai-gtm']]],
 ['Software and IT',[
  ['cloudbrief','Cloud migration lead generation','cloud-migration-lead-generation'],
  ['saas','SaaS appointment setting','saas-appointment-setting'],
  ['software','Software development and IT consulting','lead-generation-for-software-development-companies'],
  ['msp','Managed IT services','msp-lead-generation'],
  ['cyber','Cybersecurity','cybersecurity-lead-generation','cta-services-cybersecurity'],
  ['hr','HR technology','hr-tech-lead-generation'],
  ['prop','Property technology','proptech-lead-generation']]],
 ['Finance and payments',[
  ['fin','Financial services','financial-services-appointment-setting'],
  ['fintech','Fintech','fintech-lead-generation','eg3-services-fintech'],
  ['credit','Credit unions','credit-union-appointment-setting'],
  ['merchants','Merchant services','merchant-services-lead-generation']]],
 ['Industrial and commercial',[
  ['industry','Industrial sales','industrial-appointment-setting'],
  ['trades','Commercial contractors','commercial-contractor-lead-generation'],
  ['commercial','Commercial services','commercial-services-lead-generation'],
  ['walkthroughs','Commercial cleaning appointment setting','commercial-cleaning-appointment-setting'],
  ['freight','Freight and logistics','freight-broker-lead-generation'],
  ['fleet','Fleet and collision repair','fleet-lead-generation']]],
 ['Other industries',[
  ['realty','Real estate lead reactivation','real-estate-lead-reactivation'],
  ['pro','Professional services','professional-services-lead-generation'],
  ['poll','Market research','market-research-lead-generation'],
  ['staff','Staffing and recruitment','staffing-agency-lead-generation'],
  ['hotel','Hotels and group sales','hotel-lead-generation']]],
 ['Training and consulting',[
  ['train','SDR training','sdr-training'],
  ['lab','Sales Execution Lab','/sales-execution-lab/'],
  ['engine','90-Day Revenue Engine','/90-day-revenue-engine/']]]
].map(([label,rows])=>({label,items:rows.map(([key,name,path,anchor])=>({key,name,url:path.startsWith('/')?path:'/services/'+path+'/',anchor:anchor||({event:'cta-services-event-follow-up',webinar:'cta-services-webinar-calling'})[key]}))}));
const all=groups.flatMap(g=>g.items);
const services=Object.fromEntries(all.map(s=>[s.key,s]));
if(new Set(all.map(s=>s.url)).size!==all.length)throw Error('Duplicate service route');
const proof=[
 ['Bellwether Technologies','bellwether.jpg','27+','new clients in 12 months','bellwether-technologies-outbound-client-acquisition','Outbound client acquisition'],
 ['MaxWell Realty Canada','maxwell.png','36','appointments in six months','maxwell-realty-canada-appointment-setting','Real estate appointment setting'],
 ['HomeLife Realty','homelife.jpg','18','appointments and 36 webinar registrations','homelife-realty-lead-reactivation','Real estate lead reactivation'],
 ['Mainstreet Research','mainstreet.png','4+','research deals in 90 days','mainstreet-research-lead-generation','Market research lead generation']
].map(([name,img,count,result,slug,scope])=>({name,img,count,result,url:'/case-studies/'+slug+'/',scope}));
const matches=[
 ['lead','Find new customers','We identify accounts, reach the right people and send your sellers the conversations worth pursuing.',0],
 ['meet','Book qualified meetings','Agree on who belongs on the calendar. We check fit and send your rep a meeting brief.',1],
 ['call','Get someone to make calls','A caller works through your accounts, records objections and schedules callbacks.',3],
 ['recover','Reconnect with old leads','We check what changed since the last conversation and return active buyers to sales.',2],
 ['sdr','Manage prospecting for us','We manage account research, calls, follow-up and meeting notes. Your team runs the sales meetings.',0],
 ['event','Follow up after a trade show','We contact booth visitors about their requests and route demos, quotes and callbacks separately.',null],
 ['entryus','Enter a new market','Test one segment with local buyers. Use objections and meeting notes to decide where to expand.',null],
 ['train','Improve calls and coaching','We review a real call, practise a difficult exchange and give your manager a coaching plan.',null],
 ['engine','Fix missed sales follow-up','We map stalled deals, assign follow-up in your CRM and teach your manager to run the weekly review.',null]
].map(([key,goal,brief,client])=>({key,goal,brief,client:client===null?null:proof[client]}));
const compare=[
 ['lead','You need new accounts and buyer conversations.','We find and qualify prospects.','Choose which opportunities to pursue.'],
 ['meet','Your reps need meetings with specific buyers.','We confirm fit, book a time and brief the rep.','Attend the meeting and agree on next steps.'],
 ['call','You know the market and need calling capacity.','We call, log responses and schedule callbacks.','Act on interested replies.'],
 ['recover','Good contacts have gone quiet in your CRM.','We check timing and identify renewed interest.','Reopen live deals and update inactive accounts.'],
 ['sdr','You need someone to manage prospecting each week.','We run the list, calls, qualification and handoff.','Review pipeline and own the sale.']
].map(([key,need,ours,yours])=>({key,need,ours,yours}));
module.exports={hub:{groups,all,services,proof,matches,compare}};

