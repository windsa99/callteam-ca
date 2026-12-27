// Keep the dated matrix positions distinct from annual awards and sponsored directory order.
const checked='2026-12-27', date='December 27, 2026';
const cards = [
 ['lead',5,'B2B lead generation','Canada','ca/call-centers/lead-generation','lead_generation_company_canada','/services/b2b-lead-generation/'],
 ['meet',6,'Appointment setting','Canada','ca/call-centers/appointment-setting','appointment_setting_company_canada','/services/b2b-appointment-setting/'],
 ['out',8,'Outbound call centres','Canada','ca/call-centers/outbound','outbound_call_centers_canada','/services/b2b-cold-calling/'],
 ['training',8,'Business development training','Global','corporate-training/sales-business-development','sales__business_development_company','/services/sdr-training/'],
 ['city',2,'Call centres','Calgary','ca/call-centers/calgary','call_centers_calgary','/b2b-lead-generation-calgary/'],
 ['localOut',1,'Outbound call centres','Calgary','ca/call-centers/outbound/calgary','outbound_call_centers_calgary','/b2b-lead-generation-calgary/'],
 ['province',2,'Call centres','Alberta','ca/call-centers/alberta','call_centers_alberta','/b2b-lead-generation-edmonton/']
].map(([id,rank,label,market,path,asset,service])=>{
 const file='callteam-clutch-'+asset.replace(/_+/g,'-')+'-2026.svg';
 return {id,rank,label,market,service,file, alt:'Clutch Top Company 2026 · '+label+' · '+market,
 url:'https://clutch.co/'+path+'#leaders-matrix',original:'https://shareables-prod-static.clutch.co/badges/top_clutch.co_'+asset+'_2026.svg',
 image:'/assets/images/clutch/'+file};
});
const entries=Object.fromEntries(cards.map(c=>[c.id,c]));
const placements={};
for(const [key,paths] of Object.entries({
 lead:['b2b-lead-generation-canada','services/b2b-lead-generation','services/done-for-you-b2b-lead-generation','services/msp-lead-generation','services/professional-services-lead-generation','services/staffing-agency-lead-generation','services/outsourced-sdr','compare/salesroads-alternatives','articles/best-b2b-lead-generation-companies-canada','resources/best-outsourced-sdr-companies','resources/best-staffing-agency-lead-generation-companies','resources/best-msp-lead-generation-companies','resources/professional-services-lead-generation-companies'],
 meet:['services/b2b-appointment-setting','resources/best-b2b-appointment-setting-companies-canada','resources/best-pay-per-appointment-companies','b2b-appointment-setting-quote'],
 out:['services/b2b-cold-calling','services/b2b-telemarketing','resources/best-b2b-telemarketing-companies','articles/best-call-centres-canada'],
 training:['sales-execution-lab','services/sdr-training'],
 city:['b2b-lead-generation-calgary'],province:['b2b-lead-generation-edmonton'],
 us:['b2b-lead-generation-usa','us-buyer-guide','services/us-b2b-appointment-setting','services/us-market-entry-sales']
}))for(const p of paths) placements['/'+p+'/']=key;
const canada=cards.slice(0,3);
const local=[
 [1,'Outbound call centres','Calgary',entries.localOut.url],
 [1,'Sales consultants','Calgary','https://clutch.co/ca/corporate-training/sales-business-development/calgary#leaders-matrix'],
 [2,'Call centres','Calgary',entries.city.url],
 [2,'Call centres','Alberta',entries.province.url],
 [2,'Corporate coaching','Calgary','https://clutch.co/ca/corporate-training/calgary#leaders-matrix'],
 [2,'Corporate coaching','Alberta','https://clutch.co/ca/corporate-training/alberta#leaders-matrix'],
 [2,'Business strategy consulting','Calgary','https://clutch.co/ca/consulting/strategy-development/calgary#leaders-matrix']
].map(([rank,label,market,url])=>({rank,label,market,url}));
const manifest=[
 [1,'Lead generation','Calgary','lead-generation/companies/calgary'],
 [1,'Business development training','Calgary','corporate-training/sales-business-development/companies/calgary'],
 [2,'Call centres','Calgary','call-centers/services/calgary'],
 [2,'Call centres','Alberta','call-centers/services/alberta'],
 [2,'Corporate training','Alberta','corporate-training/companies/alberta']
].map(([rank,label,market,slug])=>({rank,label,market,url:'https://themanifest.com/ca/'+slug}));
module.exports={local,manifest,cards,canada,entries,placements,checked,date,profile:'https://clutch.co/profile/callteam',
 headline:'Ranked among the top 10 in Canada by Clutch',
 summary:'Clutch ranked CallTeam among the top 10 companies in Canada for B2B lead generation, appointment setting and outbound call centre services.',
 method:'https://help.clutch.co/en/knowledge/clutch-rankings-and-research-factors',
 review:'https://clutch.co/profile/callteam#review-515756',
 study:'/videos/b2b-cold-calling-results-2841-dials/',csn:'/case-studies/csn-collision-repair-client-acquisition/'};
