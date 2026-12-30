// Local Studio, fake GitHub device codes and an in-memory private repository.
// Only the local server can reach the network. No private model is needed.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const {chromium}=require('playwright')
const {server,hub}=require('./portal-stage.cjs')
const releases=require('../docs/development-center/pipeline/revisions.json')
const wyvern=releases.find(x=>x.arch==='wyvern'&&x.stage==='adult'&&x.revision===2)
const repo='fontenehuset-sarpsborg/dragon-isles-references',api='https://api.github.com/repos/'+repo
const endpoint='https://rdxcxruoqluttdgrmugh.supabase.co/functions/v1/studio-device'
const cors={'access-control-allow-origin':'*','access-control-allow-headers':'authorization,content-type,x-github-api-version','access-control-allow-methods':'*'}
const code='WDJB-MJHT',device='a'.repeat(40),access='ghu_'+'b'.repeat(36),refresh='ghr_'+'c'.repeat(76)
const tokens={access_token:access,refresh_token:refresh,expires_in:28800,refresh_token_expires_in:15897600,token_type:'bearer'}
const rotated={...tokens,access_token:'ghu_'+'d'.repeat(36),refresh_token:'ghr_'+'e'.repeat(76)}
const exposed=s=>[device,access,refresh,rotated.access_token,rotated.refresh_token].some(x=>s.includes(x))

async function profile(browser,origin){
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block',locale:'nb-NO'})
  const git=hub(),events={starts:0,polls:0,refreshes:0,requests:0,downloads:0,errors:[]}
  const sha=git.seedFile('files/'+wyvern.file.sha256+'.glb',Buffer.from('Synthetic Wyvern'))
  // Prevent background model warming, so the blob request proves that Creator itself opened.
  await ctx.addInitScript(site=>{
    if(location.origin===site)localStorage.setItem('dragon-isles-studio-cache-mode','minimal')
  },origin)
  ctx.setDefaultTimeout(12000)
  ctx.on('page',p=>{
    p.on('pageerror',e=>events.errors.push(e.message))
    p.on('console',m=>{if(exposed(m.text()))events.errors.push('credential in console')})
  })
  await ctx.route('**/*',async route=>{
    const req=route.request(),url=req.url(),u=new URL(url),method=req.method()
    const send=(json,status=200)=>route.fulfill({status,json,headers:cors})
    const reject=msg=>{events.errors.push(msg);return route.abort()}
    if(exposed(url)||url.includes(code))return reject('credential in URL')
    if(u.origin===origin)return route.continue()
    if(method==='OPTIONS')return route.fulfill({status:204,headers:cors})
    if(url===endpoint&&method==='POST'){
      if(req.headers().authorization||req.headers().referer)return reject('unexpected authorization or referrer at the device endpoint')
      const body=req.postDataJSON()
      if(body.action==='start'&&Object.keys(body).length===1){
        events.starts++
        return send({user_code:code,device_code:device,verification_uri:'https://github.com/login/device',expires_in:900,interval:5})
      }
      if(body.action==='poll'&&body.device_code===device&&Object.keys(body).length===2){events.polls++;return send(tokens)}
      if(body.action==='refresh'&&body.refresh_token===refresh&&Object.keys(body).length===2){
        if(++events.refreshes!==1)return reject('reused old refresh token')
        return send(rotated)
      }
      return reject('unexpected device request')
    }
    if(url===api||url.startsWith(api+'/')){
      events.requests++
      if(req.headers().authorization!=='Bearer '+(events.refreshes?rotated:tokens).access_token)return reject('wrong private authorization')
      if(url===api)return send({private:true,permissions:{push:true},default_branch:'main',full_name:repo})
      if(method==='GET'&&url===api+'/git/blobs/'+sha){events.downloads++;return send({},404)}
      // portal-stage's fixture expects its own repository name.
      return git.serve({request:()=>({url:()=>url.replace(api,'https://api.github.com/repos/test/refs'),
        method:()=>method,postData:()=>req.postData()}),fulfill:opts=>route.fulfill(opts)})
    }
    if(url.startsWith('https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/')&&!req.headers().authorization)return send([])
    return reject('unexpected request to '+u.origin)
  })
  return {ctx,events}
}
const login=p=>p.getByRole('button',{name:'Logg inn med GitHub',exact:true})
async function stored(p){
  const rows=await p.evaluate(async()=>{
    const read=req=>new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)})
    const db=await read(indexedDB.open('dragon-isles-dev-studio-connection'))
    try{
      const entries=await read(db.transaction('connection').objectStore('connection').getAll())
      return entries.map(row=>({text:JSON.stringify(row),extractable:row.seal?.extractable,bytes:row.data?.byteLength}))
    }finally{db.close()}
  })
  for(const row of rows){
    assert.equal(exposed(row.text),false,'credential stored in plain text')
    assert.equal(row.extractable,false)
    assert.ok(row.bytes>0)
  }
  return rows.length
}
async function verify(p,events,refreshes=0){
  const state=await p.evaluate(()=>({
    text:JSON.stringify([location.href,document.body.innerHTML,{...localStorage},{...sessionStorage}]),
    wide:document.documentElement.scrollWidth>innerWidth
  }))
  assert.equal(exposed(state.text),false,'credential in the URL, document or Web Storage')
  assert.equal(state.wide,false,'horizontal scroll')
  assert.equal(events.refreshes,refreshes,'unexpected number of refreshes')
  assert.deepEqual(events.errors,[])
}

;(async()=>{
  await mkdir('qa-results',{recursive:true})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const origin='http://127.0.0.1:'+server.address().port,base=origin+'/docs/development-center/'
  const settings=base+'#lagring?koble',deepLink=base+'#creator?set=wyvern'
  let browser
  try{
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
    const {ctx,events}=await profile(browser,origin),p=await ctx.newPage()
    await p.clock.install()
    await p.goto(settings)
    await login(p).click()
    await p.getByText(code,{exact:true}).waitFor()
    await p.locator('a[href="https://github.com/login/device"]').waitFor()
    assert.match(await p.locator('main').innerText(),/Siste vellykkede deling · Ikke bekreftet/)
    await verify(p,events)
    await p.screenshot({path:'qa-results/github-app-device-390.png'})
    await p.getByRole('button',{name:'Avbryt',exact:true}).click()
    await p.clock.fastForward(6000)
    assert.equal(await p.getByText(code,{exact:true}).count(),0)
    assert.equal(events.polls,0)
    assert.equal(events.requests,0)
    assert.equal(await stored(p),0)
    console.log('PASS cancellation stops polling without granting access')
    await login(p).click()
    await p.getByText(code,{exact:true}).waitFor()
    await p.clock.fastForward(5100)
    await p.getByText(/Automatisk innlogging med GitHub/).first().waitFor()
    assert.equal(events.starts,2)
    assert.equal(events.polls,1)
    assert.ok(events.requests>0)
    assert.equal(await p.getByText(code,{exact:true}).count(),0)
    assert.equal(await stored(p),1)
    await verify(p,events)
    await p.screenshot({path:'qa-results/github-app-connected-390.png'})
    await p.close()
    assert.equal(events.downloads,0)
    const opened=await ctx.newPage()
    await opened.goto(deepLink)
    await opened.getByText(/Kunne ikke hente Wyvern/).waitFor()
    assert.ok(events.downloads>0,'Creator must request the private Wyvern file before its simulated 404')
    assert.equal(events.starts,2)
    await verify(opened,events)
    console.log('PASS approved profile reopens the Wyvern link and requests the private model without another login')
    await opened.close()
    const later=await ctx.newPage(),beforeRefresh=events.downloads
    await later.clock.install({time:new Date(Date.now()+9*3600000)})
    await later.goto(deepLink)
    await later.getByText(/Kunne ikke hente Wyvern/).waitFor()
    assert.equal(later.url(),deepLink)
    assert.equal(events.starts,2)
    assert.equal(events.polls,1)
    assert.ok(events.downloads>beforeRefresh,'new tab must fetch Wyvern with a renewed token')
    await verify(later,events,1)
    console.log('PASS a new tab nine hours later silently rotates credentials and loads the original link')
    const other=await profile(browser,origin),fresh=await other.ctx.newPage()
    await fresh.clock.install()
    await fresh.goto(deepLink)
    await fresh.getByText(/Wyvern ligger privat/).waitFor()
    assert.equal(other.events.requests,0)
    assert.equal(other.events.starts,0)
    await verify(fresh,other.events)
    await fresh.getByRole('link',{name:'Koble til privat mappe'}).click()
    await fresh.waitForURL(settings+'&til=wyvern')
    await login(fresh).click()
    await fresh.getByText(code,{exact:true}).waitFor()
    await fresh.clock.fastForward(5100)
    await fresh.waitForURL(deepLink)
    await fresh.getByText(/Kunne ikke hente Wyvern/).waitFor()
    assert.equal(other.events.starts,1)
    assert.ok(other.events.downloads>0)
    await verify(fresh,other.events)
    console.log('PASS first authorization from Wyvern returns directly to Creator')
    await other.ctx.close()
    await later.goto(settings)
    await later.getByRole('button',{name:'Koble fra',exact:true}).click()
    await later.getByText('Koblingen er fjernet fra denne enheten.').waitFor()
    assert.equal(await stored(later),0)
    await later.close()
    const after=await ctx.newPage(),before=events.requests
    await after.goto(deepLink)
    await after.getByText(/Wyvern ligger privat/).waitFor()
    assert.equal(events.requests,before)
    assert.equal(events.starts,2)
    await verify(after,events,1)
    console.log('PASS the same link alone gives no access on a new profile or after disconnect')
  }finally{
    await browser?.close()
    server.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})
