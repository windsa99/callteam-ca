"""Notify only after a verified production deployment. Default mode is offline."""
from pathlib import Path
import argparse, json, os, re, subprocess, urllib.request, urllib.error
import sys
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

HOST = 'www.callteam.ca'
REPOSITORY = 'windsa99/callteam-ca'
KEY = '8bd99e9ff44245801d2c34db41e12ec7'
ORIGIN = 'https://' + HOST
ENDPOINT = 'https://api.indexnow.org/indexnow'
ROOT = Path(__file__).resolve().parents[2]
CT = HOST == 'www.callteam.ca'
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args): return None

def fetch(url, payload=None):
    req = urllib.request.Request(url, data=payload, headers={'Content-Type':'application/json; charset=utf-8'} if payload else {})
    try:
        with urllib.request.build_opener(NoRedirect).open(req,timeout=20) as response:
            return response.status,response.read(8_000_000),response.headers
    except urllib.error.HTTPError as error:
        return error.code, b'', error.headers

def safe(path):
    if not re.fullmatch(r'/[a-zA-Z0-9_./~-]*', path) or '//' in path or any(x in ('.','..') for x in path.split('/')):
        raise ValueError('Invalid site path')
    if CT and not path.endswith('/'): raise ValueError('Expected CallTeam page path')
    if not CT and path not in ('/', '/articles','/track-my-employer') and not path.endswith('.html'):
        raise ValueError('Expected Grind Hotline page path')
    return ORIGIN + path

def urls(xml):
    root=ET.fromstring(xml)
    locs={node.text for node in root.findall('{*}url/{*}loc')}
    if not locs or any(not u or not u.startswith(ORIGIN + '/') for u in locs):
        raise ValueError('Sitemap is empty or has a different origin')
    return locs

def page_for(file,content):
    if CT:
        if not re.fullmatch(r'src/(?!_|assets/).+\.(?:njk|md|html)', file): return None
        parts=content.split('---',2)
        if len(parts)<3 or parts[0].strip(): return None
        for field in ('permalink','canonicalUrl'):
            match=re.search(r'^'+field+r"""\s*:\s*["']?([^"'\s]+)["']?\s*$""",parts[1],re.M)
            if match and '{' not in match[1]:
                value=match[1].removeprefix(ORIGIN)
                if value in ('/robots.txt','/sitemap.xml','/video-sitemap.xml') or value.endswith(KEY+'.txt'):return None
                if value.endswith('/') and value.startswith('/'):return safe(value)
        return safe('/') if file=='src/index.njk' else None
    if not re.fullmatch(r'(?:author/)?[a-zA-Z0-9_.~-]+\.html',file):return None
    return safe({'index.html':'/','track-my-employer.html':'/track-my-employer'}.get(file,'/'+file))

def git(*args):
    return subprocess.check_output(['git',*args],cwd=ROOT).decode('utf-8')

def changed(base):
    if not re.fullmatch('[0-9a-f]{40}',base): raise ValueError('Expected full base commit')
    subprocess.run(['git','merge-base','--is-ancestor',base,'HEAD'],cwd=ROOT,check=True)
    delta=git('diff','--no-renames','--name-status','-z',base,'HEAD').split('\0')[:-1]
    before=set();after=set()
    for status,file in zip(delta[::2],delta[1::2]):
        if not file.endswith(('.html','.njk','.md')) or file.startswith('.') or (CT and not file.startswith('src/')): continue
        if status in ('M','D'):
            u=page_for(file,git('show',base+':'+file))
            if u: before.add(u)
        if status in ('M','A'):
            u=page_for(file,git('show','HEAD:'+file))
            if u: after.add(u)
    return after,before-after

class Metadata(HTMLParser):
    def __init__(self):
        super().__init__(); self.canonical=[]; self.blocked=False; self.html=False; self.refresh=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='html': self.html=True
        if tag=='meta' and (a.get('http-equiv') or '').lower()=='refresh': self.refresh=True
        if tag=='link' and 'canonical' in (a.get('rel') or '').lower().split():
            self.canonical.append(a.get('href'))
        if tag=='meta' and (a.get('name') or '').lower() in ('robots','bingbot'):
            self.blocked |= bool(re.search(r'\b(noindex|none)\b', (a.get('content') or '').lower()))

def check(page,url):
    status,body,headers=page
    if status!=200: raise ValueError(f'Page returned {status} for {url}')
    meta=Metadata();meta.feed(body.decode('utf-8'))
    if not meta.html or meta.refresh or meta.blocked or re.search(r'\b(noindex|none)\b',headers.get('X-Robots-Tag','').lower()):
        raise ValueError('Page could not be indexed: '+url)
    if meta.canonical and meta.canonical!=[url]: raise ValueError('Canonical mismatch: '+url)

def plan(updated,removed,request):
    if not updated and not removed:return None
    if updated & removed: raise ValueError('Conflicting changes')
    if len(updated|removed)>100: raise ValueError('Batch too large. Review the changes first.')
    for url in updated|removed:
        if safe(urlsplit(url).path)!=url:raise ValueError('Wrong origin or URL')
    keyurl=ORIGIN+'/'+KEY+'.txt'
    status,body,_=request(keyurl)
    if status!=200 or body.decode().strip()!=KEY: raise ValueError('Ownership check failed')
    status,body,_=request(ORIGIN+'/sitemap.xml')
    if status!=200: raise ValueError('Cannot read sitemap')
    known=urls(body)
    if updated-known or removed&known: raise ValueError('Current sitemap disagrees with release')
    for u in sorted(updated): check(request(u),u)
    for u in sorted(removed):
        if request(u)[0] not in (404,410):raise ValueError('Removal unconfirmed: '+u)
    return {'host':HOST,'key':KEY,'keyLocation':keyurl,'urlList':sorted(updated|removed)}

def notify(data,request):
    code,_,_=request(ENDPOINT,json.dumps(data).encode())
    if code not in (200,202): raise ValueError(f'IndexNow returned HTTP {code}. Inspect before retrying.')
    return 'Key verification pending (202)' if code==202 else 'Receipt confirmed (200)'

def local_request(root):
    def read(u):
        if not u.startswith(ORIGIN+'/'): raise ValueError('Wrong site')
        path=u[len(ORIGIN):]
        f=root/(path.lstrip('/')+('index.html' if path.endswith('/') else '.html' if path in ('/articles','/track-my-employer') else ''))
        if not f.resolve().is_relative_to(root.resolve()): raise ValueError('Unsafe path')
        return (200,f.read_bytes(),{}) if f.is_file() else (404,b'',{})
    return read

def authorize():
    env=os.environ
    if env.get('GITHUB_ACTIONS')!='true' or env.get('GITHUB_REPOSITORY')!=REPOSITORY: raise ValueError('Wrong runner or repository')
    event=json.loads(Path(env['GITHUB_EVENT_PATH']).read_text())
    head=git('rev-parse','HEAD').strip()
    if git('rev-parse','origin/main').strip()!=head:raise ValueError('Deployment is not current main')
    if env['GITHUB_EVENT_NAME']=='deployment_status':
        if event['deployment_status']['state']!='success' or event['deployment']['environment'].lower()!='production' or event['deployment']['sha']!=head:
            raise ValueError('Only successful production releases qualify')
    elif env['GITHUB_EVENT_NAME']!='workflow_dispatch' or env['GITHUB_REF']!='refs/heads/main' or env['GITHUB_SHA']!=head:
        raise ValueError('Manual confirmation on current main required')

def manifest(request):
    status, xml, _ = request(ORIGIN + '/sitemap.xml')
    if status != 200:
        raise ValueError('No readable production sitemap')
    known = urls(xml)
    rows = ET.fromstring(xml).findall('{*}url')
    if len(rows) != len(known):
        raise ValueError('Repeated sitemap entry')
    entries = {}
    for row in rows:
        url = row.findtext('{*}loc')
        if safe(urlsplit(url).path) != url:
            raise ValueError('Unexpected sitemap address')
        entries[url] = (row.findtext('{*}lastmod') or '').strip()
    return entries

def ownership(request):
    status, body, _ = request(ORIGIN + '/' + KEY + '.txt')
    if status != 200 or body.decode().strip() != KEY:
        raise ValueError('Ownership check failed')

def snapshot(sha, entries):
    return {'version': 1, 'host': HOST, 'sha': sha, 'entries': entries}

def delta(previous, current, direct, deleted):
    if previous.get('version') != 1 or previous.get('host') != HOST or not previous.get('entries'):
        raise ValueError('No valid prior deployment snapshot. Set a reviewed baseline first.')
    earlier = previous['entries']
    # Include generated URLs even when their source is a shared JSON file.
    changed_dates = {url for url in current.keys() & earlier.keys()
                     if current[url] and current[url] != earlier[url]}
    if len(changed_dates) > 50:
        raise ValueError('Unexpected mass date change. Review before sending.')
    additions = current.keys() - earlier.keys()
    removals = (deleted & earlier.keys()) - current.keys()
    # A sitemap omission on its own never proves a deletion.
    return (direct & current.keys()) | additions | changed_dates, removals

def release(request, previous, current_sha, send=False, seed=False):
    ownership(request)
    current = manifest(request)
    if seed:
        if send: raise ValueError('Seeding cannot send')
        print('Baseline only:', len(current), 'URLs. Nothing submitted.')
        return snapshot(current_sha,current)
    if not previous or not previous.get('sha'):
        raise ValueError('Baseline unavailable. Review the last successful release before re-seeding.')
    direct, deleted = changed(previous['sha'])
    updated, removed = delta(previous, current, direct, deleted)
    for url in sorted(direct - current.keys()):
        print('Outside current sitemap, withheld:',url)
    if updated or removed:
        # Re-read the key and sitemap when validating the batch. Never send a partial batch.
        data = plan(updated, removed, request)
        for url in data['urlList']:
            print('Reviewed', url)
        if send:
            print(notify(data,request))
        else:
            print('Preview only. Nothing submitted.')
    else:
        print('No eligible changes. Nothing submitted.')
    return snapshot(current_sha,current)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--send',action='store_true')
    group.add_argument('--verify-live',action='store_true')
    group.add_argument('--seed',action='store_true')
    parser.add_argument('--paths',nargs='+')
    parser.add_argument('--base')
    parser.add_argument('--root',type=Path,default=ROOT/('_site' if CT else '.'))
    parser.add_argument('--state',type=Path)
    args = parser.parse_args()
    if args.send or args.verify_live or args.seed:
        authorize()
        if args.send and os.getenv('INDEXNOW_ENABLED') != 'true':
            raise ValueError('Submissions disabled')
        if args.seed and os.environ['GITHUB_EVENT_NAME'] != 'workflow_dispatch':
            raise ValueError('Baseline requires an explicit manual run')
        if args.root != ROOT/('_site' if CT else '.'):
            raise ValueError('Offline roots are for local previews only')
    request = fetch if args.send or args.verify_live or args.seed else local_request(args.root)
    if args.state:
        if args.paths or args.base:
            raise ValueError('Manual selection cannot replace the deployment baseline')
        state = args.state
        before = json.loads(state.read_text()) if state.is_file() and not args.seed else None
        after = release(request, before, git('rev-parse','HEAD').strip(),args.send,args.seed)
        if args.send or args.seed:
            state.parent.mkdir(exist_ok=True,parents=True)
            temp=state.with_suffix('.tmp')
            temp.write_text(json.dumps(after,sort_keys=True))
            temp.replace(state)
        return
    if args.seed: raise ValueError('Missing snapshot destination')
    if args.paths and args.base: raise ValueError('Pick one source of changes')
    if args.paths: new,old={safe(x) for x in args.paths},set()
    else: new,old=changed(args.base or git('rev-parse','HEAD^').strip())
    data=plan(new,old,request)
    if not data:
        print('No directly changed page URLs. Nothing sent.')
        return
    print('Validated paths:',*data['urlList'],sep='\n')
    print(notify(data,fetch) if args.send else 'Preview only. Nothing sent.')

if __name__=='__main__': main()
