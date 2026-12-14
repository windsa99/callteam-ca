'use strict';
// Keep each cohort separate. The US calculator and this article read the same totals.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const us = require('./usCallingStudy');
const client = require('./dialToClientStudy.json');
const fmt = n => n.toLocaleString('en-US');
const asTime = n => Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const percent = (a,b,d=1) => (100*a/b).toFixed(d)+'%';
const usFile = '/assets/downloads/2027-cold-calling-benchmark-data.csv';
const abFile = '/assets/downloads/canadian-b2b-cold-calling-report-2027.csv';
// These two aggregate exports have simple fields before the quoted notes.
const read = (filename, columns) => fs.readFileSync(path.join(__dirname,'..',filename),'utf8')
  .trim().split(/\r?\n/).slice(1).map(row=>row.split(',').slice(0,columns));
const u = read(usFile,6), a = read(abFile,8);
function only(rows, test) {
  const matches = rows.filter(test);
  assert.equal(matches.length,1,'Missing or duplicate research measure');
  return matches[0];
}
function count(n){
  assert(Number.isSafeInteger(+n) && +n>0,'Invalid research count');
  return +n;
}
const measure = name => only(u,r=>r[1]===name);
const alberta = name => count(only(a,r=>r[3]===name)[4]);
const {Dials,Conversations,Meetings} = us.counts;
const follow = measure('Earlier no-answer in same sequence');
const after = count(follow[4]);
const times = ['25th percentile','median','75th percentile'].map(v=>count(measure('Booking-call duration '+v)[2]));
assert(times[0]<=times[1] && times[1]<=times[2]);
assert.equal(count(follow[5]),Meetings);
assert.equal(follow[2],percent(after,Meetings,2));
assert.equal(measure('Dials per booking record')[2],(Dials/Meetings).toFixed(2));
const tries = alberta('Outbound attempts'), booked = alberta('Outbound calls marked booked');
assert.equal(Math.round(tries/booked),alberta('Outbound attempts per booking call'));
assert(a.every(row=>row[1]==='2026-11-02' && row[2]==='2026-11-30'));
const [flags,held,qualified,quotes,wins] = client.funnel.map(r=>count(r.count));
const week = date => only(us.weeks,row=>row.date===date);
const goal = n => Math.ceil(n*Dials/Meetings);
const facts = {
  usFile, abFile, calls:fmt(Dials), books:Meetings, per:us.perBooking, exact:(Dials/Meetings).toFixed(2),
  rate:us.dialRate+'%', convRate:us.conversationRate+'%', conversations:fmt(Conversations),
  after, follow:percent(after,Meetings), median:asTime(times[1]), low:asTime(times[0]), high:asTime(times[2]),
  mins:Math.floor(times[1]/60),secs:times[1]%60,
  tries:fmt(tries), outbound:booked, abPer:Math.round(tries/booked), abTotal:alberta('Campaign meetings booked'),
  abHeld:alberta('Meetings confirmed held'), abRate:percent(booked,tries,2),
  solo:client.dialsDisplay,flags,held,qualified,quotes,wins, share:percent(qualified,flags,0), heldShare:percent(qualified,held,0),
  first:week('2026-11-16'),second:week('2026-11-23'),
  plans:[1,5,10,20].map(n=>({n,total:fmt(goal(n)),daily:fmt(Math.ceil(goal(n)/5))}))
};
// Front matter stays plain text. Only opt-in article fields use this interpolation.
function fill(text){
  return text.replace(/\[\[(\w+)\]\]/g,(_,key)=>{
    assert(Object.hasOwn(facts,key)&&['number','string'].includes(typeof facts[key]),'Unknown field '+key);
    return String(facts[key]);
  });
}
module.exports = {...facts,fill, cards:rows=>rows.map(r=>({...r,title:fill(r.title),text:fill(r.text)})),
  answers:rows=>rows.map(r=>({...r,answer:fill(r.answer)}))};
