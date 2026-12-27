process.env.AWS_EXECUTION_ENV="AWS_Lambda_nodejs20.x"; // Use the bundled Amazon Linux 2023 Chromium system libraries in the isolated QA build.
const chrome=require('@sparticuz/chromium'),puppeteer=require('puppeteer-core'),fs=require('fs'),path=require('path');
const data=require('../src/_data/clutch'),{parseDocument,DomUtils}=require('htmlparser2');
const pages=['/','/awards/','/about/','/pricing/',...Object.keys(data.placements)];
const checks=[],problems=[],positions=[],blocked=[],root=path.resolve('_site');
const log=(...args)=>console.log('CTQA',...args);
const fail=(...args)=>problems.push(args.join(' '));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const assets=read('image-sitemap.xml');
for(const c of data.cards)if(!assets.includes(c.image)||!fs.existsSync(root+c.image))fail(c.id,'missing local badge');
const md=read('awards/index.md');
for(const m of ['#5','#6','#8',data.date,data.csn,data.review,data.study,...data.cards.slice(0,4).map(c=>c.url)])if(!md.includes(m))fail('MD',m);
let count=0;
for(const [,route] of read('sitemap.xml').matchAll(/<loc>https:\/\/www.callteam.ca(.*?)<\/loc>/g)){
 const txt=read(route+'index.html');
 if((txt.match(/class="ct-clutch-wordmark"/g)||[]).length!==Number(['/', '/awards/'].includes(route)))fail(route,'wordmark scope');
 if(!txt.includes('id="site-footer"')){blocked.push(route);continue}
 if((txt.match(/data-award-placement="footer"/g)||[]).length!==3||txt.includes('ct-footer-awards--four'))fail(route,'footer');
 count++;
}
log('static',count,'outside base',blocked.length,blocked.slice(0,6),problems.slice(0,10));
(async()=>{
 const browser=await puppeteer.launch({args:chrome.args,executablePath:await chrome.executablePath(),headless:true});
 const widths=[360,390,430,1024,1366,1728];let tested=0;
 const runner=async w=>{
 const page=await browser.newPage();await page.setViewport({width:w,height:w<600?844:960});
 await page.setRequestInterception(true);
 page.on('request',req=>{
  const u=new URL(req.url());if(u.protocol==='data:')return req.continue();
  if(u.origin==='https://fonts.googleapis.com'||u.origin==='https://fonts.gstatic.com')return req.continue();
  if(u.origin!=='https://www.callteam.ca'||!['stylesheet','document','script','image','font'].includes(req.resourceType()))return req.abort();
  const file=path.join(root,decodeURIComponent(u.pathname),u.pathname.endsWith('/')?'index.html':'');
  if(!file.startsWith(root+'/')||!fs.existsSync(file)||!fs.statSync(file).isFile())return req.abort();
  const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
  return req.respond({status:200,contentType:types[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
 });
 for(const route of [...pages,'/','/awards/']){
 await page.goto('https://www.callteam.ca'+route,{waitUntil:'domcontentloaded',timeout:18000});
 const r=await page.evaluate(async()=>{
 const arr=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s),box=n=>n.getBoundingClientRect(),x=[];
 const imgs=arr('img[alt^="Clutch Top Company"]');
 const logos=arr('.ct-clutch-wordmark img');
 if(logos.length!==Number(['/','/awards/'].includes(location.pathname)))x.push('placement');
 for(const logo of logos){
 await logo.decode().catch(()=>{});
 if(logo.closest('header,footer,#contact')||!logo.closest(location.pathname==='/'?'#recognition-home':'#clutch-rankings'))x.push('wrong section');
 const a=logo.closest('a'),l=box(logo),r=box(a);
 if(!logo.naturalWidth||l.width<60||Math.abs(l.width/l.height-3.528)>.04||Math.abs(l.y+l.height/2-r.y-r.height/2)>2||getComputedStyle(logo).visibility==='hidden')x.push('size or alignment');
 if(a.href!=='https://clutch.co/profile/callteam'||logo.alt!=='Clutch'||!a.getAttribute('aria-label'))x.push('link');
 }
 await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));
 await document.fonts.ready;
 let ranks=arr('.ct-rank-context,.ct-rank-board,.ct-rank-strip,.ct-rank-short,.ct-rank-world,.ct-rank-foot,.ct-rank-book,.ct-rank-finalist');
 let bad=[];
 for(const n of ranks.flatMap(n=>[n,...n.querySelectorAll('a,img,strong,small,span')])){
 const b=box(n);if(b.width<1||b.left< -2||b.right>innerWidth+2||n.clientWidth&&n.scrollWidth-n.clientWidth>3)bad.push([n.tagName,n.className,Math.round(b.width),Math.round(b.left),n.scrollWidth-n.clientWidth]);
 }
 if(imgs.some(i=>i.naturalWidth<1||box(i).width<40))x.push('tiny or broken badge '+imgs.map(i=>i.naturalWidth+'/'+Math.round(box(i).width)));
 if(bad.length)x.push('overflow '+JSON.stringify(bad.slice(0,2)));
 if(document.documentElement.scrollWidth-innerWidth>2)x.push('body+'+(document.documentElement.scrollWidth-innerWidth));
 if(arr('h1').length!==1)x.push('h1 count');
 for(const s of arr('script[type="application/ld+json"]'))try{JSON.parse(s.textContent)}catch(e){x.push('json '+e.message.slice(0,80))}
 if(!one('a[href*="calendly.com/hello-callteam/new-meeting"]'))x.push('booking');
 if(!one('script[src*="booking-attribution"]'))x.push('attribution');
 if(location.pathname==='/awards/'){
 if(arr('#award-questions details').length!==7)x.push('faq');
 if(!one('[data-booking-placement="awards-client-results"]'))x.push('new CTA');
 if(!one('#clutch-rankings')||arr('.ar-award').length!==4)x.push('legacy');
 if(arr('.ar a[href^="#"]').filter(a=>!document.getElementById(a.hash.slice(1))).length)x.push('anchor');
 one('#award-questions summary')?.click();if(!one('#award-questions details[open]'))x.push('accordion');
 }
 if(location.pathname==='/'){
 const topTen=one('#recognition-home .ct-top-ten');
 if(!topTen||topTen.textContent!=='top 10'||getComputedStyle(topTen).color!=='rgb(255, 90, 31)'||topTen.getClientRects().length!==1||parseFloat(getComputedStyle(topTen).fontSize)<20||Number(getComputedStyle(topTen).fontWeight)<700)x.push('emphasis');
 const title=one('#recognition-home strong');
 if(title.textContent!=='Ranked among the top 10 in Canada by Clutch'||box(title).height>parseFloat(getComputedStyle(title).lineHeight)*(innerWidth<400?3.1:2.1))x.push('title '+box(title).height);
 const lines={};for(const t of [title.firstChild,topTen.firstChild,title.lastChild])for(let i=0;i<t.length;i++){const r=new Range();r.setStart(t,i);r.setEnd(t,i+1);const k=Math.round(r.getBoundingClientRect().top);lines[k]=(lines[k]||'')+t.textContent[i]}
 if(typeof console!=='undefined')x.lines=Object.values(lines);
 if((box(one('#recognition-home')).top<box(one('.home-featured-case')).top)!==(innerWidth<850))x.push('wrong hero order');
 if(box(one('.home-cta-row')).bottom>box(one('#recognition-home')).top)x.push('cta moved');
 }
 const item=ranks.find(n=>!n.closest('footer'));
 return {lines:x.lines,x,inside:!!one('[data-ct-ranking]'),y:item?Math.round(box(item).top):-1,f:Math.round(box(imgs.at(-1)).width),n:imgs.length,fonts:[getComputedStyle(one('h1')).fontFamily,getComputedStyle(one('body')).fontFamily,getComputedStyle(document.documentElement).getPropertyValue('--orange')]};
 });
 if(data.placements[route]&&!r.inside)r.x.push('missing placement');
 if(r.x.length)fail(w,route,r.x.join('|'));tested++;
 if(w===390||w===1366)positions.push([route,w,r.y,r.f,r.n]);
 if(route==='/')log(w,'home',r.fonts.join('/'),r.y,r.f,JSON.stringify(r.lines));
 }
 await page.close();log(w,'passed through',pages.length+2);
 };
 for(const group of [widths.slice(0,3),widths.slice(3)])await Promise.all(group.map(runner));
 await browser.close();
 log('positions',JSON.stringify(positions.filter(r=>r[1]===390).map(r=>[r[0],r[2],positions.find(q=>q[0]===r[0]&&q[1]===1366)?.[2]])));
 const unique={};for(let p of problems){let k=p.replace(/^\d+ /,'');unique[k]=(unique[k]||0)+1}
 log('findings',JSON.stringify(unique).slice(0,3500));log('total',tested,'findings',problems.length,'pages with standard footer',count);
 if(problems.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
