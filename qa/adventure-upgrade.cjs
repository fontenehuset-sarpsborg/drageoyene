// Seed a real 10.0 installation in a fresh browser and replace its files with
// this build. Point QA_V10_DOCS at the docs directory of an unmodified v10 checkout.
// Example: QA_V10_DOCS=../v10/docs QA_BROWSER=webkit node qa/adventure-upgrade.cjs
const assert=require('node:assert/strict')
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright')
const {battle}=require('./adventure-mobile.cjs')
const current=path.resolve(__dirname,'../docs')
const baseline=process.env.QA_V10_DOCS?path.resolve(process.env.QA_V10_DOCS):path.resolve(__dirname,'../../v10/docs')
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

  // Keep the campaign, the independent lab and a partially tended second
  // island egg populated so cross-mode save errors are visible.
  const {readNursery,nurseryEvent,careSteps,lessonPath}=await oldModule('nursery.mjs')
  const now=Date.now()-86400000,species='ashdrift'
  let nursery=readNursery()
  const act=value=>{nursery=nurseryEvent(nursery,{event:'brood',value},now)}
  act({action:'pair',a:1,b:3})
  careSteps(species).forEach((step,stage)=>act({action:'tend',species,step,stage}))
  act({action:'hatch',species})
  act({action:'lesson',age:0,species,path:lessonPath(species,0)})
  act({action:'pair',a:1,b:2})
  act({action:'tend',species:'cinderwing',stage:0,step:careSteps('cinderwing')[0]})
  assert.equal(nursery.roster.at(-1).lessons,1)
  assert.equal(nursery.featured,'ashdrift')
  assert.deepEqual(nursery.egg,{species:'cinderwing',stage:1,parents:[1,2]})
  let lab=newNest()
  for(let step=guide(lab,'wraith');step;step=guide(lab,'wraith'))lab=hatch(lab,...step.parents)
  assert.equal(lab.roster.length,10)
  const starfall=readStarfall({
    nursery,book:{ember:2,voltclaw:2,brook:2,fern:2,nightveil:2,nightbolt:1},
    traces:{sunburst:2,briar:1},seek:'briar',cover:'sunburst',lodge:'west',fave:'ember',sky:'night',
    charts:{since:Math.floor(Date.now()/86400000)-8,lights:{0:3},active:0}
  })
  assert.equal(starfall.charts.active,0)
  assert.equal(starfall.traces.briar,1)
  assert.deepEqual(starfall.nursery,nursery)
  const player={...newSave(),starfall,name:'Aster',muted:true,coins:714,food:321,
    hatched:['sprig'],egg:'sunroot',pairedAt:Date.now(),
    skyLeague:{records:{'t-ember':{bits:1}},crest:'ember',team:['brook','voltclaw','ember']}}
  const isolated={
    'windfarers-standalone-cay-v10':JSON.stringify({muted:true,progress:starfall}),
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
    page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(server.url)&&!r.url().endsWith('/sw.js'))errors.push(r.url())})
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
    const {adventure,...campaign}=await saved()
    assert.deepEqual(campaign,prior)
    const other=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(isolated))
    assert.deepEqual(other,isolated)
    return adventure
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

  async function nursery(){
    await cold(server.url+'#nursery')
    await island()
    await frame.waitForSelector('#tendEgg')
    assert.match(await frame.locator('.panelhead').innerText(),/1 \/ 3/)
    await tap('#families')
    await tap('[data-kin="6"]')
    assert.match(await frame.locator('.panelhead').innerText(),/Ashdrift/i)
    assert.match(await frame.locator('.nestRight h3').innerText(),/Adult/i)
  }
  async function album(){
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
  }
  async function waitForApp(old){
    await page.evaluate(async()=>{
      const root=(await navigator.serviceWorker.getRegistrations()).find(r=>r.scope.endsWith('/docs/'))
      await root.update()
    })
    const started=Date.now()
    for(;;){
      const keys=await cachesNow()
      if(!keys.includes(old)&&keys.some(k=>k.startsWith('vindfarerne-world-'))&&await page.evaluate(async()=>
        (await navigator.serviceWorker.getRegistrations()).every(r=>r.active?.state==='activated'&&!r.installing&&!r.waiting)))return keys
      if(Date.now()-started>30000)throw Error('Incomplete upgrade: '+keys.join(', '))
      await page.waitForTimeout(120)
    }
  }
  async function adventure(){
    await cold(server.url+'#adventure')
    frame=await (await page.waitForSelector('#adventureFrame')).contentFrame()
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/adventure/sw.js'))
    await frame.waitForSelector('body[data-ready=true] [data-node="m1"]')
  }
  async function firstQuest(){
    const {solution}=await import('../src/adventure/story.mjs')
    await tap('[data-node="m1"]')
    await tap('#beginQuest')
    for(const key of solution('m1'))await tap('[data-piece="'+key+'"]')
    await tap('[data-puzzle=finish]')
    await frame.waitForSelector('#nextQuest')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).adventure?.records?.m1?.wins===1,key)
    const played=await verify()
    assert.equal(played.records.m1.stars,3)
    assert.deepEqual(played.party,['ember','brook','fern'])
    assert.equal(played.xp.ashdrift,0)
    await tap('#backMap')
    await tap('#party')
    await tap('[data-slot="0"]')
    const available=await frame.locator('[data-dragon]').evaluateAll(buttons=>buttons.map(b=>b.dataset.dragon))
    assert.deepEqual(available.sort(),['ashdrift','brook','ember','fern','voltclaw'])
    await tap('[data-dragon=ashdrift]')
    await tap('#backMap')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).adventure?.party?.[0]==='ashdrift',key)
    const updated=await verify()
    assert.deepEqual(updated.records,played.records)
    return updated
  }
  async function fightWithHatchling(played){
    const {buildFight}=await import('../src/adventure/progress.mjs')
    await tap('[data-node="m2"]')
    await tap('#beginQuest')
    const skipPhoto=async()=>{}
    const won=await battle(frame,'m2',buildFight(played,'m2'),skipPhoto,skipPhoto)
    assert.ok(won,'Expected the returning player to beat the first encounter')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).adventure.records.m2?.wins===1,key)
    const updated=await verify()
    assert.ok(updated.xp.ashdrift>0)
    assert.equal(updated.xp.ember,played.xp.ember,'Resting founder gained XP')
    assert.deepEqual(updated.records.m1,played.records.m1)
    return updated
  }
  async function offlineAssets(){
    const name=(await cachesNow()).find(key=>key.startsWith('windfarers-wilds-'))
    assert.ok(name,'Missing adventure cache')
    const files=await frame.evaluate(async name=>(await(await caches.open(name)).keys()).map(r=>r.url),name)
    const {ids}=await import('../docs/species.mjs')
    const expected=['./','index.html','app.mjs','adventure.css','wilds.webp','arena.webp','../mira.webp',
      ...ids.map(id=>'../lab/bloodline/'+id+'.webp')]
    for(const file of expected)assert.ok(files.includes(new URL(file,server.url+'adventure/').href),'Uncached '+file)
    const pictures=files.filter(file=>/\.webp(\?|$)/.test(file))
    // Decode in small batches to avoid retaining an entire album in memory.
    for(let i=0;i<pictures.length;i+=6)await frame.evaluate(urls=>Promise.all(urls.map(async url=>{
      const image=new Image()
      image.src=url
      await image.decode()
      if(!image.naturalWidth||!image.naturalHeight)throw Error('Unreadable offline art '+url)
    })),pictures.slice(i,i+6))
    console.log(engine,pictures.length,'cached adventure images decoded offline')
  }
  try{
    await cold(server.origin+'/seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},{
      [key]:JSON.stringify(player),...isolated,'windfarers-starfall-settings':'{"graphics":"sprites","low":true}'})
    await lab()
    await album()
    await nursery()
    prior=await saved()
    assert.deepEqual(prior.starfall,player.starfall)
    assert.equal(prior.egg,player.egg)
    assert.deepEqual(prior.skyLeague,player.skyLeague)
    assert.equal(await verify(),undefined)
    const caches=await cachesNow()
    const old=caches.find(k=>k.startsWith('vindfarerne-world-'))
    const reserve=caches.find(k=>k.startsWith('windfarers-starfall-'))
    const archive=caches.find(k=>k.startsWith('windfarers-dragon-book-'))
    assert.ok(old&&reserve&&archive)
    console.log(engine,'10.0 ready',caches)
    server.upgrade()
    const next=await waitForApp(old)
    assert.ok(next.includes(archive)&&next.includes(reserve),'An unrelated service worker cache was deleted')
    // One online visit installs the new frame's own worker. No quest has
    // started yet. All gameplay and subsequent starts use only local caches.
    await adventure()
    const initial=await verify()
    console.log(engine,'11.0 activated',await cachesNow())
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
    await adventure()
    await offlineAssets()
    assert.deepEqual(await verify(),initial)
    const played=await firstQuest()
    await adventure()
    assert.deepEqual(await verify(),played)
    console.log(engine,'First puzzle and Ashdrift team restored offline')
    const beforeReturn=await fightWithHatchling(played)
    await adventure()
    assert.deepEqual(await verify(),beforeReturn)
    console.log(engine,'First battle and Ashdrift XP restored offline')
    await nursery()
    await album()
    await lab()
    assert.deepEqual(await verify(),beforeReturn)
    assert.deepEqual(errors,[])
    assert.deepEqual(server.missed,[])
    console.log('PASS',engine,'10.0 → 11.0 offline adventure, egg, hatchling, journal, chart, campaign and 10-dragon lab')
  }catch(e){
    fs.mkdirSync(folder,{recursive:true})
    await page?.screenshot({path:path.join(folder,'adventure-upgrade-'+engine+'.png'),scale:'css'}).catch(()=>{})
    const screen=await frame?.locator('body').innerText({timeout:800}).catch(()=>'')
    console.error(engine,errors,server.missed,await cachesNow().catch(()=>[]),screen?.slice(-700))
    throw e
  }finally{await context.close();server.close()}
}
async function main(){
  if(!fs.existsSync(path.join(baseline,'world/sw.js')))throw Error('Set QA_V10_DOCS to the original 10.0 docs directory')
  const browser=process.env.QA_BROWSER==='webkit'?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await upgrade(browser)}finally{await browser.close()}
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1})
