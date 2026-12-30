// Stateless GitHub App device grant. CORS guards browser access only.
// A valid GitHub device approval or refresh token is still required.
const origin='https://fontenehuset-sarpsborg.github.io'
const owner='fontenehuset-sarpsborg', repository=owner+'/dragon-isles-references'
const verify='https://github.com/login/device'
const common={'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'}
const headers={...common,'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'content-type'}
const send=(data,status=200)=>Response.json(data,{status,headers})
const unavailable=()=>send({error:'unavailable'},503)
const positive=n=>Number.isSafeInteger(n)&&n>0
const code=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{40}$/.test(s)
const token=(s,prefix)=>typeof s==='string'&&s.startsWith(prefix)&&/^[a-zA-Z0-9_.-]{30,512}$/.test(s)
const errors=new Set(['authorization_pending','slow_down','access_denied','expired_token','bad_refresh_token',
  'incorrect_device_code','bad_verification_code','device_flow_disabled','incorrect_client_credentials','unverified_user_email'])

async function read(req){
  if(!req.body||Number(req.headers.get('content-length'))>4096)return null
  let length=0
  const decoder=new TextDecoder('utf-8',{fatal:true})
  let text=''
  for await(const chunk of req.body){
    length+=chunk.byteLength
    if(length>4096)return null
    text+=decoder.decode(chunk,{stream:true})
  }
  const body=JSON.parse(text+decoder.decode())
  if(!body||typeof body!=='object'||Array.isArray(body))return null
  const count=Object.keys(body).length
  if(body.action==='start'&&count===1)return body
  if(body.action==='poll'&&count===2&&code(body.device_code))return body
  if(body.action==='refresh'&&count===2&&token(body.refresh_token,'ghr_'))return body
  return null
}

// GitHub can ignore repository_id if the grant does not apply. Check the
// effective account, installation and accessible repositories on first use.
async function checkGrant(request,access,repoId,signal){
  async function get(path){
    const r=await request('https://api.github.com'+path,{redirect:'error',signal,
      headers:{'Authorization':'Bearer '+access,'Accept':'application/vnd.github+json',
        'User-Agent':'dragon-isles-studio','X-GitHub-Api-Version':'2022-11-28'}})
    if(r.status===404)return null
    if(!r.ok)throw Error('unavailable')
    return r.json()
  }
  const user=await get('/user')
  if(user?.login!==owner||!positive(user.id))return 'wrong_account'
  const listed=await get('/user/installations')
  const app=listed?.installations?.[0]
  if(listed?.total_count!==1||listed.installations?.length!==1||!positive(app?.id)||
    app.account?.id!==user.id||app.account.login!==owner||app.suspended_at!==null||
    app.repository_selection!=='selected'||app.permissions?.contents!=='write'||
    Object.entries(app.permissions).some(([name,level])=>name!=='contents'&&!(name==='metadata'&&level==='read')))
    return 'wrong_repository'
  const visible=await get('/user/installations/'+app.id+'/repositories')
  const repo=visible?.repositories?.[0]
  if(visible?.total_count!==1||visible.repositories?.length!==1||repo?.id!==Number(repoId)||
    repo.owner?.id!==user.id||repo.owner.login!==owner||repo.full_name!==repository||
    repo.private!==true||repo.permissions?.push!==true)return 'wrong_repository'
  return null
}

export function handler(clientId,request=fetch,repoId){
  return async req=>{
    if(req.headers.get('origin')!==origin)return Response.json({error:'forbidden'},{status:403,headers:common})
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
    if(req.method!=='POST')return send({error:'invalid_request'},405)
    if(new URL(req.url).search)return send({error:'invalid_request'},400)
    if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type')||''))return send({error:'invalid_request'},415)
    if(typeof clientId!=='string'||!/^[a-zA-Z0-9_.-]{5,100}$/.test(clientId)||
      !positive(Number(repoId))||String(Number(repoId))!==repoId)return send({error:'not_configured'},503)
    const input=await read(req).catch(()=>null)
    if(!input)return send({error:'invalid_request'},400)
    const {action}=input
    const params=action==='start'?{scope:'offline_access'}:
      action==='poll'?{grant_type:'urn:ietf:params:oauth:grant-type:device_code',device_code:input.device_code,repository_id:repoId}:
      {grant_type:'refresh_token',refresh_token:input.refresh_token}
    try{
      const url=action==='start'?'https://github.com/login/device/code':'https://github.com/login/oauth/access_token'
      const signal=AbortSignal.timeout(15000)
      const response=await request(url,{method:'POST',redirect:'error',signal,
        headers:{Accept:'application/json','User-Agent':'dragon-isles-studio'},
        body:new URLSearchParams({client_id:clientId,...params})})
      const data=await response.json()
      if(data.error!==undefined){
        if(!errors.has(data.error))return unavailable()
        const {error,interval}=data
        return send(error==='slow_down'&&positive(interval)?{error,interval}:{error})
      }
      if(!response.ok)return unavailable()
      const {expires_in}=data
      if(!positive(expires_in))return unavailable()
      if(action==='start'){
        const {device_code,user_code,verification_uri,interval}=data
        if(!code(device_code)||typeof user_code!=='string'||!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(user_code)||
          verification_uri!==verify||!positive(interval)||interval>120||expires_in>1800)return unavailable()
        return send({device_code,user_code,verification_uri,interval,expires_in})
      }
      const {access_token,refresh_token,refresh_token_expires_in,scope,token_type}=data
      if(!token(access_token,'ghu_')||!token(refresh_token,'ghr_')||!positive(refresh_token_expires_in)||
        expires_in>86400||refresh_token_expires_in>31536000||scope!==''||token_type!=='bearer')return unavailable()
      if(action==='poll'){
        const error=await checkGrant(request,access_token,repoId,signal)
        if(error)return send({error},403)
      }
      // GitHub invalidates the previous pair on refresh. No further requests here.
      return send({access_token,expires_in,refresh_token,refresh_token_expires_in,scope,token_type})
    }catch{return unavailable()}
  }
}
