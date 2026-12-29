const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const {server,hub,quiet}=require('../../qa/portal-stage.cjs')
const {mkdir}=require('node:fs/promises')
const fixture=n=>{const blob=Buffer.from('synthetic only, version '+n);return {blob,entry:{id:'classic-adult-base',architecture:'classic',stage:'adult',variant:'base',version:n,status:'draft',clips:[{name:'idle'}],file:{sha256:createHash('sha256').update(blob).digest('hex'),bytes:blob.length}}}}
;(async()=>{
  await mkdir('qa-results',{recursive:true})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']}).catch(e=>{server.close();throw e})
  const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
  const git=hub(),a=fixture(9),b=fixture(10),c=fixture(11),requests=[]
  let latest=a,previous=null
  const headers={'access-control-allow-origin':'*'}
  try{
    await ctx.route('https://api.github.com/**',git.serve);await quiet(ctx)
    const ids=new Map()
    const seed=f=>ids.set(git.seedFile('files/'+f.entry.file.sha256+'.glb',f.blob),f.entry.file.sha256)
    seed(a)
    await ctx.route('https://api.github.com/repos/test/refs/git/blobs/**',r=>{
      const hash=ids.get(r.request().url().split('/').at(-1))
      if(r.request().method()==='GET'&&hash)requests.push(hash)
      return r.fallback()
    })
    await ctx.route('**/production/data/assets.json',r=>r.fulfill({json:{version:1,assets:[previous?.entry,latest.entry].filter(Boolean)}}))
    await ctx.route('**/production/NOW.md',r=>r.fulfill({body:'## Neste oppgave\n**Classic**\n'}))
    const p=await ctx.newPage(),errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.setDefaultTimeout(30000)
    await p.goto(url+'#lagring')
    await p.getByText('Del med Claude, ChatGPT og andre enheter').click()
    await p.getByLabel('Navn på mappen').fill('test/refs')
    await p.getByLabel('Nøkkel',{exact:true}).fill('fixture-key')
    await p.getByRole('button',{name:'Koble til',exact:true}).click()
    await p.getByText('Automatisk på denne enheten uten Face ID').click()
    await p.getByRole('button',{name:'Husk uten Face ID'}).click()
    const has=async hash=>{
      for(let i=0;i<150;i++){
        if(await p.evaluate(async h=>{const s=await import('./studio.mjs'),w=await s.studio();return w.hasFile(h)},hash))return
        await new Promise(resolve=>setTimeout(resolve,100))
      }
      assert.fail('Ingen lagret modell for '+hash)
    }
    await has(a.entry.file.sha256)
    await p.getByText('3D-filer: 1 av 1 lagret lokalt',{exact:true}).waitFor()
    const first=requests.filter(h=>h===a.entry.file.sha256).length
    assert.equal(first,1)
    await p.reload()
    await p.getByText('3D-filer: 1 av 1 lagret lokalt',{exact:true}).waitFor()
    assert.equal(requests.filter(h=>h===a.entry.file.sha256).length,first)
    // A click during a stale in-flight catalogue read must also see the new delivery.
    const warm=()=>p.evaluate(async()=>{const s=await import('./studio.mjs');await s.warmModels(await s.studio())})
    await warm()
    const catalogue='**/production/data/assets.json'
    let release
    const waiting=new Promise(resolve=>{release=resolve})
    await ctx.route(catalogue,async route=>{
      await waiting
      await route.fulfill({json:{version:1,assets:[a.entry]}})
    },{times:1})
    const started=p.waitForRequest(catalogue)
    const running=warm()
    try{
      await started
      seed(b);latest=b;previous=a
      await p.getByRole('button',{name:'Synkroniser nå'}).click()
    }finally{release()}
    await running
    await has(b.entry.file.sha256)
    await p.getByText(/Siste registerendring: 1 erstattet/).waitFor()
    assert.equal(requests.filter(h=>h===a.entry.file.sha256).length,first)
    assert.equal(requests.filter(h=>h===b.entry.file.sha256).length,1)
    const records=await p.evaluate(async()=>{const w=await (await import('./studio.mjs')).studio();return [w.all('version').length,w.all('approval').length]})
    assert.deepEqual(records,[0,0])
    await p.getByLabel('Lagring på denne enheten').selectOption('minimal')
    seed(c);latest=c;previous=b
    await p.getByRole('button',{name:'Synkroniser nå'}).click()
    await p.getByText('3D-filer: ved behov',{exact:true}).waitFor()
    assert.equal(requests.includes(c.entry.file.sha256),false)
    await ctx.setOffline(true)
    assert.equal(await p.evaluate(async h=>{const w=await (await import('./studio.mjs')).studio();return (await w.file(h)).text()},b.entry.file.sha256),b.blob.toString())
    await ctx.setOffline(false)
    await p.reload()
    assert.equal(await p.getByLabel('Lagring på denne enheten').inputValue(),'minimal')
    await p.getByLabel('Lagring på denne enheten').selectOption('full')
    await has(c.entry.file.sha256)
    await p.getByText('3D-filer: 1 av 1 lagret lokalt',{exact:true}).waitFor()
    await p.setViewportSize({width:320,height:568})
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    await p.screenshot({path:'qa-results/smart-sync-320.png',fullPage:true})
    await p.setViewportSize({width:390,height:844})
    await p.screenshot({path:'qa-results/smart-sync-390.png',fullPage:true})
    assert.deepEqual(errors,[])
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    console.log('PASS Smart Sync: startup, verified bytes, reload without model download, replacement, local mode, offline bytes and no fabricated approvals')
  }finally{await ctx.close();await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
