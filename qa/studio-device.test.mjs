// The development-center device bridge is tested without a real account or network.
import test from 'node:test'
import assert from 'node:assert/strict'
import {handler} from '../supabase/functions/studio-device/device.mjs'

const origin='https://fontenehuset-sarpsborg.github.io'
const endpoint='https://example.test/functions/v1/studio-device'
const client='Iv1.fixture', repoId='123456', user={login:'fontenehuset-sarpsborg',id:42}
const repo={id:Number(repoId),owner:user,private:true,full_name:user.login+'/dragon-isles-references',permissions:{push:true}}
const app={id:728,account:user,repository_selection:'selected',permissions:{contents:'write',metadata:'read'},suspended_at:null}
const installed={total_count:1,installations:[app]}
const selected=entry=>({total_count:1,repositories:[entry]})
const start={action:'start'}
const codes={device_code:'a'.repeat(40),user_code:'ABCD-EFGH',verification_uri:'https://github.com/login/device',expires_in:900,interval:5}
const poll={action:'poll',device_code:codes.device_code}
const refresh={action:'refresh',refresh_token:'ghr_'+'a'.repeat(50)}
const tokens={access_token:'ghu_'+'b'.repeat(48),expires_in:28800,refresh_token:'ghr_'+'c'.repeat(50),refresh_token_expires_in:15897600,scope:'',token_type:'bearer'}
const tokenUrl='https://github.com/login/oauth/access_token'

function input(body,{method='POST',site=origin,mime='application/json',url=endpoint}={}){
  const headers={'Content-Type':mime}
  if(site)headers.Origin=site
  return new Request(url,{method,headers,body:typeof body==='string'?body:JSON.stringify(body)})
}
function mock(...responses){
  const calls=[]
  const serve=handler(client,async(url,options)=>{
    calls.push({url,options})
    const reply=responses.shift()
    if(reply instanceof Error)throw reply
    if(reply instanceof Response)return reply
    return Response.json(reply)
  },repoId)
  const run=async body=>(await serve(input(body))).json()
  return {calls,serve,run}
}

test('only the exact Studio origin, no credentials or cache, CORS preflight without GitHub',async()=>{
  const {calls,serve}=mock()
  for(const site of ['',origin+'.example.org','http://fontenehuset-sarpsborg.github.io','null']){
    const r=await serve(input(start,{site}))
    assert.equal(r.status,403)
    assert.equal(r.headers.get('access-control-allow-origin'),null)
    assert.equal(r.headers.get('cache-control'),'no-store')
  }
  const r=await serve(input(undefined,{method:'OPTIONS'}))
  assert.equal(r.status,204)
  assert.equal(r.headers.get('access-control-allow-origin'),origin)
  assert.equal(r.headers.get('access-control-allow-credentials'),null)
  assert.equal(r.headers.get('vary'),'Origin')
  assert.match(r.headers.get('access-control-allow-headers'),/content-type/i)
  assert.equal(calls.length,0)
})
test('closed until configured, no tokens in URLs, strict bounded input',async()=>{
  const {calls,serve}=mock()
  for(const [app,id] of [['',repoId],[client,undefined],[client,'-7'],[client,'1e6']]){
    const r=await handler(app,()=>calls.push('unexpected'),id)(input(start))
    assert.deepEqual(await r.json(),{error:'not_configured'})
  }
  for(const value of [null,[],0,{},'{','x'.repeat(16384),{action:'other'},{...start,client_id:'another'},
    {...poll,repository_id:'another'},{...poll,device_code:'!'}, {...refresh,refresh_token:'other'},
    {...refresh,refresh_token:['ghr_valid']},{...refresh,redirect_uri:'https://example.org'}]){
    assert.equal((await serve(input(value))).status,400)
  }
  assert.equal((await serve(input(undefined,{method:'GET'}))).status,405)
  assert.equal((await serve(input(start,{mime:'text/plain'}))).status,415)
  assert.equal((await serve(input(start,{url:endpoint+'?action=start'}))).status,400)
  assert.equal(calls.length,0)
})
test('start requests expiring tokens, strips extras and never returns another verification URL',async()=>{
  const {calls,serve,run}=mock({...codes,extra:'do not forward'},{...codes,verification_uri:'https://example.org/'})
  const r=await serve(input(start,{mime:'application/json; charset=utf-8'}))
  assert.equal(r.status,200)
  assert.equal(r.headers.get('cache-control'),'no-store')
  assert.equal(r.headers.get('access-control-allow-origin'),origin)
  assert.deepEqual(await r.json(),codes)
  assert.equal(calls[0].url,'https://github.com/login/device/code')
  const {options}=calls[0]
  assert.equal(options.method,'POST')
  assert.equal(options.redirect,'error')
  assert.equal(new Headers(options.headers).get('accept'),'application/json')
  assert.deepEqual(Object.fromEntries(new URLSearchParams(options.body)),{client_id:client,scope:'offline_access'})
  assert.deepEqual(await run(start),{error:'unavailable'})
})
test('poll respects GitHub pacing, denial, expiry, disabled device flow and known errors only',async()=>{
  for(const error of ['authorization_pending','slow_down','access_denied','expired_token','bad_refresh_token','incorrect_device_code','device_flow_disabled']){
    const {run}=mock({error,interval:10,error_description:'private',...tokens})
    assert.deepEqual(await run(error==='bad_refresh_token'?refresh:poll),error==='slow_down'?{error,interval:10}:{error})
  }
  for(const failure of [new Error('private'),new Response('private',{status:502}),{error:'private'},new Response('not json'),null,
    {...tokens,access_token:'private'}, {...tokens,refresh_token:null},{...tokens,expires_in:0},{...tokens,token_type:'another'},
    {...tokens,access_token:'ghu_too_short'},{...tokens,scope:'repo'},{...tokens,refresh_token_expires_in:99999999}]){
    const {calls,run}=mock(failure)
    assert.deepEqual(await run(poll),{error:'unavailable'})
    assert.equal(calls.length,1)
  }
})
test('poll pins the repository and verifies authenticated owner and private repository before releasing tokens',async()=>{
  const {calls,run}=mock({...tokens,extra:'private'},user,installed,selected(repo))
  assert.deepEqual(await run(poll),tokens)
  assert.deepEqual(calls.map(x=>x.url),[tokenUrl,'https://api.github.com/user','https://api.github.com/user/installations',
    'https://api.github.com/user/installations/'+app.id+'/repositories'])
  assert.deepEqual(Object.fromEntries(new URLSearchParams(calls[0].options.body)),{
    client_id:client,device_code:codes.device_code,grant_type:'urn:ietf:params:oauth:grant-type:device_code',repository_id:repoId
  })
  for(const {options} of calls.slice(1)){
    assert.equal(options.redirect,'error')
    assert.equal(new Headers(options.headers).get('Authorization'),'Bearer '+tokens.access_token)
  }
  for(const bad of [{...user,login:'another'},{...user,id:0}]){
    assert.deepEqual(await mock(tokens,bad,installed,selected(repo)).run(poll),{error:'wrong_account'})
  }
  for(const bad of [{...repo,id:99},{...repo,full_name:repo.full_name+'-copy'},{...repo,private:false},
    {...repo,owner:{...user,id:user.id+1}},{...repo,permissions:{push:false}}]){
    assert.deepEqual(await mock(tokens,user,installed,selected(bad)).run(poll),{error:'wrong_repository'})
  }
  assert.deepEqual(await mock(tokens,user,new Response(null,{status:502})).run(poll),{error:'unavailable'})
})
test('poll refuses suspended, overly broad or ambiguous installations and missing repositories',async()=>{
  for(const bad of [{...app,id:'../elsewhere'}, {...app,account:{...user,id:44}}, {...app,suspended_at:'yesterday'},
    {...app,repository_selection:'all'}, {...app,permissions:{contents:'read'}}, {...app,permissions:{contents:'write',issues:'read'}}]){
    const {run,calls}=mock(tokens,user,{...installed,installations:[bad]},selected(repo))
    assert.deepEqual(await run(poll),{error:'wrong_repository'})
    assert.equal(calls.length,3)
  }
  assert.deepEqual(await mock(tokens,user,{...installed,total_count:2},selected(repo)).run(poll),{error:'wrong_repository'})
  assert.deepEqual(await mock(tokens,user,installed,{...selected(repo),total_count:2}).run(poll),{error:'wrong_repository'})
  assert.deepEqual(await mock(tokens,user,installed,new Response(null,{status:404})).run(poll),{error:'wrong_repository'})
})
test('refresh returns the rotated pair immediately with no secret or follow-up request',async()=>{
  const {calls,run}=mock({...tokens,unexpected:'private'})
  assert.deepEqual(await run(refresh),tokens)
  assert.equal(calls.length,1)
  assert.equal(calls[0].url,tokenUrl)
  assert.equal(calls[0].options.redirect,'error')
  assert.deepEqual(Object.fromEntries(new URLSearchParams(calls[0].options.body)),{
    client_id:client,grant_type:'refresh_token',refresh_token:refresh.refresh_token
  })
})
