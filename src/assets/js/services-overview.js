(() => {
  'use strict';
  const root = document.querySelector('#service-hub');
  if (!root) return;
  const el = selector => root.querySelector(selector);
  const goal = el('#sh-goal'), region = el('#sh-market'), list = el('#sh-list');
  const directory = key => el('[data-directory="'+key+'"]');
  const price = {
    us:'US$4,000/month in the U.S.',
    ca:'C$4,500/month in Canada',
    both:'US$4,000/month in the U.S. or C$4,500/month in Canada'
  };
  function render(record) {
    const option = goal.selectedOptions[0], d = option.dataset;
    const key = option.value, market = region.value, entry = key==='entryus';
    const custom = ['event','train','engine'].includes(key);
    let url = d.href, name = d.name, brief = d.brief;
    let proof = d.proof, result = d.result;
    const newList = list.value==='new', fresh = newList && ['call','recover'].includes(key);
    if (fresh) {
      const lead=goal.querySelector('option[value="lead"]').dataset;
      url=lead.href;name=lead.name;proof=lead.proof;result=lead.result;
      brief=key==='recover'?'Reactivation needs existing contacts. With a new list, start by identifying the accounts and roles to reach.':'Start with account research so callers have the right companies, people and numbers.';
    }
    if (entry) {
      const target=directory(market==='ca'?'entryca':'entryus');
      name=market==='both'?'U.S. and Canadian market entry':target.textContent;
      url=target.href;
      if(market==='both')brief='Start with one market to test demand. Compare the U.S. and Canadian programmes before committing to both.';
    }
    if (!proof) {
      const related = ({event:['webinar','Compare webinar calling'],entryus:[market==='ca'?'ca':market==='us'?'us':'entryca','See '+(market==='us'?'U.S. lead generation':'the Canadian programme')],train:['lab','Compare the Sales Execution Lab'],engine:['lab','Compare hands-on sales coaching']})[key];
      proof=directory(related[0]).href;result=related[1];
    } else result='Related campaign · '+result;
    el('#sh-contacts').hidden=custom;
    const rate=custom?({event:'Request a quote based on the number of event contacts and your follow-up window.',train:'Training is quoted by team size and coaching scope.',engine:'Project pricing depends on your CRM, markets and team size.'})[key]:
      'Managed calling starts at '+price[market]+'. '+(newList?'Add list research and verification.':list.value==='ready'?'This assumes your contacts are ready to call.':'We check your list first and quote any new data separately.');
    el('#sh-title').textContent=name;el('#sh-brief').textContent=brief;el('#sh-rate').textContent=rate;
    el('#sh-evidence').textContent=result+' →';el('#sh-evidence').href=proof;
    el('#sh-open').href=url;el('#sh-open').setAttribute('aria-label','Explore '+name);
    el('#sh-quote').hidden=custom;el('#sh-scope').hidden=!custom;
    if (record && !window.CALLTEAM_LOCAL_PREVIEW && typeof window.clarity==='function') window.clarity('event','services_finder_'+key);
  }
  [goal,list,region].forEach(control=>control.addEventListener('change',()=>render(true)));
  el('#sh-reset').addEventListener('click',()=>{for(const s of [goal,list,region])s.selectedIndex=0;render(false);goal.focus()});
  render(false);
  el('.sh-finder').classList.add('is-ready');
  const copy = el('#sh-copy');
  copy.hidden=false;
  copy.addEventListener('click',async()=>{
    const note=el('.cp-cite');
    try {await navigator.clipboard.writeText(note.textContent.trim());copy.nextElementSibling.textContent='Citation copied.'}
    catch {const r=document.createRange();r.selectNodeContents(note);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);copy.nextElementSibling.textContent='Citation selected. Use Copy on your device.'}
  });
  function reveal() {
    const target=document.getElementById(location.hash.slice(1));
    if(!target || !target.closest('.sh-directory details'))return;
    target.closest('details').open=true;
    target.scrollIntoView();
  }
  window.addEventListener('hashchange',reveal); reveal();
})();
