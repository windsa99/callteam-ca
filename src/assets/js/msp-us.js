(() => {
 const page=document.querySelector('.ms-page');
 if(!page)return;
 const copy=page.querySelector('#sg-copy-resource');
 if(copy){
   copy.hidden=false;
   copy.addEventListener('click',async()=>{
     const source=page.querySelector('#sg-resource-text');
     const status=page.querySelector('#sg-copy-status');
     const text=Array.from(source.children,(li,i)=>(i+1)+'. '+li.textContent.trim()).join('\n');
     try{await navigator.clipboard.writeText(text);status.textContent='Five questions copied.'}
     catch{
       const r=document.createRange();r.selectNodeContents(source);
       const s=window.getSelection();s.removeAllRanges();s.addRange(r);
       status.textContent='Questions selected. Use Copy on your device.';
     }
   });
 }
 const filters=page.querySelector('[data-us-filters]');
 if(filters){
   const status=document.createElement('span'); status.className='ms-announce';
   status.setAttribute('role','status');filters.after(status);
   filters.addEventListener('click',()=>{
     const guide=!!page.querySelector('#compare');
     const matches=Array.from(page.querySelectorAll('[data-group]:not([hidden]) th'),el=>el.textContent.trim());
     status.textContent=(guide?'Showing providers. ':'Showing sample accounts. ')+matches.join(', ')+'.';
   });
 }
})();
