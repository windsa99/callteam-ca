'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const client = require('../../src/_data/dialToClientStudy.json');
const fleet = require('../../src/_data/albertaFleetUpdate.json');
const attendance = require('../../src/_data/appointmentOutcomes');
const site = require('../../src/_data/site.json');
const fmt = n => n.toLocaleString('en-US');
const source = '/resources/b2b-cold-calling-report/';
const canada = '/resources/canadian-b2b-cold-calling-report/';
const funnel = '/resources/cold-call-to-signed-client-study/';
const update = '/resources/2027-b2b-appointment-setting-outcomes-report/';
const assertHas = (str, value, page) =>
  assert(str.includes(String(value)), page + ' is missing evidence: ' + value);

// The first numeric columns in these published files precede any quoted notes.
function evidence(dir, pages) {
  const table = file => fs.readFileSync(path.join(dir,file),'utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
  const usFile = '/assets/downloads/2027-cold-calling-benchmark-data.csv';
  const caFile = '/assets/downloads/canadian-b2b-cold-calling-report-2027.csv';
  const us = table(usFile), ca = table(caFile), ab = table(fleet.csvPath);
  const usRow = (group,label) => us.find(r=>r[0]===group && r[1]===label);
  const caVal = label => +ca.find(r=>r[3]===label)[4];
  const count = label => +usRow('Call funnel',label)[2];
  const dials=count('Dials'), booked=count('Meetings');
  for(const label of ['Dials','Connects','Conversations','Meetings']) {
    assert.equal(us.filter(r=>r[0].startsWith('Week starting') && r[1]===label).reduce((a,r)=>a+Number(r[2]),0),count(label),'Weekly total for '+label);
  }
  const after=usRow('Rates','Earlier no-answer in same sequence');
  const pct=(+after[4]/booked*100).toFixed(1)+'%';
  assert.equal(+after[5],booked);
  assert.equal(parseFloat(after[2]),parseFloat(pct));
  assert.equal(Number(usRow('Efficiency','Dials per booking record')[2]),Number((dials/booked).toFixed(2)));
  const perBooking=Math.round(dials/booked);
  const caDials=caVal('Outbound attempts'),caFlags=caVal('Outbound calls marked booked');
  const caRate=Math.round(caDials/caFlags);
  assert.equal(caRate,caVal('Outbound attempts per booking call'));
  const nov=attendance.snapshots[0], end=attendance.latest;
  assert.equal(nov.booked,caVal('Campaign meetings booked'));
  assert.equal(nov.held,caVal('Meetings confirmed held'));
  for(const [label,value] of [['Campaign meetings booked',end.booked],['Meetings confirmed held',end.held]]) {
    const row=ab.find(r=>r[1]===attendance.start&&r[2]===end.cutoff&&r[3]===label);
    assert(row, 'Missing fleet data for '+label);
    assert.equal(+row[4],value);
  }
  const stages=client.funnel.map(f=>f.count);
  assert.equal(client.attempts.reduce((n,a)=>n+Number(a.dials.replaceAll(',','')),0),Number(client.dialsDisplay.replaceAll(',','')));
  assert.equal(client.attempts.reduce((n,a)=>n+a.booked,0),stages[0]);
  const rows=[];
  function add(id,url,period,summary,caution,doi,data,values) {
    const page=pages.get(url);
    assert(page,'Missing study '+url);
    for(const v of values) assertHas(page.text,v,url);
    const link='https://doi.org/'+doi;
    assertHas(pages.get('/research/').text,link,'Research index');
    for(const f of data) if(f.startsWith('/')) assert(fs.existsSync(path.join(dir,f)),f);
    rows.push({id,source:site.url+url,markdown:site.url+url+'index.md',period,summary,caution,doi:link,downloads:data.map(f=>new URL(f,site.url).href)});
  }
  const schema=pages.get(source).datasets.find(d=>d.identifier?.includes('zenodo'));
  const [start,finish]=schema.temporalCoverage.split('/');
  add('us-six-reps',source,[start,finish],
      'Six reps logged '+fmt(dials)+' U.S. dials and '+booked+' calls marked booked, about '+perBooking+' dials per booking record. '+after[4]+' of '+booked+' ('+pct+') followed an earlier unanswered dial.',
      'A booking flag records rep activity. Attendance and unique appointments were outside this study. The percentage uses booking calls as its denominator.',
      schema.identifier.split('doi.org/')[1],[usFile],[fmt(dials),fmt(count('Connects')),fmt(count('Conversations')),booked,perBooking+' dials',after[4]+' of '+booked,pct,schema.identifier]);
  add('us-one-caller',funnel,[client.callStart,client.callEnd],
      'One caller logged '+client.dialsDisplay+' dials and '+stages[0]+' booking calls. The campaign reported '+stages[1]+' meetings held, '+stages[3]+' quotes or proposals and '+stages[4]+' signed client by '+client.outcomeCutoff+'.',
      'The U.S. observation windows overlap. Keep the two samples separate.',client.archive.doi,[client.archive.funnelUrl,client.archive.attemptsUrl],[client.dialsDisplay,client.archive.doi,...stages]);
  add('alberta-november',canada,[ca[0][1],ca[0][2]],
      'One Alberta campaign logged '+fmt(caDials)+' attempts and '+caFlags+' outbound booking calls, about '+caRate+' attempts each.',
      'The '+nov.booked+' campaign bookings include inbound responses. '+nov.held+' were confirmed held by '+nov.cutoff+'.',
      '10.5281/zenodo.24771557',[caFile],[fmt(caDials),caFlags,caRate,nov.booked,nov.held,'10.5281/zenodo.24771557']);
  add('alberta-follow-up',update,[attendance.start,end.cutoff],
      'The Alberta campaign recorded '+end.booked+' bookings including inbound responses and '+end.held+' confirmed meetings held by '+end.cutoff+'.',
      'This cumulative update includes November. Some appointments were still pending at the cutoff.',
      fleet.doi,[fleet.csvPath,attendance.downloadPath],[end.booked,end.held]);
  const historicalFile='/assets/downloads/callteam-calling-outcomes.csv';
  const outcomes=table(historicalFile).filter(r=>r[0]==='2');
  assert.equal(outcomes.reduce((sum,row)=>sum+Number(row[3]),0),69648);
  assert(outcomes.every(row=>row[4]==='69648'));
  add('historical-calling-results','/research/',['2023-10-09','2026-03-25'],
      'One caller logged 25.8 to 136.0 conversations or transfers per 1,000 estimated dials across eligible accounts. The comparison covers 56,037 of 69,648 estimated dials.',
      'Includes transfers and repeat attempts. These are historical records, not a booking rate or an industry average.',
      '10.5281/zenodo.25435853',[historicalFile,'/assets/downloads/callteam-b2b-cold-calling-benchmarks.pdf'],
      ['56,037','69,648','58.7','35,322','5,045','29,281']);
  rows[rows.length-1].measures={estimatedDials:69648,comparisonDials:56037,minimumDialsPerAccount:1000,
    conversationsOrTransfers:5045,voicemailOutcomes:35322,accountRatePerThousand:{min:25.8,q1:47.4,median:58.7,q3:87.2,max:136.0}};
  const sampleDials=Number(client.dialsDisplay.replaceAll(',',''));
  rows[0].measures={dials,connects:count('Connects'),conversations:count('Conversations'),bookingCalls:booked,
    dialsPerBookingCall:perBooking,bookingCallsFollowingNoAnswer:+after[4],percentOfBookingCallsFollowingNoAnswer:parseFloat(pct)};
  rows[1].measures={dials:sampleDials,bookingCalls:stages[0],campaignReported:{asOf:client.outcomeCutoff,held:stages[1],quoted:stages[3],signed:stages[4]}};
  rows[2].measures={outboundAttempts:caDials,outboundBookingCalls:caFlags,attemptsPerBookingCall:caRate,bookedIncludingInbound:nov.booked,confirmedHeld:nov.held};
  rows[3].measures={bookedIncludingInbound:end.booked,confirmedHeld:end.held,includes:rows[2].id};
  const requireClaims=(route,claims)=>{
    const text=pages.get(route).text;
    for(const claim of claims)assertHas(text,claim,route);
  };
  requireClaims(source,['averaged '+perBooking+' dials',fmt(dials)+' outbound calls',
    '**Calls marked booked** '+booked,'**Outbound dials** '+fmt(dials),
    '| Dialer connect rate | '+(100*count('Connects')/dials).toFixed(2)+'%',
    '| Conversations that booked | '+(100*booked/count('Conversations')).toFixed(2)+'%']);
  requireClaims('/research/',[
    fmt(dials)+' dials ÷ '+booked+' calls marked booked** '+perBooking,
    fmt(caDials)+' attempts ÷ '+caFlags+' calls marked booked** '+caRate,
    client.dialsDisplay+' dials ÷ '+stages[0]+' calls marked booked** '+Math.round(sampleDials/stages[0])]);
  requireClaims('/resources/us-cold-calling-benchmarks/',[
    '| Full study | '+fmt(dials)+' | '+fmt(count('Conversations'))+' | '+booked+' | '+perBooking+' |']);
  requireClaims(funnel,['**Calls marked booked** '+stages[0],'**Meetings attended** '+stages[1],
    '**Opportunities quoted** '+stages[3],'**Client signed** '+stages[4]]);
  requireClaims(canada,['| Alberta campaign | '+caRate+' | '+fmt(caDials)+' attempts ÷ '+caFlags+' outbound calls']);
  requireClaims(update,['**Meetings booked** '+end.booked,'**Confirmed held** '+end.held]);
  const price=pages.get('/pricing/').text.match(/from (US\$[\d,]+) per month/i)?.[1];
  assert(price,'Monthly fee missing on pricing page');
  requireClaims('/services/b2b-cold-calling/',['From '+price+' / month']);
  const scale=pages.get('/').text.match(/([\d,]+\+) calls made ([\d,]+\+) clients served/);
  assert(scale,'Check home page totals');
  for(const route of ['/pricing/','/about/'])requireClaims(route,['**Calls made** '+scale[1],'**Clients served** '+scale[2]]);
  for(const [route, page] of pages) {
    if (page.text.includes(scale[1])) {
      assert(page.text.includes(scale[1]+' calls made') || page.text.includes('**Calls made** '+scale[1]),
        route+' must use the same call count label as the homepage');
    }
  }
  // Include the permanent record only once its authenticated DOI is on the study and the Research hub.
  const mixed = require('../../src/_data/emailPhoneStudy.json');
  const entry = pages.get(mixed.route);
  assert(entry,'Missing mixed-market follow-up study');
  for (const claim of ['11 of 12','91.7%','5 of 6','2 of 5','40%','1,200','1,500','Canada','U.S.']) assertHas(entry.text,claim,mixed.route);
  if(mixed.archiveDoi) {
    assert.match(mixed.archiveDoi,/^10\.5281\/zenodo\.\d+$/);
    assert(!rows.some(r=>r.doi.endsWith('/'+mixed.archiveDoi)), 'Reuse of a separate study DOI');
    add('email-phone-followup',mixed.route,[mixed.start,mixed.through],
      'CallTeam booked 11 meetings by phone and one by email. Six of those 11 meetings took place. Five buyers got proposals and two signed and paid.',
      'Self-reported U.S. and Canadian campaign. Channels overlapped. No country-level rates or incremental effect were measured.',
      mixed.archiveDoi,['/assets/downloads/callteam-email-phone-v1.csv','/assets/downloads/callteam-email-phone-v1.json'],
      [mixed.archiveDoi,'11 of 12','2 of 5']);
    rows[rows.length-1].measures = {phoneBookings:mixed.phoneBookings,emailBookings:mixed.emailBookings,heldPhone:mixed.phoneHeld,proposals:mixed.proposalsFromHeld,paid:mixed.signedPaidFromProposals};
  }
  return rows;
}
module.exports = evidence;
