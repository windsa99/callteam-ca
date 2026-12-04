"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const m = require("../src/assets/js/lead-list-model");
const sample = require("../src/_data/leadList");
function audit(text) {
  const {headers,rows} = m.parse(text);
  return m.audit(rows,m.mapHeaders(headers));
}

test("public example reconciles, keeps separate buyers, and exports only the selected queue", () => {
  const r = audit(sample.csv);
  assert.deepEqual(r.counts,[5,3,2,2]); assert.equal(r.duplicates,1); assert.equal(r.suppressed,1);
  assert.deepEqual(r.records.slice(5,7).map(x=>x.queue),[1,1]);
  assert.match(r.records[10].reasons[0],/record 1$/);
  const {rows} = m.parse(m.exportCsv(r,"1"));
  assert.equal(rows.length,3); assert.equal(rows[0][1],"Lee Rowan"); assert.equal(rows[0][6],"202-555-0110");
  assert(m.parse(m.exportCsv(r,"3")).rows.every(row=>row[6] === ""));
  const share = m.summary(r);
  for (const item of r.records) { assert(!share.includes(item.name)); assert(!share.includes(item.company)); }
  assert(!share.includes("555-"));
});

test("multi-source exclusions propagate, including unclear flag values and transitive matching identities", () => {
  const header = "FirstName,LastName,Account Name,Title,MobilePhone,Id,Email,DoNotCall,DNC Status";
  const base = "Sam,Ash,Demo,Buyer,2025550100,";
  const r = audit([header,base+"A,sam@example.com,false,",base+"B,sam@example.com,no,",base+"B,changed@example.com,no,Unknown"].join("\n"));
  assert.deepEqual(r.counts,[0,0,0,3]); assert.equal(r.suppressed,3);
});
test("all matching CRM types include the CallTeam template, including its stop flag",()=>{
  const file=fs.readFileSync(path.join(__dirname,"../src/assets/downloads/cold-calling-list-template.csv"),"utf8");
  const {headers}=m.parse(file.trim()+"\nDemo,,,,Contact");
  const result=m.mapHeaders(headers);
  for (const key of ["id","role","name","mobile","direct","office","shared","stop"]) assert(result.includes(key));
  assert.deepEqual(m.mapHeaders(["MobilePhone","JobTitle","First Name","Last Name","Associated Company","Corporate Phone","Work Direct Phone","Phone","Email Opt Out"]),["mobile","role","first","last","company","office","direct","phone","ignore"]);
});
test("switchboards and generic inboxes never merge two people solely on their phone or mailbox",()=>{
  const r = audit("Contact name,Company,Title,Mobile,Email\nJo West,Demo,Fleet,+1 2025550100,info@example.com\nLee North,Demo,Buyer,(202) 555-0100,info@example.com");
  assert.deepEqual(r.counts,[0,2,0,0]);
  assert(r.records.every(x=>x.route==="Shared line"));
});
test("a direct route wins over a shared route and an alternate route can repair malformed input",()=>{
  const r = audit("Name,Company,Title,Mobile,Work direct phone,Company phone\nJo,Demo,Fleet,invalid,(303) 555-0101 ext 44,2025550100\nLee,Demo,Buyer,,,(202) 555-0100");
  assert.deepEqual(r.counts,[1,1,0,0]);assert.match(r.records[0].phone,/ext 44/);
});
test("keeper uses the more complete row and repairs explain the missing fields",()=>{
  const r = audit("Id,Name,Company,Title,Mobile\nA,Jo,Demo,,\nA,Jo,Demo,Fleet,2025550101\nB,,,?,ext 44");
  assert.deepEqual(r.counts,[1,0,1,1]); assert.match(r.records[0].reasons.join(" "),/record 2/);
  assert(r.records[2].reasons.includes("Correct phone format"));assert.equal(r.stopMapped,false);
});
test("handles BOM, semicolon and tab delimiters, quoted separators, quotes and embedded newlines",()=>{
  assert.deepEqual(m.parse('\uFEFFName;Company\r\n"Lee; West";"A ""new""\nline"\r\n').rows,[["Lee; West",'A "new"\nline']]);
  assert.deepEqual(m.parse("First Name\tLast Name\nAlex\tHall").rows,[["Alex","Hall"]]);
  for (const bad of ['yo','A,B\n"unfinished','A,B\n1,2,3','A,B\n"hi"there,2','A,B\0']) assert.throws(()=>m.parse(bad));
});
test("10,000 rows accepted; over-limit inputs rejected; spreadsheet formulas exported as text",()=>{
  assert.equal(m.parse("Name\n"+"A\n".repeat(10000)).rows.length,10000);
  assert.throws(()=>m.parse("Name\n"+"A\n".repeat(10001)));
  assert.throws(()=>m.parse("a,".repeat(161)+"b\n1"));
  const rows=m.parse(m.exportCsv(audit('Name,Company,Title,Mobile\n=2+2,@demo,Buyer,+1 2025550100'),"all")).rows;
  assert.equal(rows[0][1],"'=2+2");assert.equal(rows[0][2],"'@demo");assert.equal(rows[0][6],"'"+ "+1 2025550100");
});
