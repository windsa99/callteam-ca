'use strict';
// Keep campaign outcomes and research cohorts separate. Every row is scoped to one permanent URL.
const e = require('./callEvidence');
const outcomes = require('./appointmentOutcomes').latest;
const us = '/resources/b2b-cold-calling-report/';
const solo = '/resources/cold-call-to-signed-client-study/';
const canada = '/resources/canadian-b2b-cold-calling-report/';
const attendance = '/resources/2027-b2b-appointment-setting-outcomes-report/';
const facts = {};
function add(path, report, finding, takeaway) {
  if (facts[path] || !finding.match(/\d/) || !report) throw Error('Check opening research for '+path);
  facts[path] = {report,finding,takeaway};
}
add('/services/b2b-lead-generation/',us,
  'six reps logged '+e.conversations+' conversations from '+e.calls+' U.S. dials. Plan for repeat calls when sizing your list.');
add('/pricing/',canada,
  'one Alberta campaign recorded '+e.abTotal+' bookings and '+e.abHeld+' confirmed meetings held by November 30, 2026. Ask which count a provider uses to report cost per meeting.');
add('/services/b2b-cold-calling/',us,
  e.after+' of '+e.books+' U.S. booking calls came after an earlier call went unanswered.');
add('/b2b-lead-generation-canada/',canada,
  'one Alberta fleet repair campaign averaged '+e.abPer+' outbound attempts per booking call in November 2026.');
add('/ai-lead-generation-services/',us,
  'six reps logged '+e.conversations+' conversations in '+e.calls+' U.S. dials. Plan caller time alongside list building.');
add('/services/fintech-lead-generation/',us,
  'the median U.S. booking call lasted '+e.mins+' minutes and '+e.secs+' seconds. Start with one question about the payment process.');
add('/services/small-business-b2b-lead-generation/',canada,
  'one Alberta campaign averaged '+e.abPer+' outbound attempts per booking call. Use your own costs to plan a small pilot.');
add('/services/us-market-entry-sales/',solo,
  'one U.S. campaign produced '+e.qualified+' qualified opportunities from '+e.held+' meetings held. Track which markets reach that stage.');
add('/services/ai-gtm/',us,
  e.follow+' of U.S. booking calls followed an unanswered attempt. Keep promising accounts on the follow-up list.');
add('/services/lead-reactivation/',us,
  e.after+' of '+e.books+' U.S. booking calls came after an unanswered attempt. Check the last call before reopening a lead.');
add('/services/outsourced-sdr/',us,
  'six callers averaged '+e.per+' U.S. dials per booking. Ask your SDR team to report conversations alongside dials.');
add('/services/b2b-appointment-setting/',attendance,
  'one Alberta campaign had '+outcomes.booked+' bookings and '+outcomes.held+' confirmed meetings held by December 3. Some dates were still ahead.');
add('/services/sdr-training/',us,
  'the middle half of '+e.books+' U.S. booking calls lasted '+e.low+' to '+e.high+'. Listen for the question that got the buyer talking.');
add('/sales-execution-lab/',solo,
  e.qualified+' of '+e.held+' meetings held in one U.S. campaign became qualified opportunities. Review what moved those deals forward.');
add('/resources/best-crm-for-small-businesses/',us,
  e.after+' U.S. booking calls followed an unanswered attempt.',
  'Check whether the CRM keeps the callback owner and due date together.');
add('/resources/best-ai-cold-call-roleplay-tools/',us,
  'the median booking call in a U.S. study lasted '+e.mins+' minutes and '+e.secs+' seconds.',
  'Practise the follow-up question as well as the opener.');
add('/resources/orum-alternatives/',us,
  'six callers logged '+e.conversations+' conversations from '+e.calls+' U.S. dials.',
  'Compare how many people a rep reaches in an hour with each dialer.');
add('/articles/cloud-migration-discovery-questions/',solo,
  'one U.S. campaign turned '+e.held+' held meetings into '+e.qualified+' qualified opportunities. For a migration, record who approves the assessment.');
add('/resources/best-saas-appointment-setting-companies/',solo,
  'a separate U.S. campaign saw '+e.held+' of '+e.flags+' booked meetings take place. Ask agencies for attendance figures.');
add('/resources/best-b2b-intent-data-providers/',us,
  'six reps averaged '+e.per+' dials per booking in a U.S. study. Check how many matched accounts give you a buyer you can call.');
add('/services/b2b-telemarketing/',us,
  'callers recorded '+e.books+' bookings across '+e.calls+' U.S. dials. Confirm attendance separately to calculate the cost per meeting held.');
add('/resources/best-commercial-contractor-lead-generation-companies/',solo,
  'a separate U.S. campaign recorded '+e.flags+' bookings and '+e.held+' meetings held. For construction, count completed site visits separately.');
add('/resources/nooks-alternatives/',us,
  e.after+' of '+e.books+' U.S. booking calls followed a missed attempt.',
  'Check whether a rep can see the earlier attempt when the prospect calls back.');
add('/case-studies/financial-services-appointment-setting/',solo,
  'a separate U.S. study tracked '+e.solo+' dials through to '+e.qualified+' qualified opportunities.');
add('/resources/instantly-vs-smartlead/',solo,
  'one phone campaign recorded '+e.flags+' bookings and '+e.held+' meetings held.',
  'When your team calls an interested email prospect, track whether the meeting happens.');
add('/resources/phantombuster-alternatives/',us,
  e.follow+' of U.S. booking calls came after an unanswered attempt.',
  'Carry the last call date and outcome into your new export.');
add('/resources/apollo-vs-clay/',us,
  'a U.S. calling study logged '+e.conversations+' conversations across '+e.calls+' dials.',
  'When testing phone data, distinguish wrong numbers from unanswered calls.');
add('/services/partner-recruitment-outreach/',us,
  e.follow+' of booking calls in a separate U.S. study followed an unanswered attempt. Give each potential partner a follow-up date.');
add('/articles/sell-frontline-workforce-software-existing-erp/',us,
  'the median U.S. booking call lasted '+e.mins+' minutes and '+e.secs+' seconds. Give the supervisor time to describe one shift change.');
add('/articles/sell-itsm-software-existing-service-desk/',solo,
  'one U.S. campaign produced '+e.qualified+' qualified opportunities from '+e.held+' meetings held. Confirm a specific ticket problem before scheduling a demo.');
add('/articles/sell-industrial-alarm-software-operations-leaders/',us,
  e.follow+' of U.S. booking calls followed an unanswered attempt. If a plant lead requests a callback, agree on a time that suits their shift.');
add('/articles/how-to-sell-private-credit-software-to-investment-and-operations-teams/',solo,
  'one U.S. campaign moved '+e.quotes+' of '+e.held+' held meetings to a quote or proposal. Agree on the decision a demo should support.');
add('/resources/best-b2b-telemarketing-companies/',us,
  'six reps logged '+e.calls+' US dials and '+e.books+' calls marked booked, about '+e.per+' dials per booking. Ask how many meetings took place.');
add('/resources/best-b2b-appointment-setting-software/',us,
  'among '+e.books+' booking calls in a study of '+e.calls+' US dials, the median call lasted '+e.mins+' minutes and '+e.secs+' seconds. Give the seller the buyer’s reason for booking.');
add('/resources/best-call-center-crm-software/',us,
  'in a study of '+e.calls+' US dials, '+e.after+' of '+e.books+' booking calls followed an unanswered dial. Test whether your CRM keeps the next attempt visible.');
add('/resources/best-crm-for-outbound-sales/',us,
  '42 of 201 calls marked booked followed an earlier unanswered attempt in the same sequence (October 23–December 1, 2026). Test whether your CRM keeps the last attempt and promised callback visible.');
add('/resources/best-waterfall-enrichment-tools/',us,
  'six U.S. callers logged 1,023 conversations across 24,901 dials from October 23 to December 1, 2026. Test how many enriched records become right-person conversations.');
add('/resources/best-cold-email-software/',solo,
  'one U.S. calling campaign reported eight meetings held and four quotes by December 12, 2026. Record attendance and quotes separately when a caller follows up on an email prospect.');
add('/resources/zoominfo-alternatives/',us,
  'six U.S. callers recorded '+e.conversations+' conversations across '+e.calls+' dials (October 23–December 1, 2026).',
  'Compare right-person numbers and actual conversations in your own test batch.');
add('/resources/best-cold-calling-dialers/',us,
  'six U.S. reps recorded '+e.books+' calls marked booked across '+e.calls+' dials (October 23–December 1, 2026).',
  'Track booked and held meetings separately when trialling a dialer.');
add('/resources/best-crm-for-outside-sales/',solo,
  'a U.S. calling campaign reached '+e.quotes+' quotes from '+e.held+' held meetings, with outcomes through December 12, 2026.',
  'Track the owner, visit status and next commercial step in your field CRM.');
add('/resources/trade-show-exhibitor-kit/',attendance,
  'an Alberta fleet repair campaign recorded '+outcomes.booked+' bookings and '+outcomes.held+' confirmed meetings held by December 3, 2026. Some meetings were still ahead.',
  'Track both numbers after your show.');
for (const guide of Object.values(require('./inboundGuides.json'))) {
  add(guide.route,guide.report,guide.early,guide.takeaway);
}
add('/partners/',us,"42 of 201 U.S. booking calls followed an earlier unanswered attempt in the same sequence.","Check the last conversation before writing off a missed call.");
add('/partners/sales-capacity-planner/',us,"six reps averaged about 124 U.S. dials per booking call.","Use your own dial pace to budget time for callbacks and notes.");
add('/partners/white-label-sales-report/',us,"a U.S. study recorded 3,523 dialler connects and 1,023 conversations.","Keep contact attempts and actual conversations separate in a client review.");
add('/partners/outsourced-cold-calling-for-agencies/',us,"six callers logged 24,901 U.S. dials and 201 calls marked booked.","Agree on what counts as a qualified meeting before launch.");
add('/partners/appointment-setting-referral-program/',us,"six callers logged 1,023 conversations with U.S. prospects.","Ask who will take meetings before you make the introduction.");
add('/90-day-revenue-engine/',solo,
  'one U.S. campaign recorded '+e.flags+' bookings, '+e.held+' meetings held and '+e.qualified+' qualified opportunities by December 12, 2026.');
add('/services/',us,
  ''+e.after+' of '+e.books+' U.S. booking calls in a 2026 study came after a call went unanswered. Ask how often a provider follows up.');
add('/resources/telesales-outsourcing-companies/',solo,
  '1 of the 4 buyers who received a quote signed by December 12, 2026. Who follows up on the other three quotes?');
add('/services/b2b-calling-projects/',us,
  "42 of 201 U.S. booking calls followed an unanswered attempt between October 23 and December 1, 2026. Leave room for callbacks.");
add('/services/b2b-telephone-research/',us,
  "six callers logged 3,523 connects and 1,023 conversations in a U.S. sales study from October 23 to December 1, 2026. We count completed interviews separately.");
add('/services/accounting-firm-lead-generation/',solo,
  "one U.S. campaign recorded 10 bookings and 8 meetings held by December 12, 2026. Track attendance alongside bookings.");
add('/services/trade-mission-b2b-matchmaking/',solo,
  "buyers attended 8 of 10 booked meetings in a U.S. sales campaign.");
add('/services/cloud-migration-lead-generation/',us,
  "the median U.S. booking call lasted 3 minutes and 16 seconds. Use the first call to find a deadline.");
add('/services/partner-marketing-lead-follow-up/',us,
  "42 of 201 U.S. booking calls followed an unanswered attempt. Give each callback one owner.");

add('/b2b-lead-generation-usa/',solo,
  'all '+e.qualified+' qualified buyers received a quote or proposal. Sales outcomes run through December 12, 2026.');
add('/articles/best-b2b-cold-calling-companies-usa/',us,
  '52 booking calls came on a later attempt. Ask who tracks callbacks.');
add('/articles/best-b2b-lead-generation-companies-usa/',solo,
  'one caller logged '+e.flags+' calls marked booked from '+e.solo+' U.S. dials. Sales outcomes run through December 12, 2026.');
add('/services/msp-lead-generation/',us,
  'an IT disaster recovery provider booked 22 meetings in its first six months. The team reported 60–70% attendance.');
add('/resources/best-msp-lead-generation-companies/',solo,
  'one U.S. campaign logged '+e.flags+' calls as booked. The team confirmed '+e.held+' meetings held by December 12, 2026.');
add('/services/us-b2b-appointment-setting/',solo,
  'one caller made 2,841 U.S. dials. The campaign team confirmed attendance and sales through December 12, 2026.');
add('/compare/salesroads-vs-callbox/',solo,
  '8 meetings led to 4 quotes or proposals in one U.S. campaign. Ask each team for both counts.');
add('/services/commercial-cleaning-appointment-setting/',us,
  '42 of 201 booking calls followed an unanswered attempt in a U.S. study across industries.');
add('/us-buyer-guide/',solo,
  'the campaign team reported '+e.held+' meetings held and '+e.wins+' signed client by December 12, 2026.');
add("/services/done-for-you-b2b-lead-generation/","/resources/cold-call-to-signed-client-study/","one U.S. campaign produced 4 quoted opportunities and 1 signed client by December 12, 2026.");
add("/compare/salesroads-alternatives/","/resources/b2b-cold-calling-report/","six reps logged 201 booking calls in 24,901 U.S. dials from October 23 to December 1, 2026.");
add('/resources/best-outsourced-sdr-companies/',solo,
  'one U.S. campaign recorded 10 calls as booked and 8 meetings held. Ask providers to report both figures.');
add('/company-facts/','/resources/cold-email-vs-cold-calling-study/',
  'both paying clients in a 2026 U.S. and Canadian campaign had received an email and had not replied before the call.');
add('/live-cold-call-demo/','/research/','58 of 404 positive sales handoffs in a historical sample followed an objection.');
add('/services/b2b-lead-qualification/',solo,
  'one U.S. campaign logged 10 bookings. The team reported 8 meetings held and 4 buyers who received quotes.');
module.exports = facts;
