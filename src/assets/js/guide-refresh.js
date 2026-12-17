(function(root){
'use strict';
const dollars=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n+Number.EPSILON);
const range=(n,min,max,integer=false)=>Number.isFinite(n)&&n>=min&&n<=max&&(!integer||Number.isInteger(n));
function calc(mode,v){
 const bad='Enter valid values within the limits shown.';
 if(mode==='zoominfo'){
  if(!range(v.cost,0,100000)||!range(v.tested,1,100000,true)||!range(v.usable,0,v.tested,true))return bad;
  return v.usable?dollars(v.cost/v.usable)+' per confirmed number · '+(100*v.usable/v.tested).toFixed(1)+'% coverage':'No confirmed numbers · cost per confirmed number unavailable';
 }
 if(mode==='fieldcrm'){
  if(!range(v.cost,0,1000000)||!range(v.reps,1,1000,true)||!range(v.rate,.01,10000)||!range(v.weeks,1,52,true))return bad;
  const minutes=v.cost/v.weeks/v.rate*60;return (minutes/v.reps).toFixed(1)+' minutes per rep per week · '+minutes.toFixed(1)+' team minutes';
 }
 return bad;
}
function mount(doc){
 doc.querySelectorAll('[data-refresh-tool]').forEach(form=>{
  const update=()=>{const fields=Array.from(form.querySelectorAll('input'));const v=Object.fromEntries(fields.map(f=>[f.name,f.value.trim()===''?NaN:Number(f.value)]));form.querySelector('output').textContent=calc(form.dataset.refreshTool,v)};
  form.addEventListener('input',update);form.querySelector('[data-refresh-reset]').addEventListener('click',()=>{form.querySelectorAll('input').forEach(f=>f.value=f.defaultValue);update();});update();
 });
 doc.querySelectorAll('[data-copy-citation]').forEach(button=>button.addEventListener('click',async()=>{
 const research=button.closest('.bd-research');const status=research.querySelector('[data-citation-status]');const citation='CallTeam Research. '+research.querySelector('.bd-period').textContent.trim()+'. '+Array.from(research.querySelectorAll('.bd-sources a'),a=>a.href).join(' · ');
 try{await navigator.clipboard.writeText(citation);status.textContent='Citation copied.';}catch{status.textContent='Copy was blocked. Use the report and DOI links above.';}
 }));
}
if(typeof module!=='undefined'&&module.exports)module.exports={calc};else if(root.document){root.document.readyState==='loading'?root.document.addEventListener('DOMContentLoaded',()=>mount(root.document)):mount(root.document);}
})(typeof window!=='undefined'?window:globalThis);
