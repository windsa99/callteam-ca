/* Anonymous website events. No database read access. */
const endpoint='https://ep-cold-dream-bfwinpda.apirest.c-5.us-west-2.aws.neon.tech/neondb/rest/v1/rpc/ct_visit'
let auth,until=0
async function token(){
 if(auth&&Date.now()<until)return auth
 const r=await fetch('https://ep-cold-dream-bfwinpda.neonauth.c-5.us-west-2.aws.neon.tech/neondb/auth/token/anonymous',{redirect:'error',signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error('Unavailable')
 const v=await r.json()
 if(!v.token)throw Error('Unavailable')
 auth=v.token;until=Date.now()+45000;return auth
}
const validPath=p=>/^\/(?:[a-zA-Z0-9_.-]{1,160}\/){0,6}$/.test(p)
module.exports=async function event(req,res){
 const end=code=>res.status(code).end()
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Robots-Tag','noindex')
 if(req.method!=='POST')return end(405)
 if(!['https://callteam.ca','https://www.callteam.ca'].includes(req.headers.origin)||!req.headers['content-type']?.startsWith('text/plain'))return end(403)
 if(/bot\b|crawler|spider|headless|lighthouse/i.test(req.headers['user-agent']||''))return end(204)
 if(Number(req.headers['content-length'])>2048)return end(413)
 let body
 try{body=JSON.parse(String(req.body))}catch{return end(400)}
 if(!body||typeof body!=='object'||Object.keys(body).length!==8||!['visitor','sid','id','path','target','kind','device','source'].every(k=>typeof body[k]==='string')||!validPath(body.path)||!['id','sid','visitor'].every(k=>/^[a-f0-9]{32}$/.test(body[k]))||body.target.length>260)return end(422)
 let city=''
 try{city=decodeURIComponent(req.headers['x-vercel-ip-city']||'')}catch{}
 const geo=[city,req.headers['x-vercel-ip-country']].filter(x=>typeof x==='string'&&/^[\p{L} .'-]{1,64}$/u.test(x)).join(', ')||'Unknown'
 try{
 const r=await fetch(endpoint,{method:'POST',signal:AbortSignal.timeout(9000),redirect:'error',headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify({payload:{...body,geo}})})
 if(r.status===401)until=0
 return end(r.ok?204:r.status===400?422:503)
 }catch{return end(503)}
}
