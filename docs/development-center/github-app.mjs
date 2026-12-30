// GitHub App Device Flow. Access tokens go to the repository API only.
// No credential, callback state or return URL is read from a link.
import {readTrusted, writeTrusted, connectionLock, rollbackApproval} from './trusted.mjs'
import {github} from './sync.mjs'

const endpoint='https://rdxcxruoqluttdgrmugh.supabase.co/functions/v1/studio-device'
export const appRepo='fontenehuset-sarpsborg/dragon-isles-references'
const unavailable=()=>Error('Fikk ikke kontakt med innloggingen. Prøv igjen når du er på nett.')
const again=()=>Object.assign(Error('Godkjenn nettleseren på nytt hos GitHub.'),{status:401})
const changed=()=>Error('Koblingen er endret i en annen fane. Last inn siden på nytt.')
const token=(value,prefix)=>typeof value==='string'&&value.startsWith(prefix)&&/^[a-zA-Z0-9_.-]{30,512}$/.test(value)
const seconds=(v,limit)=>Number.isInteger(v)&&v>0&&v<=limit

async function send(body,signal){
  let r,data
  try{
    const timeout=AbortSignal.timeout(20000)
    r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
      signal:signal?AbortSignal.any([signal,timeout]):timeout,body:JSON.stringify(body)})
    data=await r.json()
  }catch{signal?.throwIfAborted();throw unavailable()}
  if(!data||typeof data!=='object'||(!r.ok&&!data.error))throw unavailable()
  return data
}

export function credentials(data,now=Date.now()){
  if(!token(data?.access_token,'ghu_')||!token(data?.refresh_token,'ghr_')||
     !seconds(data.expires_in,86400)||!seconds(data.refresh_token_expires_in,31536000))throw unavailable()
  return {access:data.access_token,refresh:data.refresh_token,
    until:now+data.expires_in*1000,renewUntil:now+data.refresh_token_expires_in*1000}
}

// Read the latest pair under the same cross-tab lock as disconnect. A new
// token pair invalidates both old tokens. Never rotate based on a tab's cache.
export function appKey({repo,appId},deps={}){
  const {lock=connectionLock,read=readTrusted,save=writeTrusted,send:post=send,now=Date.now}=deps
  return async (target,refused)=>{
    if(target!==repo||!appId)throw changed()
    return lock(async()=>{
      const row=await read()
      if(row?.repo!==repo||row.appId!==appId)throw changed()
      const pair=JSON.parse(row.key),time=now()
      if(!token(pair.access,'ghu_')||!token(pair.refresh,'ghr_')||!Number.isFinite(pair.renewUntil))throw again()
      if(pair.until>time+300000&&pair.access!==refused)return pair.access
      if(pair.renewUntil<=time)throw again()
      const result=await post({action:'refresh',refresh_token:pair.refresh})
      if(['bad_refresh_token','expired_token','invalid_grant','access_denied'].includes(result.error))throw again()
      const fresh=credentials(result,time)
      await save({repo,appId,key:JSON.stringify(fresh)})
      return fresh.access
    })
  }
}
const pause=(ms,signal)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{signal.removeEventListener('abort',stop);resolve()},ms)
  function stop(){clearTimeout(timer);reject(signal.reason)}
  signal.addEventListener('abort',stop,{once:true})
})
const problems={
  access_denied:'Du avbrøt godkjenningen hos GitHub.',
  wrong_account:'Bruk GitHub-kontoen som eier Studio.',
  wrong_repository:'Installer appen på den private ressursmappen og prøv igjen.',
  not_configured:'GitHub-appen er ikke ferdig konfigurert. Den gamle koblingen fungerer fortsatt.',
  device_flow_disabled:'Aktiver Enable Device Flow i GitHub-appen.',
  expired_token:'Koden er utløpt. Be om en ny kode.',
  incorrect_device_code:'Koden er ikke lenger gyldig. Prøv igjen.'
}
function problem(code){throw Error(Object.hasOwn(problems,code)?problems[code]:'Kunne ikke fullføre innloggingen. Prøv igjen.')}
export async function deviceLogin(show,signal,{send:post=send,wait=pause}={}){
  signal.throwIfAborted()
  const start=await post({action:'start'},signal)
  signal.throwIfAborted()
  if(start.error)problem(start.error)
  if(!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(start.user_code)||!/^[a-zA-Z0-9_-]{40}$/.test(start.device_code)||
     !seconds(start.expires_in,1800)||!seconds(start.interval,120))throw unavailable()
  const end=Date.now()+1000*start.expires_in
  let interval=Math.max(5,start.interval)
  show(start.user_code)
  while(Date.now()<end){
    await wait(interval*1000,signal)
    signal.throwIfAborted()
    if(Date.now()>=end)break
    const r=await post({action:'poll',device_code:start.device_code},signal)
    signal.throwIfAborted()
    if(r.error==='authorization_pending')continue
    if(r.error==='slow_down'){interval=Math.max(interval+5,seconds(r.interval,120)?r.interval:0);continue}
    if(r.error)problem(r.error)
    return credentials(r)
  }
  problem('expired_token')
}

export function restoreApp(row){
  if(row.repo!==appRepo||!row.appId)throw changed()
  return {repo:appRepo,key:appKey(row)}
}
export async function approveApp(pair,signal,available,deps={}){
  const {lock=connectionLock,read=readTrusted,save=writeTrusted,rollback=rollbackApproval,
    inspect=()=>github(appRepo,pair.access).inspect()}=deps
  signal.throwIfAborted()
  const info=await inspect()
  if(info.full_name!==appRepo)problem('wrong_repository')
  return lock(async()=>{
    const old=await read()
    signal.throwIfAborted()
    if(old||!available())throw changed()
    const record={repo:appRepo,appId:crypto.randomUUID(),key:JSON.stringify(pair)}
    await save(record)
    if(signal.aborted||!available()){
      await rollback(record.appId)
      signal.throwIfAborted()
      throw changed()
    }
    return restoreApp(record)
  })
}
