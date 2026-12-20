// Seed a real 9.0 installation in a fresh browser and replace its files with
// this build. Point QA_V9_DOCS at the docs directory of an unmodified v9 checkout.
// Example: QA_V9_DOCS=../v9/docs QA_BROWSER=webkit node qa/world-nursery-upgrade.cjs
const assert=require('node:assert/strict')
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright')
const current=path.resolve(__dirname,'../docs')
const baseline=process.env.QA_V9_DOCS?path.resolve(process.env.QA_V9_DOCS):path.resolve(__dirname,'../../v9/docs')
const prefix='/drageoyene/docs/'
const key='vindfarerne-save-1',labKey='windfarers-bloodline-v2'
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',webmanifest:'application/manifest+json',
  css:'text/css',webp:'image/webp',png:'image/png',svg:'image/svg+xml'}
const folder=process.env.QA_DIR||'qa-results'
const oldModule=name=>import(pathToFileURL(path.join(baseline,name)).href)

async function seed(){
  const {newSave}=await oldModule('game.mjs')
  const {readStarfall}=await oldModule('starfall.mjs')
  const {newNest,guide,hatch}=await oldModule('lab/bloodline/nest.mjs')
  // The model viewer and campaign already have their own families. Neither
  // of those rosters is a valid source for the island nursery.
  let lab=newNest()
  for(let step=guide(lab,'wraith');step;step=guide(lab,'wraith'))lab=hatch(lab,...step.parents)
  assert.equal(lab.roster.length,10)
  const starfall=readStarfall({
    book:{ember:2,voltclaw:2,brook:2,fern:2,nightveil:2,nightbolt:1},
    traces:{sunburst:2,briar:1},seek:'briar',cover:'sunburst',lodge:'west',fave:'ember',sky:'night',
    charts:{since:Math.floor(Date.now()/86400000)-8,lights:{0:3},active:0}
  })
  assert.equal(starfall.charts.active,0)
  assert.equal(starfall.traces.briar,1)
  assert.ok(!starfall.nursery)
  const player={...newSave(),starfall,name:'Aster',muted:true,coins:714,food:321,
    hatched:['sprig'],egg:'sunroot',pairedAt:Date.now(),
    skyLeague:{records:{'t-ember':{bits:1}},crest:'ember',team:['brook','voltclaw','ember']}}
  const isolated={
    [labKey]:JSON.stringify(lab),[key+':other']:JSON.stringify({...newSave(),coins:215}),
    'windfarers-arena-v1':'{"speed":2,"low":true}'
  }
  return {player,isolated}
}

async function host(){
  let root=baseline
  const missed=[]
  const server=http.createServer((req,res)=>{
    const url=new URL(req.url,'http://localhost').pathname
    if(!root){
      // WebKit also blocks local worker navigation in protocol-level offline
      // mode. A disconnected origin still lets the browser use its own caches.
      if(!url.endsWith('/sw.js'))missed.push(url)
      return res.writeHead(503).end()
    }
    if(url==='/seed')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html>')
    const rel=url.slice(prefix.length)+(url.endsWith('/')?'index.html':'')
    const file=path.resolve(root,rel),ext=rel.split('.').pop()
    if(req.method!=='GET'||!url.startsWith(prefix)||!file.startsWith(root+path.sep)||
      !Object.hasOwn(types,ext)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end()
    res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-store'})
    res.end(fs.readFileSync(file))
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const origin='http://127.0.0.1:'+server.address().port
  return {origin,url:origin+prefix,missed,
    upgrade(){root=current},disconnect(){root=null},
    close(){server.close();server.closeAllConnections()}}
}

async function upgrade(browser){
  const engine=browser.browserType().name()
  const {player,isolated}=await seed()
  const server=await host()
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  await context.route(/^https?:/i,r=>r.request().url().startsWith(server.origin+'/')?r.continue():r.abort())
  const errors=[]
  let page,frame,prior
  async function cold(url){
    const previous=page
    page=await context.newPage()
    page.setDefaultTimeout(22000)
    page.on('pageerror',e=>errors.push(e.message))
    if(previous)await previous.close()
    await page.goto(url)
  }
  const tap=s=>frame.locator(s).tap()
  const saved=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const cachesNow=()=>page.evaluate(()=>caches.keys())
  const island=async()=>{
    frame=await (await page.waitForSelector('#worldFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true]')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/world/sw.js'))
  }
  const verify=async()=>{
    const {starfall,...campaign}=await saved()
    const {starfall:earlier,...before}=prior
    assert.deepEqual(campaign,before)
    const {nursery,...unchanged}=starfall
    assert.deepEqual(unchanged,earlier)
    const other=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(isolated))
    assert.deepEqual(other,isolated)
    return nursery
  }
  const lab=async()=>{
    await cold(server.url+'lab/bloodline/?species=wraith')
    await page.waitForSelector('body[data-count="10"][data-species=wraith]')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/bloodline/sw.js'))
    await page.locator('#nest').tap()
    await page.locator('#history').tap()
    await page.waitForSelector('#roster [data-dragon="10"]')
    assert.equal(await page.locator('#roster [data-dragon]').count(),10)
    assert.match(await page.locator('#roster [data-dragon="10"]').innerText(),/Wraith/)
  }
  const cacheNames=keys=>keys.filter(k=>/^(vindfarerne-world-|windfarers-starfall-)/.test(k))
  const inspectCache=async(keys,prefix,expected)=>{
    const name=keys.find(k=>k.startsWith(prefix))
    assert.ok(name,'Missing cache '+prefix)
    const urls=await page.evaluate(async name=>(await(await caches.open(name)).keys()).map(r=>new URL(r.url).pathname),name)
    for(const file of ['app.mjs',...expected])assert.ok(urls.some(url=>url.endsWith('/'+file)),name+' missing '+file)
  }
  const waitForUpgrade=async old=>{
    await page.evaluate(async()=>{
      const registrations=await navigator.serviceWorker.getRegistrations()
      await Promise.all(registrations.filter(r=>/\/docs\/(world\/)?$/.test(r.scope)).map(r=>r.update()))
    })
    const started=Date.now()
    for(;;){
      const keys=await cachesNow()
      if(!old.some(k=>keys.includes(k))&&cacheNames(keys).length===2&&await page.evaluate(async()=>
        (await navigator.serviceWorker.getRegistrations()).every(r=>r.active?.state==='activated'&&!r.installing&&!r.waiting)))return keys
      if(Date.now()-started>30000)throw Error('Incomplete upgrade: '+keys.join(', '))
      await page.waitForTimeout(120)
    }
  }
  try{
    await cold(server.origin+'/seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},{
      [key]:JSON.stringify(player),...isolated,'windfarers-starfall-settings':'{"graphics":"sprites","low":true}'})
    await lab()
    await cold(server.url+'#collection')
    await island()
    await frame.waitForSelector('#skyMaps')
    assert.equal(await frame.locator('#nursery').count(),0)
    assert.match(await frame.locator('[data-page=sunburst]').innerText(),/Sunburst/)
    assert.match(await frame.locator('[data-page=briar]').innerText(),/1 \/ 2/)
    prior=await saved()
    assert.deepEqual(prior.starfall,player.starfall)
    assert.equal(prior.egg,player.egg)
    assert.equal(await verify(),undefined)
    const old=cacheNames(await cachesNow())
    assert.equal(old.length,2)
    const oldLab=(await cachesNow()).find(k=>k.startsWith('windfarers-dragon-book-'))
    assert.ok(oldLab)
    console.log(engine,'9.0 ready',old,oldLab)
    server.upgrade()
    await page.reload()
    await island()
    const keys=await waitForUpgrade(old)
    assert.ok(keys.includes(oldLab),'An unrelated service worker cache was deleted')
    await inspectCache(keys,'vindfarerne-world-',['pairings.mjs','nursery.mjs'])
    await inspectCache(keys,'windfarers-starfall-',['babies.webp','young.webp'])
    assert.deepEqual(await saved(),prior)
    console.log(engine,'10.0 activated',cacheNames(keys))
    // No 10.0 nursery has been requested yet. Its first visit, an egg, a
    // hatch, two cold restarts and a return to the legacy viewer run offline.
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
    const nursery=async()=>{
      await cold(server.url+'#nursery')
      await island()
      await frame.waitForSelector('dialog[open]')
      await frame.evaluate(()=>Promise.all(['babies.webp','young.webp'].map(async file=>{
        const image=new Image()
        image.src=file
        await image.decode()
        if(!(image.naturalWidth&&image.naturalHeight))throw Error('Missing nursery atlas '+file)
      })))
    }
    await nursery()
    await verify()
    await tap('#autoPair')
    await tap('#layEgg')
    await page.waitForFunction(k=>!!JSON.parse(localStorage.getItem(k)).starfall.nursery?.egg,key)
    const paired=await verify()
    assert.equal(paired.roster.length,5)
    assert.equal(paired.egg.species,'ashdrift')
    assert.deepEqual(paired.egg.parents,[1,3])
    const {careSteps}=await import('../docs/nursery.mjs')
    for(const [i,step] of careSteps('ashdrift').entries()){
      await tap('[data-care="'+step+'"]')
      await page.waitForFunction(([k,stage])=>JSON.parse(localStorage.getItem(k)).starfall.nursery.egg.stage===stage,[key,i+1])
      if(i===0){
        const waiting=await verify()
        await nursery()
        assert.deepEqual(await verify(),waiting)
      }
    }
    const beforeHatch=await frame.evaluate(()=>Date.now())
    await tap('#hatch')
    await frame.waitForSelector('#nextEgg')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.nursery.roster.length===6,key)
    const hatched=await verify()
    assert.equal(hatched.egg,null)
    assert.equal(hatched.roster.at(-1).species,'ashdrift')
    assert.deepEqual(hatched.roster.at(-1).parents,[1,3])
    const {born,lessons}=hatched.roster.at(-1)
    assert.ok(Number.isSafeInteger(born)&&born>=beforeHatch-100&&born<=await page.evaluate(()=>Date.now())+100)
    assert.equal(lessons,0)
    assert.equal(hatched.featured,'ashdrift')
    await nursery()
    assert.deepEqual(await verify(),hatched)
    await cold(server.url+'#collection')
    await island()
    await frame.waitForSelector('#skyMaps')
    assert.equal(await frame.evaluate(async()=>{
      const portraits=Array.from(document.querySelectorAll('[data-page] img'))
      await Promise.all(portraits.map(p=>p.decode()))
      return portraits.filter(p=>p.naturalWidth&&p.naturalHeight).length
    }),50)
    assert.match(await frame.locator('[data-page=sunburst]').innerText(),/Sunburst/)
    assert.match(await frame.locator('[data-page=briar]').innerText(),/1 \/ 2/)
    await tap('#skyMaps')
    assert.match(await frame.locator('[data-map="0"]').innerText(),/In the sky/i)
    await lab()
    assert.deepEqual(await verify(),hatched)
    assert.deepEqual(errors,[])
    assert.deepEqual(server.missed,[])
    console.log('PASS',engine,'9.0 → 10.0 offline egg, hatch, journal, chart, campaign and independent 10-dragon archive')
  }catch(e){
    fs.mkdirSync(folder,{recursive:true})
    await page?.screenshot({path:path.join(folder,'nursery-upgrade-'+engine+'.png'),scale:'css'}).catch(()=>{})
    console.error(engine,errors,server.missed,await cachesNow().catch(()=>[]))
    throw e
  }finally{await context.close();server.close()}
}
async function main(){
  if(!fs.existsSync(path.join(baseline,'world/sw.js')))throw Error('Set QA_V9_DOCS to the original 9.0 docs directory')
  const browser=process.env.QA_BROWSER==='webkit'?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await upgrade(browser)}finally{await browser.close()}
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1})
