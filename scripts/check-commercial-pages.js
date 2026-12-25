'use strict';
const openingOK=require('./opening-research');

// Read-only, post-render release check. Run after the site-wide link, form and AI checks.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { parseDocument, DomUtils: dom } = require('htmlparser2');
const policy = require('../config/commercial-pages.json');
const authors = Object.values(require('../src/_data/authors.json'));
const { url: origin, organizationId } = require('../src/_data/site.json');
const { isBookingUrl, bookingUrl, pageLabel } = require('../src/assets/js/booking-attribution.js');

const hash = s => createHash('sha256').update(s).digest('hex');
const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
const norm = s => clean(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const attr = (n,k) => n?.attribs?.[k] || '';
const has = (n,k) => Object.hasOwn(n?.attribs || {}, k);
const cls = (n,c) => attr(n,'class').split(/\s+/).includes(c);
const text = n => n ? clean(dom.textContent(n)) : '';
const find = (root,pred) => root ? dom.findAll(pred,root.children || []) : [];
const tags = (root,name) => find(root,n=>n.name===name);
const anchors = root => tags(root,'a').filter(n=>attr(n,'href') && text(n));
const byClass = (root,...names) => find(root,n=>names.some(c=>cls(n,c)))[0];
const byId = (root,...ids) => find(root,n=>ids.includes(attr(n,'id')))[0];
const url = href => {
  try { return href ? new URL(href,origin).href : ''; } catch { return ''; }
};
function localAsset(file) {
  const u = url(file);
  if (!u.startsWith(origin+'/assets/')) return '';
  return new URL(u).pathname;
}
function validDate(s) {
  return /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0,10)===s;
}

// Utility pages and editorial content have their own checks. Opt in unusual routes
// with data-commercial-page on main, or register a permanent URL in the policy.
function classify(route,html,digest,config=policy) {
  if (config.required.includes(route)) return 'required';
  const marked=/<main\b[^>]*\bdata-commercial-page[\s=>]|<main\b[^>]*\bdata-service=|<div\b[^>]*class="cp wave"[^>]*\bdata-review=/i.test(html);
  if (marked) return 'required';
  const old=config.legacyMarkdownSHA256Prefix[route];
  if (old) return digest?.startsWith(old) ? 'unchanged' : 'refreshed';
  if (route.startsWith('/services/') && route!=='/services/') return 'new';
  if (/^\/(?:articles|authors|case-studies|videos|resources|compare|awards|llms|assets)\//.test(route)) return '';
  if (['/','/about/','/services/','/pricing/','/research/','/should-you-hire-callteam/',
    '/b2b-appointment-setting-quote/','/b2b-cold-calling-campaign-process/',
    '/us-b2b-lead-generation-campaign-example/','/campaign-data/'].includes(route)) return '';
  if (/-(?:checker|planner|calculator|template|starter-kit|comparison|chrome-extension)\/$/.test(route)) return '';
  if (/"@type"\s*:\s*"Service"/.test(html) ||
      /(?:lead-generation|appointment-setting|outsourced-sdr|lead-reactivation|cold-calling|sales-training|sales-coaching|market-entry|-services)[^/]*\/$/.test(route)) return 'new';
  return '';
}

function inspect({route,html,markdown,record,studies,asset,fee,read}) {
  const errors=[], warnings=[];
  const check=(ok,id,message)=>{if(!ok)errors.push(id+' — '+message);};
  const canonical=origin+route;
  const doc=parseDocument(html);
  const schema=tags(doc,'script').filter(n=>attr(n,'type')==='application/ld+json').flatMap(n=>{
    const data=JSON.parse(dom.textContent(n));
    return data['@graph'] || [data];
  });
  const type=t=>schema.find(n=>n['@type']===t);
  const page=type('WebPage'), service=type('Service');
  const scripts=tags(doc,'script').map(n=>localAsset(attr(n,'src'))).filter(Boolean);
  const scriptAvailable=src=>scripts.includes(src) && asset(src);
  const copyControl=find(doc,n=>n.name==='button' && (has(n,'data-cite')||has(n,'data-copy-ref')))[0];
  const copyText=text(byClass(doc,'cp-cite'));
  // Ignore navigation, hidden content, embedded schema and contact controls as evidence.
  for (const n of find(doc,n=>['nav','footer','script','style','template','noscript','svg'].includes(n.name) ||
    has(n,'hidden') || attr(n,'aria-hidden')==='true' || /(?:display\s*:\s*none|visibility\s*:\s*hidden)/i.test(attr(n,'style')))) dom.removeElement(n);
  const main=tags(doc,'main')[0];
  const part=(key,fallback)=>find(main,n=>attr(n,'data-ct-section')===key)[0] || fallback;
  const hero=part('hero',byClass(main,'hero','mp-hero','cp-hero'));
  const heading=text(tags(hero,'h1')[0]);
  const lead=part('answer',byClass(hero,'cp-intro','reactivation-hero-lead','sdr-hero-lead','training-hero-lead') ||
    tags(byClass(hero,'appointment-answer') || hero,'p').find(n=>!cls(n,'mp-label')));
  const proof=part('proof',byClass(hero,'cp-case','wave-card','reactivation-results','appointment-proof'));
  const research=part('research',byId(main,'research','campaign-research'));
  const finding=text(byId(research,'cp-fact') || byClass(research,'wave-finding') || tags(research,'p')[0]);
  const buy=byId(main,'investment','buying-options');
  const pricing=part('pricing',byId(main,'appointment-setting-pricing','sdr-pricing') || byClass(buy,'cp-cost','wave-quote'));
  const comparison=part('comparison',byClass(buy,'cp-pair'));
  const tool=part('tool',byClass(main,'cp-tool'));
  const example=part('example',byClass(main,'cp-example') || byId(main,'service-example'));
  const media=part('video',example);
  const faq=part('faq',byId(main,'faq'));
  const about=part('about',byId(main,'about-callteam'));
  const title=text(tags(doc,'title')[0]);
  const description=attr(tags(doc,'meta').find(n=>attr(n,'name')==='description'),'content');

  // Protect the shared visual defaults. The editor still checks computed styles at two widths.
  const styles=tags(doc,'link').filter(n=>attr(n,'rel')==='stylesheet').map(n=>attr(n,'href'));
  const css=file=>{
    const src='/assets/css/'+file+'.css';
    return styles.some(href=>localAsset(href)===src) && asset(src)
      ? read(src).replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,'').toLowerCase() : '';
  };
  const base=css('style'), common=css('commercial-proof'), review=css('service-review');
  const needsReview=find(main,n=>has(n,'data-review')).length>0;
  check(styles.some(h=>h.includes('Archivo') && h.includes('Inter')) &&
    base.includes('--black:#111111') && base.includes('--orange:#ff5a1f') &&
    /\.mp-heroh1\{font-family:['"]?archivo[^}]+color:var\(--black\)/.test(common) &&
    /\.appointment-answerp:last-child\{font:400var\(--intro-size\)\/1.55['"]?inter[^}]+color:var\(--black\)/.test(common) &&
    common.includes('padding-block:var(--intro-pad)52px') && common.includes('--intro-pad:40px') &&
    common.includes('--intro-pad:20px') && common.includes('.ct-profilea') &&
    (!needsReview || review.includes('.cp.wave-card')) &&
    ![hero,tags(hero,'h1')[0],lead].some(n=>/(?:^|;)\s*(?:color|font(?:-family)?|padding-top|margin-top)\s*:/i.test(attr(n,'style'))),
    'Design','Check shared brand styles, Archivo headings, black Inter lead text, hero spacing and inline overrides.');
  if (route==='/services/trade-mission-b2b-matchmaking/') {
    // The site-wide .who section paints a light background behind white schedule text.
    const schedule=byClass(hero,'schedule');
    check(schedule && !byClass(schedule,'who') && !cls(schedule,'who'),
      'Schedule contrast','Keep the shared .who background out of the dark delegate schedule.');
  }
  if (route==='/services/sdr-training/') {
    check(/\.training-scorecard-section[^{}]*>a\{color:inherit;text-decoration:underline;text-decoration-color:var\(--orange\)/.test(review) &&
      review.includes('a:is(:hover,:focus-visible){color:var(--orange)'),
      'Design links','Restore legible scorecard links, orange underlining and keyboard focus on SDR Training.');
  }

  check(heading && tags(main,'h1').length===1 && title && description,'01 Hero',
    'Supply one service headline in the opening section, a title and a search description.');
  check(lead && text(lead).split(/\s+/).length>=8,'02 Answer','Explain what the service does for the buyer in the opening copy.');
  check(proof && find(hero,n=>n===proof).length && /\d/.test(text(proof)) &&
    anchors(proof).some(a=>url(attr(a,'href')).startsWith(origin+'/') &&
      /^\/(?:case-studies|resources|research)\/[^/]+/.test(new URL(url(attr(a,'href'))).pathname)),
    '03 Proof','Show a measurable result with a specific case study or report inside the hero.');
  const links=anchors(research).map(n=>url(attr(n,'href')));
  const study=studies.find(s=>links.includes(s.source));
  check(openingOK({route,main,hero,report:study?.source,markdown}),
    '04 Research opening','Use the exact, visible, linked CallTeam Research finding in the hero, matching the study and Markdown.');
  check(/CallTeam Research/i.test(finding) && /\d|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/i.test(finding) && /\b20\d\d\b/.test(text(research)) &&
    tags(research,'p').some(n=>text(n)!==finding && text(n).split(/\s+/).length>=8),
    '04 Research','Give a dated numerical finding from CallTeam Research and a separate practical interpretation.');
  check(study && links.includes(study.doi) && study.downloads.some(d=>links.includes(d)) &&
    page?.citation?.includes(study.source) && page?.citation?.includes(study.doi),
    '04 Citation','Match the report, DOI, dataset link and WebPage citations to one entry in llms/research.json.');
  if (has(main,'data-service') || find(main,n=>has(n,'data-review')).length) {
    check(copyControl && study && copyText.includes(study.doi) && copyText.includes(study.source),
      '04 Copy citation','Restore the copy button and make its reference match the visible research.');
  }
  if (study?.measures) {
    const m=study.measures;
    const checks=[
      [/\b([\d,]+) (?:U\.S\. )?(?:outbound )?dials\b/i,m.dials],
      [/\b([\d,]+) conversations\b/i,m.conversations],
      [/\b([\d,]+) outbound attempts\b/i,m.outboundAttempts],
      [/\b([\d,]+) booking calls\b/i,m.bookingCalls],
      [/\b([\d,]+) dials per booking\b/i,m.dialsPerBookingCall]
    ];
    for (const [pattern,expected] of checks) {
      const claim=finding.match(pattern);
      if (!claim || expected==null) continue;
      if (Number(claim[1].replaceAll(',',''))!==Number(expected))
        warnings.push('04 Research — compare “'+claim[0]+'” with '+expected+' in '+study.source+' and confirm the denominator.');
    }
  }
  const price=text(pricing);
  const quote=/\b(?:quoted by|quoted based on|custom quote|priced by|priced based on|request a quote)\b/i;
  check(price && (/(?:US\$|CA\$|CAD|USD|\$)\s*[\d,]+/i.test(price) || quote.test(price)) &&
    /list|scope|include|review|extra|session|research|team size|term/i.test(price),
    '05 Pricing','State a price and scope, or explain the factors behind a custom quote.');
  if (fee && /US\$[\d,]+/.test(price) && !price.includes(fee))
    warnings.push('05 Pricing — compare this service rate with the published base rate of '+fee+'.');
  check(tags(comparison,'h3').length>=2 && tags(comparison,'p').filter(n=>text(n)).length>=2,
    '06 Comparison','Explain at least two purchasing options with their trade-offs.');
  if (policy.evidencePages.includes(route)) {
    const evidence=part('evidence');
    const table=tags(evidence,'table')[0];
    const download=anchors(evidence).find(a=>has(a,'download'));
    const csv=localAsset(attr(download,'href'));
    const rows=tags(table,'tr').map(row=>row.children.filter(c=>['td','th'].includes(c.name)).map(text));
    const escapeCell=value=>/[",\r\n]/.test(value)?'"'+value.replaceAll('"','""')+'"':value;
    const expected=rows.map(row=>row.map(escapeCell).join(',')).join('\n');
    check(/sample|illustrative/i.test(text(evidence)) && rows.length>=2 &&
      tags(table,'th').length>=2 && rows.every(row=>row.length===rows[0].length && row.every(Boolean)) &&
      csv.endsWith('.csv') && asset(csv) && read(csv).trim().replace(/\r\n/g,'\n')===expected &&
      markdown.includes(origin+csv) && rows.every(row=>row.every(cell=>markdown.includes(cell))),
      '07 Evidence','Show a labelled work sample with the same records in HTML, Markdown and the downloadable CSV.');
    const body = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] || '';
    const inputs = body.match(/<input\b[^>]*>/gi) || [];
    // Pricing has a CSS-only toggle between two explanations of list sourcing.
    // Keep both original radio controls. No other inputs, including extra radios, are allowed.
    const expectedInputs = route === '/pricing/' ? [
      '<input type="radio" name="prospects" id="pp-have" value="ready" aria-controls="pp-ready" checked>',
      '<input type="radio" name="prospects" id="pp-need" value="sourced" aria-controls="pp-source">'
    ] : [];
    check(!tool && inputs.length === expectedInputs.length && inputs.every((tag,i) => tag === expectedInputs[i]) &&
      !/<(?:select|textarea|output|form)\b/i.test(body) &&
      !/calculat(?:or|e\b)|data-tool-script|campaign-planner|meeting-quality-check|proposal-comparison|script-checker/i.test(html) &&
      !/calculator/i.test(markdown),
      '07 Evidence','Keep calculators, tool links and estimate controls off evidence pages, including navigation.');
  } else {
    const toolScript=attr(tool,'data-tool-script') || (has(main,'data-service')?
      '/assets/js/commercial-proof.js':'/assets/js/service-review.js');
    if (!has(tool,'data-tool-script')) {
      const mode=attr(main,'data-service') || attr(find(main,n=>has(n,'data-review'))[0],'data-review');
      const counts={ai:4,fin:3,small:3,us:3,gtm:5,recover:4,hire:6,meet:5,train:5,lab:2};
      check(Object.hasOwn(counts,mode) && counts[mode]===find(tool,n=>['input','select'].includes(n.name)).length &&
        find(tool,n=>has(n,'data-reset')).length && tags(tool,'output').length,
        '07 Tool wiring','Check the shared tool mode, field count, output and reset control. For a custom tool declare data-tool-script.');
    }
    check(find(tool,n=>['input','select','textarea'].includes(n.name) && attr(n,'type')!=='hidden' && !has(n,'disabled')).length &&
      (tags(tool,'output').length || find(tool,n=>has(n,'aria-live')).length) && scriptAvailable(toolScript),
      '07 Tool','Include usable controls, a result area and the matching local calculator or scorecard script.');
  }
  check(text(tags(example,'h2')[0]) && text(tags(example,'blockquote')[0]) &&
    tags(example,'p').filter(n=>text(n)).length>=2,
    '08 Example','Show a concrete example, words a rep could use and the follow-up or handoff.');
  const video=tags(media,'video')[0];
  const src=attr(video,'src') || attr(tags(video,'source')[0],'src');
  const captions=tags(video,'track').find(x=>attr(x,'kind')==='captions');
  const videoFile=localAsset(src);
  check(video && has(video,'controls') && (videoFile ? asset(videoFile) : /^https:\/\//.test(src)) &&
    asset(localAsset(attr(captions,'src'))) && (!attr(video,'poster') || asset(localAsset(attr(video,'poster')))) &&
    anchors(media).some(a=>/transcript/i.test(text(a)) && url(attr(a,'href')).startsWith(origin+'/videos/')),
    '09 Video','Check the player, media, captions, poster and video transcript link.');
  const questions=type('FAQPage')?.mainEntity;
  const pairs=find(faq,n=>n.name==='details'||cls(n,'faq-item')).map(n=>[
    norm(text(tags(n,'summary')[0]||tags(n,'h3')[0])),norm(text(tags(n,'p')[0]))]);
  check(Array.isArray(questions) && questions.length>=2 && questions.every(q=>q.name && q.acceptedAnswer?.text &&
    pairs.some(([name,answer])=>name===norm(q.name) && answer===norm(q.acceptedAnswer.text))),
    '10 FAQs','Include buyer FAQs and make every structured question and answer match a visible pair.');
  const modified=attr(tags(about,'time')[0],'datetime');
  // A service is sold by the agency. Only validate personal attribution where it is used.
  const credits=anchors(main).filter(a=>/^\/authors\//.test(attr(a,'href')) &&
    (anchors(about).includes(a) || has(a,'data-commercial-author')));
  const writer=authors.find(a=>a.id===page?.author?.['@id']);
  const agencyOnly=!page?.author && !credits.length;
  const attributionOK=agencyOnly
    ? page?.publisher?.['@id']===organizationId
    : writer && credits.length>0 && credits.every(a=>attr(a,'href')===writer.url && text(a)===writer.name)
      && (!page.author.name || page.author.name===writer.name);
  check(text(about).includes('About CallTeam') && /B2B lead generation agency/i.test(text(about)) &&
    /Canada/.test(text(about)) && /U\.S\.|United States/.test(text(about)) &&
    anchors(about).some(n=>/^\/(?:articles|case-studies|resources)\//.test(attr(n,'href'))) &&
    validDate(modified) && page?.dateModified===modified && attributionOK,
    '11 Authority','Check the agency profile, linked evidence, date and publisher or named author credit.');
  const canon=tags(doc,'link').filter(n=>attr(n,'rel')==='canonical');
  check(!tags(doc,'meta').some(n=>/^(robots|googlebot|bingbot)$/i.test(attr(n,'name')) &&
    /\b(?:noindex|none|nosnippet)\b/i.test(attr(n,'content'))),
    '12 Indexability','Remove unintended indexing or snippet restrictions from a public service page.');
  check(canon.length===1 && attr(canon[0],'href')===canonical && page?.url===canonical &&
    service?.serviceType && service?.provider?.['@id']===organizationId &&
    tags(doc,'link').some(n=>attr(n,'type')==='text/markdown' && attr(n,'href')===canonical+'index.md') &&
    record?.canonical===canonical && record.markdown===canonical+'index.md' && record.modified===modified &&
    record.sha256===hash(markdown) && markdown.includes(canonical) && norm(markdown).includes(norm(finding)) &&
    (agencyOnly ? markdown.includes('About CallTeam') : writer && markdown.includes(writer.name)) && study && markdown.includes(study.doi),
    '12 Discovery','Keep Service/provider, canonical, attribution, study, date, HTML, Markdown and manifest in sync.');
  const bookings=anchors(main).filter(n=>isBookingUrl(attr(n,'href'),canonical));
  const placements=bookings.map(n=>clean(attr(n,'data-booking-placement')));
  const visit={entryPath:route,source:'review',medium:'test',campaign:'commercial'};
  const attributed=bookings.every((a,i)=>{
    const link=new URL(bookingUrl(attr(a,'href'),canonical,visit,placements[i]));
    const code=link.searchParams.get('utm_content') || '';
    return code.includes('|page='+pageLabel(route)+'|button='+placements[i]) && ['utm_source','utm_medium','utm_campaign'].every(key=>link.searchParams.get(key));
  });
  const trackedQuote=anchors(main).some(a=>{
    const target=url(attr(a,'href'));
    if (!target.startsWith(origin+'/b2b-appointment-setting-quote/?')) return false;
    const params=new URL(target).searchParams;
    return params.get('utm_content')===route && params.get('utm_source') && params.get('utm_campaign');
  });
  check(scriptAvailable('/assets/js/booking-attribution.js') && (placements.length>0 || trackedQuote) && attributed &&
    placements.every(Boolean) && new Set(placements).size===placements.length,
    '13 Conversion','Use a tracked CallTeam booking or attributed quote link. Check the attribution script and placement names.');
  if (text(lead).split(/\s+/).length>80) warnings.push('02 Answer — review a long opening for clarity.');
  return {errors,warnings,heading,title,description,finding,application:text(tags(research,'p')[1]),answer:text(lead)};
}

function duplicates(seen,result) {
  for (const field of ['title','heading','description','answer','finding','application']) {
    const key=field+':'+norm(result[field]);
    if (!norm(result[field])) continue;
    if (seen.has(key)) {
      const duplicate=field+' also appears on '+seen.get(key)+'. Give each buyer a page-specific explanation.';
      if (field==='title' || field==='finding') result.errors.push('Distinct content — '+duplicate);
      else result.warnings.push('Review repeated '+duplicate);
    } else seen.set(key,result.route);
  }
}

function directory(dir) {
  const read=p=>fs.readFileSync(path.join(dir,p),'utf8');
  const documents=JSON.parse(read('llms/manifest.json')).documents;
  const studies=JSON.parse(read('llms/research.json')).studies;
  const records=new Map(documents.map(r=>[new URL(r.canonical).pathname,r]));
  const routes=new Set([...records.keys(),...policy.required]);
  const fee=read('pricing/index.md').match(/from (US\$[\d,]+) per month/i)?.[1];
  const asset=p=>{
    if (!p || !p.startsWith('/assets/') || p.includes('..')) return false;
    const stat=fs.statSync(path.join(dir,p),{throwIfNoEntry:false});
    return stat?.isFile() && stat.size>0;
  };
  // Discover even a new service accidentally left out of the sitemap.
  function discover(folder,prefix='/') {
    for (const file of fs.readdirSync(folder,{withFileTypes:true})) {
      if (file.isDirectory() && !['assets','llms'].includes(file.name))
        discover(path.join(folder,file.name),prefix+file.name+'/');
      else if (file.isFile() && file.name==='index.html') routes.add(prefix);
    }
  }
  discover(dir);
  return {routes, read, records, studies, asset, fee};
}

function audit(site,config=policy) {
  const {routes,read,records,studies,asset,fee}=site;
  const seen=new Map(),checked=[],unchanged=[],errors=[],warnings=[];
  for (const route of new Set([...config.required,...routes])) {
    if (!route.startsWith('/') || route.split('/').some(segment=>segment==='..' || segment==='.') || route.includes('\\'))
      throw Error('Invalid published path '+route);
    try {
      const record=records.get(route);
      const html=read(route+'index.html');
      const kind=classify(route,html,record?.sha256,config);
      if (!kind) continue;
      if (kind==='unchanged') {
        // The preceding AI check also verifies the full hash against the rendered HTML.
        if (hash(read(route+'index.md'))===record.sha256) { unchanged.push(route); continue; }
      }
      checked.push(route);
      const markdown=record ? read(route+'index.md') : '';
      const result=inspect({route,html,markdown,record,studies,asset,fee,read});
      result.route=route;
      duplicates(seen,result);
      for (const item of result.errors) errors.push(route+' · '+item);
      for (const item of result.warnings) warnings.push(route+' · '+item);
    } catch(error) {
      errors.push(route+' · Cannot validate the published files. '+error.message);
    }
  }
  return {checked,unchanged,errors,warnings};
}

if (require.main===module) {
  const report=audit(directory(path.resolve(__dirname,'../_site')));
  console.log('Commercial pages: '+report.checked.length+' checked, '+report.unchanged.length+
    ' unchanged legacy pages, '+report.warnings.length+' advisory notes, '+report.errors.length+' errors.');
  for (const item of report.warnings) console.warn('REVIEW '+item);
  for (const item of report.errors) console.error('BLOCK '+item);
  if (report.errors.length) {
    console.error('Correct the source and rerun the build. See docs/commercial-pages.md.');
    process.exitCode=1;
  }
}
module.exports={audit,inspect,directory,classify,hash,duplicates};
