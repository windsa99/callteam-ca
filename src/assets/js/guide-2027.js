(function(root){
 'use strict';
 const dollars=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
 const invalid='Enter valid values within the indicated ranges.';
 const data={
 close:[99,1,0],hubspot:[90,1,1500],pipedrive:[39,1,0],freshsales:[39,1,0],zoho:[14,1,0],salesforce:[null,1,0],monday:[28,3,0]};
 const fit={phone:['close','Start with Close Growth for a native power dialer.'],pipeline:['pipedrive','Consider Pipedrive Growth plus a calling app.'],budget:['zoho','Compare Zoho Standard and Freshsales Pro for a lower CRM seat cost.'],existing:['hubspot','Evaluate the HubSpot or Salesforce setup you already own before switching.'],visual:['monday','Compare monday CRM for visual coordination and mobile calling.']};
 const complete=(v,limits)=>Object.entries(limits).every(([k,[min,max,integer]])=>typeof v[k]==='number'&&Number.isFinite(v[k])&&v[k]>=min&&v[k]<=max&&(!integer||Number.isInteger(v[k])));
 function calc(mode,v){
  if(mode==='crm'){
   if(!Object.hasOwn(data,v.provider)||!complete(v,{seats:[1,100,1],minutes:[0,20000,1],rate:[0,10,0],extra:[0,100000,0]}))return invalid;
   const [rate,min,onboard]=data[v.provider];
   const seats=v.provider==='monday'?(v.seats<=3?3:Math.ceil(v.seats/5)*5):Math.max(min,v.seats);
   const usage=v.seats*v.minutes*v.rate+v.extra;
   if(rate===null)return 'CRM subscription: request a configured quote.\nEstimated non-CRM costs: '+dollars(usage)+'/month.';
   const total=seats*rate+usage;
   return dollars(total)+' estimated monthly cost\n'+dollars(total*12+onboard)+' estimated first year · '+seats+' paid seat'+(seats===1?'':'s')+(onboard?' · '+dollars(onboard)+' onboarding':'');
  }
  if(mode==='waterfall'){
   if(!complete(v,{cost:[0,100000,0],records:[1,100000,1],returned:[0,100000,1],duplicates:[0,100000,1],wrong:[0,100000,1],unconfirmed:[0,100000,1]}))return invalid;
   const unusable=v.duplicates+v.wrong+v.unconfirmed;
   if(v.returned>v.records||unusable>v.returned)return 'Check the counts: returned cannot exceed tested records; exclusions cannot exceed returned.';
   const usable=v.returned-unusable;
   return usable+' usable number'+(usable===1?'':'s')+' · '+(usable/v.records*100).toFixed(1)+'% of tested records\n'+(usable?dollars(v.cost/usable)+' per usable number':'No usable results — cost per usable number unavailable.');
  }
  if(mode==='coldemail'){
   if(!complete(v,{contacts:[0,1000000,1],followups:[0,10,1],plan:[0,100000,0],mailboxes:[0,1000,1],boxcost:[0,1000,0],domains:[0,1000,1],domaincost:[0,1000,0],data:[0,100000,0]}))return invalid;
   const total=v.plan+v.mailboxes*v.boxcost+v.domains*v.domaincost/12+v.data;
   return (v.contacts*(1+v.followups)).toLocaleString('en-US')+' maximum sends\n'+dollars(total)+' estimated monthly cost · '+dollars(total*12)+'/year'+(v.contacts?'\n'+dollars(total/v.contacts)+' per new contact':'');
  }
  return invalid;
 }
 function mount(doc){
  const tool=doc.querySelector('.ct27-tool');if(!tool||tool.dataset.mounted)return;tool.dataset.mounted='true';
  const fields=[...tool.querySelectorAll('[data-field]')], result=tool.querySelector('[data-result]'),s=tool.querySelector('[data-suggestion]');
  const defaults=fields.map(el=>el.value);
  const update=()=>{const values=Object.fromEntries(fields.map(el=>[el.dataset.field,el.type==='number'?(el.value.trim()===''?NaN:Number(el.value)):el.value]));result.textContent=calc(tool.dataset.buyerTool,values);};
  fields.forEach(el=>{el.addEventListener('input',update);el.addEventListener('change',()=>{if(el.dataset.field==='fit'){const f=fit[el.value];s.textContent=f[1];tool.querySelector('[data-field=provider]').value=f[0];}update();});});
  tool.querySelector('[data-bd-reset]').addEventListener('click',()=>{fields.forEach((el,i)=>el.value=defaults[i]);if(s)s.textContent=fit.phone[1];update();});
  const copy=doc.querySelector('[data-copy-citation]'),status=doc.querySelector('[data-citation-status]');
  if(copy)copy.addEventListener('click',async()=>{const research=copy.closest('.bd-research');const links=[...research.querySelectorAll('.bd-sources a')].map(a=>a.href);
   const value='CallTeam Research. '+research.querySelector('.bd-period').textContent.trim()+'. '+links.join(' · ');
   try{await navigator.clipboard.writeText(value);status.textContent='Citation copied.';}catch{status.textContent='Copy blocked by your browser. Use the linked report and DOI above.';}
  });
  update();
 }
 if(typeof module!=='undefined'&&module.exports)module.exports={calc,fit};
 else if(root.document){if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',()=>mount(root.document));else mount(root.document);}
})(typeof window!=='undefined'?window:globalThis);
