(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.querySelector('[data-partner]'),k=root.dataset.partner;
const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}),val=id=>$(id).value.trim(),n=id=>Number(val(id)),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const fields=[...$('inputs').querySelectorAll('input,textarea,select')],site='https://www.callteam.ca',refPattern=/^ct-[a-f0-9]{12}$/;
const cached=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem('pk1-'+key))??fallback}catch{return fallback}},save=(key,value)=>{try{sessionStorage.setItem('pk1-'+key,JSON.stringify(value))}catch{}};
const memory=window.previewState||{},state=memory.counts||cached('counts',{}),params=new URLSearchParams(location.search);
const incoming=params.get('utm_source'),ref=refPattern.test(incoming||'')?incoming:null;
const source=ref||(()=>{const old=cached('incoming',{});return !incoming&&old.end>Date.now()&&refPattern.test(old.code)?old.code:null})();
if(incoming)save('incoming',{code:ref,end:Date.now()+1800000});
if(source && !window.previewState)root.querySelectorAll('a[href*="appointment-setting-quote/?via="]').forEach(a=>a.href+='&ctref='+source);
const isNumber=f=>f.type==='number';
const metric=(value,title)=>`<span><strong>${num(value)}</strong>${title}</span>`;
const line=(name,v,color)=>`<div class="line">${color?'<i style="background:'+color+'"></i>':''}${name}<b>${esc(v)}</b></div>`;
const bar=(label,v,scale,c)=>line(label,num(v))+`<div class="meter"><i style="width:${scale?100*v/scale:0}%;background:${c}"></i></div>`;
const resetFields=()=>fields.forEach(f=>{if(f.tagName==='SELECT')f.selectedIndex=0;else f.value=f.defaultValue||''});
function download(blob,name){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.download=name;a.href=u;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
let csv=[],summary='',logo='',picture=null,logoError='',serial=0,doc,dirty=false;
const canCarry=['audit','plan','report'].includes(k);
if(canCarry)fields.filter(isNumber).forEach(f=>{if(Number.isFinite(state[f.id])){f.value=state[f.id];if(f.value!==f.defaultValue)dirty=true}});
function invalid(s){$('error').textContent=s;$('error').hidden=false;$('valid').hidden=true;summary='';doc=null;csv=[]}
function calculate(){
 $('tag').textContent=dirty?'Your inputs':k==='refer'?'For review':'Example';
 $('feedback').textContent='';
 for(const f of fields.filter(isNumber)){
  f.setAttribute('aria-invalid',!f.validity.valid);
  if(!f.validity.valid){if(f.closest('details'))f.closest('details').open=true;return invalid('Check '+f.parentNode.firstChild.textContent+'. Enter '+f.min+' to '+f.max+' in steps of '+f.step+'.')}
 }
 if(logoError)return invalid(logoError);
 let html='';const all=Object.fromEntries(fields.filter(isNumber).map(f=>[f.id,+f.value]));
 csv=fields.filter(isNumber).map(f=>[f.parentNode.firstChild.textContent,+f.value]);
 if(k==='audit'){
  const {total,dupes,skip,active,reach,book,attend}=all,eligible=total-dupes-skip-active;
  if(eligible<0)return invalid('Exclusions exceed the list by '+num(-eligible)+'. Count each record once.');

  all.leads=eligible;
  const counts=[eligible,active,dupes,skip],names=['For review','Active','Duplicate','Excluded'],col=['#ff5a1f','#161616','#96958f','#dfdcd5'];
  let previous=0;
  const stops=counts.map((c,i)=>{const s=previous;previous+=total?360*c/total:0;return col[i]+' '+s+'deg '+previous+'deg'}).join(',');
  const conversation=eligible*reach/100,booked=conversation*book/100,held=booked*attend/100;
  html=`<div class="pk-stat"><div class="ring" style="background:${total?'conic-gradient('+stops+')':'#eee'}"><div><strong>${total?num(Math.round(100*eligible/total)):0}%</strong>to review</div></div><div class="legend">${names.map((a,i)=>line(a,num(counts[i]),col[i])).join('')}</div></div>
  <div class="kicker">Reactivation estimate</div><div class="stats">${metric(conversation,'Conversations')+metric(booked,'Bookings')+metric(held,'Held meetings')}</div><p class="minor">${eligible?'Assumes '+reach+'% talk, '+book+'% of conversations book and '+attend+'% attend. Check eligibility before dialling.':'No records remain. Check the exclusions before planning calls.'} Estimates can be fractional.</p>`;
  csv.push(['For review',eligible],['Estimated conversations',conversation],['Estimated bookings',booked],['Estimated held',held]);
 }else if(k==='plan'||k==='report'){
  const {leads,tries,reps,hours,pace,weeks}=all,work=leads*tries,capacity=Math.floor(reps*hours*pace*weeks),gap=Math.max(0,work-capacity),extra=Math.ceil(100*gap/pace)/100,covered=Math.min(leads,Math.floor(capacity/tries)),max=Math.max(work,capacity);
  const action=gap&&!covered?'Add '+num(extra)+' calling hours or extend the deadline before starting the list.':gap?`Start with ${num(covered)} leads or add ${num(extra)} calling hours to cover the full list.`:work?'The full list fits. Confirm the owner and reserve time for callbacks.':'No calls planned. Confirm the eligible list first.';
  if(k==='plan'){
   html=`<div class="kicker">${gap?'Additional attempts needed':'Spare attempts'}</div><div class="pk-big">${num(gap||capacity-work)}</div>${bar('Calls planned',work,max,'#181818')+bar('Internal capacity',capacity,max,'#ff5a1f')}<div class="stats">${metric(covered,'Leads covered')+metric(extra,'Extra hours')+metric(reps*hours*pace?Math.ceil(work/(reps*hours*pace)):work?'—':0,'Weeks needed')}</div><p>${action}</p><p class="minor">Assumes steady dial pace. Stop calling once a lead has a clear outcome.</p>`;
   csv.push(['Maximum attempts',work],['Team capacity',capacity],['Shortfall',gap],['Extra hours',extra],['Complete sequences covered',covered]);
  }else{
   const by=val('by')||'Your agency',client=val('client')||'Client name',rec=val('next')||action,co=$('brand').selectedIndex===1,color=val('accent'),base=`${num(leads)} leads × ${tries} attempts over ${weeks} weeks`,supply=`${reps} reps × ${hours} hours per week × ${pace} dials per hour`;
   const audit=state.total!=null&&state.total-state.dupes-state.skip-state.active===leads?num(state.total)+' records less '+num(state.dupes)+' duplicates, '+num(state.skip)+' exclusions and '+num(state.active)+' active leads.':'';
   const own=memory.own||cached('own','');
   const link=site+'/partners/outsourced-cold-calling-for-agencies/?utm_medium=referral&utm_campaign=client_report&utm_source='+(source||(refPattern.test(own)?own:'partner_pdf'));
   doc={by,client,rec,co,color,base,supply,work,capacity,gap,extra,covered,link,audit};
   summary=[by+' • '+client,audit,base,supply,num(work)+' calls planned, '+num(capacity)+' available, '+num(gap)+' short.',rec,co?'Plan a campaign with CallTeam • '+link:''].join('\n').trim();
   html=`<div class="doc" style="border-top:6px solid ${color}">${logo?'<img alt="Agency logo" src="'+logo+'">':''}<p class="minor">${esc(by)}</p><div class="kicker">Outbound sales plan</div><h3>${esc(client)}</h3><p class="minor">${audit?audit+'<br>':''}${base}<br>${supply}</p><div class="stats">${metric(work,'Planned')+metric(capacity,'Available')+metric(gap,'Shortfall')}</div>${line('Complete sequences',num(covered))+line('Extra hours',num(extra))}<hr><br><div class="kicker">Recommendation</div><p>${esc(rec)}</p>${co?'<strong>Plan a campaign with CallTeam ↗</strong>':''}</div>`;
  }
 }else if(k==='agency'){
  const job=val('job'),who=val('owner')||'Client sales director',size=n('accounts')*n('attempts'),market=val('market'),fee=root.querySelector('[data-us]').dataset[market==='Canada'?'ca':'us'],accept=['Confirm the quote is still open, who decides and the review date.','Confirm what the visitor requested and who should attend.','Verify the use case, timing and technical decision-maker.','Confirm the buyer owns the problem and wants to discuss a change.'][$('job').selectedIndex];
  summary=[job+' • '+market,num(n('accounts'))+' contacts × '+n('attempts')+' attempts = up to '+num(size)+' dials.',accept,'Book only with agreement on a time. Route to '+who+'. Log future interest as a callback.','Starting fee with a ready list: '+fee+'/month. Confirm volume and term in writing.'].join('\n\n');
  html=`<div class="kicker">${job} · ${market}</div><div class="pk-big">${num(size)}</div><p>maximum dials in this campaign</p><p><b>Before booking</b><br>${accept}</p><p><b>Meeting owner</b><br>${esc(who)}</p><p class="minor">From ${fee}/month with a ready list. Confirm volume and term in writing.</p>`;
 }else{
  const need=val('need').toLowerCase(),join=$('role').selectedIndex,ok=$('ok').selectedIndex;
  const intro=ok?'Introduction to CallTeam':'Help with sales follow-up';
  const body=ok?`Hi [Client] and Harj,\n\nAs agreed, I’m connecting you to discuss how to ${need}. Harj, could you walk us through a first call and the notes you would return after it?\n\n${join?'I’ll join the discussion to agree on the handoff.':'I’ll leave you two to choose a time.'}`:`Hi [Client],\n\nWe discussed how to ${need}. Would you like an introduction to CallTeam? They can show you the first call and explain how they would pass interested buyers back to your team.\n\n${join?'I can join the first conversation.':'You can speak with them directly.'}`;
  summary=intro+'\n\n'+body+(ok&&$('code')&&refPattern.test(val('code'))?'\n\nPartner reference: '+val('code'):'');
  $('draft').href='mailto:'+(ok?'harj@callteam.ca':'')+'?subject='+encodeURIComponent(intro)+'&body='+encodeURIComponent(summary.slice(intro.length+2));
  html='<div class="kicker">'+(ok?'Add your client before sending':'To your client')+'</div><h3>'+intro+'</h3><div class="copytext">'+esc(body)+'</div>';
 }
 if(canCarry){Object.assign(state,all);memory.counts=state;save('counts',state)}
 $('error').hidden=true;$('valid').hidden=false;$('result').innerHTML=html;
}
$('inputs').addEventListener('input',e=>{if(e.target.id==='logo')return;dirty=true;calculate()});
$('reset').onclick=()=>{resetFields();dirty=false;picture=null;serial++;logo=logoError='';if(canCarry){for(const key in state)delete state[key];memory.counts=state;save('counts',{})}calculate()};
if($('csv'))$('csv').onclick=()=>download(new Blob(['Measure,Value\r\n'+csv.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}),'CallTeam-'+k+'.csv');
if($('logo'))$('logo').onchange=async()=>{
 const id=++serial,f=$('logo').files[0];logo=logoError='';picture=null;dirty=true;
 if(!f)return calculate();
 try{
  if(!['image/png','image/jpeg'].includes(f.type)||f.size>2097152)throw Error();
  logoError='Preparing logo…';calculate();const bitmap=await createImageBitmap(f);if(serial!==id)return;
  const c=document.createElement('canvas'),r=Math.min(1,600/bitmap.width,220/bitmap.height);c.width=Math.max(1,bitmap.width*r);c.height=Math.max(1,bitmap.height*r);
  c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);picture=c;logo=c.toDataURL();logoError='';bitmap.close()
 }catch{if(serial!==id)return;logoError='Choose a PNG or JPEG under 2 MB, or reset the example.'}calculate();
};
calculate();

// Locally rendered one-page PDF, including custom logo and Unicode labels.
if($('pdf'))$('pdf').onclick=async()=>{
 await document.fonts.ready;if(!doc)return;
 const d=doc,c=document.createElement('canvas');c.width=1836;c.height=2376;
 const a=c.getContext('2d');a.scale(3,3);
 function rect(x,y,w,h,color){a.fillStyle=color;a.fillRect(x,y,w,h)}
 function text(s,x,y,size,bold=false,width=520){a.fillStyle='#111';a.font=(bold?'900 ':'500 ')+size+'px '+(bold?'Archivo':'Inter')+',Arial';a.fillText(s,x,y,width)}
 rect(0,0,612,792,'#fff');rect(0,0,612,11,d.color);
 text(d.by,42,58,17,true,365);
 if(picture){const r=Math.min(118/picture.width,45/picture.height);a.drawImage(picture,568-picture.width*r,28,picture.width*r,picture.height*r)}
 rect(42,86,528,1,'#ccc');text('OUTBOUND SALES PLAN',42,121,11,true);text(d.client,42,172,39,true);
 text(d.base,42,203,14);text(d.supply,42,223,14);
 if(d.audit)text(d.audit,42,241,10);rect(42,250,528,98,'#f4f4f2');
 [d.work,d.capacity,d.gap].forEach((v,i)=>{text(num(v),58+i*175,300,31,true,143);text(['Planned calls','Available attempts','Call shortfall'][i],58+i*175,325,12)});
 for(const [i,v] of [d.work,d.capacity].entries()){text(i?'Team capacity':'Maximum workload',42,385+40*i,12,true);rect(184,374+40*i,386,12,'#eee');rect(184,374+40*i,386*v/Math.max(1,d.capacity,d.work),12,i?d.color:'#181818')}
 text(num(d.covered)+' complete sequences fit. Additional calling hours needed: '+num(d.extra)+'.',42,471,14);
 rect(42,497,528,1,'#ddd');text('RECOMMENDATION',42,529,11,true);
 const rec=d.rec.replace(/\s+/g,' ');let lines=[],s='';a.font='500 16px Inter,Arial';
 for(const ch of rec){if(a.measureText(s+ch).width>518){const split=s.lastIndexOf(' ');if(split>28){lines.push(s.slice(0,split));s=s.slice(split+1)}else{lines.push(s);s=''}}s+=ch}lines.push(s);
 lines.forEach((v,i)=>text(v,42,563+22*i,16));
 text('Planning estimate. Stop attempts once an outcome is clear. Actual activity may vary.',42,685,11);
 rect(42,709,528,2,d.color);
 if(d.co)text('Plan a campaign with CallTeam  →  callteam.ca',42,749,14,true);
 else text(d.by,42,749,14,true);
 text('01 / 01',521,749,11);
 const bytes=atob(c.toDataURL('image/jpeg',0.96).split(',')[1]),contents='q 612 0 0 792 0 0 cm /P Do Q';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
 '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /P 4 0 R >> >> /Contents 5 0 R '+(d.co?'/Annots [6 0 R]':'')+' >>',
 '<< /Type /XObject /Subtype /Image /Width 1836 /Height 2376 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n'+bytes+'\nendstream',
 '<< /Length '+contents.length+' >>\nstream\n'+contents+'\nendstream'];
 if(d.co)objects.push('<< /Type /Annot /Subtype /Link /Rect [40 28 432 65] /Border [0 0 0] /A << /S /URI /URI ('+d.link+') >> >>');
 let out='%PDF-1.4\n',offset=[0];objects.forEach((o,i)=>{offset.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 const x=out.length;out+='xref\n0 '+offset.length+'\n0000000000 65535 f \n'+offset.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF';
 download(new Blob([Uint8Array.from(out,v=>v.charCodeAt(0))],{type:'application/pdf'}),'Sales-Plan.pdf')
};

// Each widget is an isolated srcdoc document with no shared storage or remote dependencies.
function runWidget(i){
 const D=id=>document.getElementById(id),fields=[...document.querySelectorAll('input,textarea')],f=x=>x.toLocaleString('en-US',{maximumFractionDigits:2});
 function update(){
  const show=s=>D('out').textContent=s;
  if(fields.some(e=>!e.validity.valid))return show('Check all values. Use whole counts, non-negative costs and percentages up to 100.');
  const [a,b,c,d]=fields.map(e=>Number(e.value));
  switch(i){
  case 0:return show(f(a*b*c*d/1e6)+' estimated held meetings from '+f(a*b/100)+' conversations.');
  case 1:return show(a?f(100*(b*c-a)/a)+'% ROI · $'+f(b*c-a)+' net contribution after calling costs.':'Enter a positive cost to calculate ROI.');
  case 2:return show(f(Math.floor(a*b*c))+' weekly attempts · '+f(Math.floor(a*b*c/d))+' full sequences per week.');
  case 3:return show('$'+f(a+b+c*12+d)+' first-year cost · $'+f((a+b+c*12+d)/12)+' monthly equivalent.');
  case 4:return show(f((a+2*b+c*d)/60)+' caller hours · '+f(a+b+c)+' leads. Includes one call per lead.');
  case 5:{
   const v=fields[0].value.trim(),words=v?v.split(/\s+/).length:0,q=(v.match(/\?/g)||[]).length;
   show(!words?'Paste a sample opener to begin.':words+' words · '+q+' question marks. '+(words>45?'Try a shorter opening. ':'')+(!q?'Ask one question about the buyer’s situation.':q>1?'Save the second question for their reply.':/\b(you|your)\b/i.test(v)?'Pause for a reply after the question.':'Try a question about the buyer’s own team.'));break;
  }}
 }
 fields.forEach(e=>e.oninput=update);update();
}
const models=[
 [['Eligible leads',500],['Conversation %',20,100],['Booked % of talks',10,100],['Attendance %',80,100]],
 [['Campaign cost ($)',4000],['New clients',2],['Gross profit per client ($)',3500]],
 [['Reps',2],['Hours per rep / week',12,168],['Dials per hour',20,300],['Attempts per lead',4,20,1]],
 [['Annual salary ($)',60000],['Benefits and payroll ($/yr)',12000],['Monthly tools ($)',450],['Hiring and training ($)',6000]],
 [['Demo requests',15],['Quote requests',10],['Other leads',75],['Minutes per other lead',4,240]],
 []];
function randomRef(){return 'ct-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>v.toString(16).padStart(2,'0')).join('')}
function generate(){
 const code=val('code'),valid=refPattern.test(code);
 $('code').setCustomValidity(valid?'':'Use ct- followed by 12 lower-case hexadecimal characters.');
 $('code').setAttribute('aria-invalid',String(!valid));
 const dest=$('dest'),tool=$('tool'),i=tool?.selectedIndex;
 const route=dest?dest.value:['/partners/','/partners/outsourced-cold-calling-for-agencies/','/partners/sales-capacity-planner/','/partners/sales-capacity-planner/','/partners/outsourced-cold-calling-for-agencies/','/partners/'][i];
 const url=site+route+'?utm_source='+code+'&utm_medium=referral&utm_campaign=partner_'+(dest?'introduction':'tools')+'&utm_content='+(dest?'shared_link':['reactivation','roi','capacity','sdr','trade_show','script'][i]);
 root.querySelectorAll('[data-copy="link"],[data-copy="snippet"],#saveWidget').forEach(b=>b.disabled=!valid);
 if(!valid){if(dest){$('link').value='';calculate();}else{$('snippet').value='';$('widget').textContent='Check the reference or generate another.'}return}
 save('own',code);memory.own=code;
 if(dest){$('link').value=url;calculate();return}
 const name=val('tool'),color=val('colour'),intro=['Use your own funnel rates.','Use matching periods and one currency.','Use hours after meetings and admin.','One rep, one currency. Include variable pay in salary.','Allow 10 min per demo and 15 per quote. Count each lead once.','A quick English writing check. Leave out personal details.'][i];
 const inputs=i===5?'<label>Opening line<textarea rows="4" maxlength="900">Hi, I’m calling about your trade show. Who follows up when a visitor requests a quote?</textarea></label>':models[i].map(([l,v,max=10000000,min=0])=>`<label>${l}<input type="number" value="${v}" min="${min}" max="${max}" step="${l.includes('%')||l.includes('$')||l.includes('Hours')?0.01:1}" required></label>`).join('');
 const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title><style>*{box-sizing:border-box}body{background:white;color:#141414;font:15px/1.4 system-ui,Arial,sans-serif;margin:0;padding:22px;border-top:6px solid ${color}}h2{font-size:24px;line-height:1.1;letter-spacing:-.04em;margin:0}p{font-size:13px}section{display:grid;grid-template-columns:1fr 1fr;gap:12px}label{font-size:13px;font-weight:600;display:flex;flex-direction:column;justify-content:end;min-width:0}label:has(textarea){grid-column:1/-1}input,textarea{font:16px system-ui,Arial,sans-serif;background:white;color:#151515;padding:9px;border:1px solid #bbb;border-radius:5px;width:100%;margin-top:5px}output{font-weight:650;display:block;padding:12px;margin:16px 0;background:#f5f5f3;border-left:4px solid ${color}}a{color:inherit;font-size:14px;font-weight:bold;text-underline-offset:4px}footer{font-size:12px;margin-top:10px}button{background:none;border:none;text-decoration:underline;cursor:pointer}</style><h2>${name}</h2><p>${intro}</p><section>${inputs}</section><output id="out" aria-live="polite"></output><a href="${esc(url)}" target="_blank" rel="noopener">${['Audit your leads','Discuss a campaign','Plan your workload','Compare calling capacity','Scope event follow-up','Explore partner tools'][i]} ↗</a><footer>Powered by CallTeam · Planning example</footer><script>(${runWidget.toString()})(${i})<\/script></html>`;
 const iframe=document.createElement('iframe');iframe.title=name+' by CallTeam';iframe.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox');iframe.style.cssText='width:100%;height:500px;border:1px solid #ddd;border-radius:12px;background:#fff';iframe.srcdoc=page;
 $('widget').replaceChildren(iframe);$('snippet').value=iframe.outerHTML;
}
if($('code')){
 $('code').value=memory.own||cached('own',null)||randomRef();
 $('newcode').onclick=()=>{$('code').value=randomRef();generate()};
 ['code','dest','tool','colour'].forEach(id=>{if($(id))$(id).oninput=generate});
 if($('saveWidget'))$('saveWidget').onclick=()=>download(new Blob(['<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+$('snippet').value],{type:'text/html'}),'CallTeam-Widget.html');
 generate();
}
root.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const type=b.dataset.copy,txt=type==='summary'?summary:type==='cite'?'CallTeam Research. 2027 B2B Cold Calling Report. https://www.callteam.ca/resources/b2b-cold-calling-report/ • https://doi.org/10.5281/zenodo.24895572':$(type).value;
 const status=b.parentElement.querySelector('.msg')||document.createElement('span');status.className='msg';status.role='status';b.parentElement.append(status);
 try{await navigator.clipboard.writeText(txt);status.textContent='Copied';setTimeout(()=>status.textContent='',2400)}
 catch{status.textContent='Select and copy below.';const box=document.createElement('textarea');box.readOnly=true;box.value=txt;status.append(box);box.select()}
});
})();
