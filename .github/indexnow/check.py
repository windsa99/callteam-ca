"""Run beside notify.py. All tests use local files or stubbed responses."""
import sys
sys.dont_write_bytecode=True
import notify as n
def deny(method,*args):
    try:method(*args)
    except ValueError:return
    raise AssertionError('Unexpected acceptance')
root=n.ROOT/'_site' if n.CT else n.ROOT
request=n.local_request(root)
homepage=n.safe('/')
data=n.plan({homepage,homepage},set(),request)
assert data['urlList']==[homepage]
assert n.plan(set(),set(),request) is None
for bad in ('//example.com','/x/../','/path?q=1','/x/#a','https://example.com/','/%2e%2e/'):
    deny(n.safe,bad)
deny(n.plan,{homepage},set(),lambda url:(200,b'invalid key',{}))
deny(n.plan,{'https://example.com/'},set(),request)
deny(n.plan,set(),{homepage},request)
deny(n.check,(200,b'<html><meta name="robots" content="noindex"></html>',{}),homepage)
deny(n.check,(200,b'<html><link rel="canonical" href="https://example.com/"></html>',{}),homepage)
deny(n.check,(301,b'',{}),homepage)
for code in (200,202,400,403,422,429,500):
    def fake(url,payload):
        assert url==n.ENDPOINT and n.json.loads(payload)==data
        return code,b'',{}
    if code in (200,202):assert str(code) in n.notify(data,fake)
    else:deny(n.notify,data,fake)
print('Passed offline tests for',n.HOST)
