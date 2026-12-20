// QA_V11_DOCS=../v11/docs node qa/emberfall-upgrade.cjs
// Point QA_V11_DOCS at docs/ in a complete 11.0 checkout. Build the game and
// the portable HTML first. QA_BROWSER=webkit uses WebKit instead of Chromium.
// QA_UPGRADE_ONLY=1 or QA_PORTABLE_ONLY=1 isolates one run.
// QA_LIVE=1 requests animated battles instead of reduced motion.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright')
const {completeWilds,demoRoster,demoKey,output}=require('../studio/standalone-adventure.cjs')
const {battle,layout}=require('./adventure-mobile.cjs')
const current=path.resolve(__dirname,'../docs')
const baseline=path.resolve(process.env.QA_V11_DOCS||path.join(__dirname,'../../v11/docs'))
const prefix='/drageoyene/docs/',key='vindfarerne-save-1',folder=process.env.QA_DIR||'qa-results'
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',webmanifest:'application/manifest+json',
  css:'text/css',webp:'image/webp',png:'image/png',svg:'image/svg+xml'}
const art=['wilds.webp','arena.webp','harbour.webp','forge.webp','fleet.webp','cavern.webp','kilns.webp','sky.webp']
const siblings=['windfarers-standalone-adventure-v11','windfarers-standalone-emberfall-v11-1',
  'windfarers-standalone-cay-v10','windfarers-arena-v1','windfarers-bloodline-v2',key+':other']
const screen={viewport:{width:390,height:844},isMobile:true,hasTouch:true,
  reducedMotion:process.env.QA_LIVE==='1'?'no-preference':'reduce'}
const shot=(page,name)=>page.screenshot({path:path.join(folder,name+'.png'),scale:'css'})
const sentinels=ids=>Object.fromEntries(ids.map((id,i)=>[id,JSON.stringify({coins:23+i,party:['brook','fern','ember']})]))
const read=(page,k)=>page.evaluate(id=>JSON.parse(localStorage.getItem(id)),k)
const write=(page,values)=>page.evaluate(entries=>{for(const [k,v] of Object.entries(entries))localStorage.setItem(k,v)},values)
async function untouched(page,old){
 const others=await page.evaluate(ids=>Object.fromEntries(ids.map(k=>[k,localStorage.getItem(k)])),Object.keys(old))
 assert.deepEqual(others,old,'another campaign or an earlier demo changed')
}
async function seed(){
 const load=file=>import(pathToFileURL(path.resolve(baseline,file)).href)
 const {newSave}=await load('game.mjs')
 const {readStarfall}=await load('starfall.mjs')
 const {readNursery,nurseryEvent,careSteps}=await load('nursery.mjs')
 const {rosterOf,apply}=await load('../src/adventure/progress.mjs')
 const {solution}=await load('../src/adventure/story.mjs')
 let nursery=readNursery()
 const at=Date.now()-86400000,species='ashdrift'
 const act=value=>{nursery=nurseryEvent(nursery,{event:'brood',value},at)}
 act({action:'pair',a:1,b:3})
 careSteps(species).forEach((step,stage)=>act({action:'tend',species,step,stage}))
 act({action:'hatch',species})
 act({action:'pair',a:1,b:2})
 act({action:'tend',species:'cinderwing',stage:0,step:careSteps('cinderwing')[0]})
 const starfall=readStarfall({nursery,sky:'night',fave:'ember',book:{ember:2,brook:2},
   traces:{sunburst:2},seek:'briar',cover:'ember'})
 const roster=rosterOf(starfall)
 assert.ok(roster.includes(species)&&starfall.nursery.egg.stage===1)
 let adventure=await completeWilds(path.dirname(baseline),roster,'classic')
 adventure=apply(adventure,{action:'attempt',id:'s1',answers:solution('s1')},roster)
 assert.equal(adventure.records.s1.wins,1)
 assert.equal(adventure.chapter,undefined,'expected the original 11.0 format')
 return {...newSave(),starfall,adventure,name:'Mira',muted:true,coins:742,food:117,egg:'sunroot',pairedAt:Date.now(),
   skyLeague:{records:{'t-ember':{bits:1}},crest:'ember',team:['brook','voltclaw','ember']}}
}
async function host(){
 let root=baseline
 const missed=[]
 const server=http.createServer((req,res)=>{
   const url=new URL(req.url,'http://localhost').pathname
   if(!root){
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
 return {origin,url:origin+prefix,missed,upgrade(){root=current},disconnect(){root=null},
   close(){server.close();server.closeAllConnections()}}
}
async function readyWorkers(page,old=[]){
 const start=Date.now()
 for(;;){
   const info=await page.evaluate(async()=>{
     const regs=await navigator.serviceWorker.getRegistrations()
     const keys=await caches.keys()
     return {keys,idle:regs.length===2&&regs.every(r=>r.active?.state==='activated'&&!r.installing&&!r.waiting)}
   })
   const keys=info.keys.filter(k=>k.startsWith('vindfarerne-world-')||k.startsWith('windfarers-wilds-'))
   if(info.idle&&keys.length===2&&old.every(k=>!info.keys.includes(k)))return keys
   if(Date.now()-start>35000)throw Error('Workers not updated: '+JSON.stringify(info))
   await page.waitForTimeout(150)
 }
}
async function checkArt(frame,name,base){
 const {ids}=await import('../docs/species.mjs')
 const files=await frame.evaluate(async key=>(await(await caches.open(key)).keys()).map(r=>r.url),name)
 const expected=['./','index.html','app.mjs','adventure.css','../mira.webp',...art,
   ...ids.map(id=>'../lab/bloodline/'+id+'.webp')]
 for(const f of expected)assert.ok(files.includes(new URL(f,base+'adventure/').href),'Uncached '+f)
 const images=files.filter(url=>url.endsWith('.webp'))
 for(let i=0;i<images.length;i+=5)await frame.evaluate(urls=>Promise.all(urls.map(async url=>{
   const image=new Image()
   image.src=url
   await image.decode()
   if(!image.naturalWidth||!image.naturalHeight)throw Error('Unreadable art '+url)
 })),images.slice(i,i+5))
 console.log(images.length,'WebP images decoded offline')
}
async function travel(frame,n){
 await frame.locator('#regions').tap()
 await frame.locator('[data-region="'+n+'"]').tap()
 await frame.waitForSelector('[data-node="'+['m1','e1','e6','e11'][n]+'"]')
}
async function quay(frame){
 const {solution}=await import('../src/adventure/story.mjs')
 const tap=s=>frame.locator(s).tap()
 await tap('#questLog')
 await tap('[data-mission=e1]')
 await tap('#beginQuest')
 const answers=solution('e1')
 assert.ok(answers.length>0)
 for(const n of answers)await tap('[data-piece="'+n+'"]')
 await tap('[data-puzzle=finish]')
 await tap('#backMap')
}
async function upgrade(browser){
 const engine=browser.browserType().name(),label='upgrade-11-1-'+engine
 const player=await seed(),other=sentinels([...siblings,demoKey])
 const server=await host(),context=await browser.newContext(screen),errors=[]
 await context.route(/^https?:/,r=>r.request().url().startsWith(server.origin+'/')?r.continue():r.abort())
 let page,frame,original
 const tap=s=>frame.locator(s).tap()
 const waitSave=field=>page.waitForFunction(([k,test])=>{
   const s=JSON.parse(localStorage.getItem(k)).adventure
   return test==='hatch'?s.party[0]==='ashdrift':test==='sun'?s.glass==='sun':
      typeof test==='number'?s.chapter===test:s.records[test]?.wins===1
 },[key,field])
 async function verify(){
   const {adventure,...campaign}=await read(page,key)
   assert.deepEqual(campaign,original,'island, league or nursery save changed')
   await untouched(page,other)
   return adventure
 }
 async function cold(hash='#adventure'){
   const previous=page
   page=await context.newPage()
   page.setDefaultTimeout(24000)
   page.on('pageerror',e=>errors.push(e.message))
   if(previous)await previous.close()
   else{
     await page.goto(server.origin+'/seed')
     await write(page,{...other,[key]:JSON.stringify(player)})
   }
   await page.goto(server.url+hash)
   frame=await (await page.waitForSelector('#adventureFrame')).contentFrame()
   await frame.waitForSelector('body[data-ready=true] '+(hash==='#emberfall'?'#sail':'#questLog'))
   await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
   await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/adventure/sw.js'))
 }
 try{
   await cold()
   assert.equal(await frame.locator('#regions').count(),0)
   const {adventure,...campaign}=await read(page,key)
   original=campaign
   assert.deepEqual(adventure,player.adventure)
   assert.deepEqual(original.starfall,player.starfall)
   assert.deepEqual(original.skyLeague,player.skyLeague)
   await tap('#party')
   await tap('[data-slot="0"]')
   await tap('[data-dragon=ashdrift]')
   await tap('#backMap')
   await waitSave('hatch')
   const before=await verify(),old=await readyWorkers(page)
   assert.deepEqual(before.party,['ashdrift','brook','fern'])
   assert.deepEqual(before.records,adventure.records)
   console.log(label,'11.0 ready',old)
   server.upgrade()
   await page.evaluate(async()=>Promise.all((await navigator.serviceWorker.getRegistrations()).map(r=>r.update())))
   const next=await readyWorkers(page,old)
   console.log(label,'11.1 activated',next)
   // This is the first cold start after the download. Both the map and
   // the parent must work from their own new caches without a second visit.
   server.disconnect()
   if(engine==='chromium')await context.setOffline(true)
   await cold()
   await checkArt(frame,next.find(k=>k.startsWith('windfarers-wilds-')),server.url)
   await travel(frame,1)
   await waitSave(1)
   const upgraded=await verify()
   for(const k of ['party','records','xp','mode'])assert.deepEqual(upgraded[k],before[k],k+' lost on entry')
   assert.equal(upgraded.glass,null)
   await shot(page,label+'-harbour')
   await quay(frame)
   await waitSave('e1')
   const first=await verify()
   assert.equal(first.records.e1.stars,3)
   for(const id of Object.keys(before.xp)){
     assert.equal(first.xp[id],before.xp[id]+(before.party.includes(id)?3:0),'XP transfer '+id)
   }
   await tap('#questLog')
   await tap('[data-mission=e2]')
   await tap('[data-glass=sun]')
   await waitSave('sun')
   const equipped=await verify()
   console.log(label,'first puzzle solved, sun glass equipped, XP carried over')
   await cold()
   assert.deepEqual(await verify(),equipped)
   await tap('#questLog')
   await tap('[data-mission=e2]')
   assert.equal(await frame.locator('[data-glass=sun]').getAttribute('aria-pressed'),'true')
   await tap('#beginQuest')
   const {buildFight}=await import('../src/adventure/progress.mjs')
   const fight=buildFight(equipped,'e2')
   assert.equal(fight.teams[0][0].focus,2)
   assert.ok(await battle(frame,'e2',fight),'Ashdrift should win the first encounter')
   await waitSave('e2')
   await tap('#backMap')
   const after=await verify()
   assert.equal(after.xp.ashdrift,6)
   console.log(label,'first battle won after offline restart')
   await travel(frame,0)
   await waitSave(0)
   await cold()
   const home=await verify()
   assert.equal(home.chapter,0)
   assert.deepEqual(home.xp,after.xp)
   assert.deepEqual(home.party,before.party)
   const {e1,e2,...records}=home.records
   assert.deepEqual(records,before.records)
   assert.deepEqual([e1,e2],[after.records.e1,after.records.e2])
   await shot(page,label+'-wilds')
   await travel(frame,1)
   await waitSave(1)
   await cold('#emberfall')
   assert.equal(await frame.locator('[data-region="1"]').getAttribute('aria-current'),'location')
   for(const n of [2,3])assert.ok(await frame.locator('[data-region="'+n+'"]').isDisabled())
   await shot(page,label+'-regions')
   await tap('#backMap')
   await frame.waitForSelector('[data-node=e1]')
   assert.deepEqual(await verify(),after)
   assert.deepEqual(errors,[])
   assert.deepEqual(server.missed,[])
   console.log('PASS',label,'11.0 → 11.1, both workers, offline quest and battle, XP, glass and regional roundtrip')
 }catch(e){
   await shot(page,label+'-error').catch(()=>{})
   console.error(errors,server.missed,(await frame?.locator('body').innerText({timeout:1000}).catch(()=>''))?.slice(-600))
   throw e
 }finally{await context.close();server.close()}
}
async function portable(browser){
 const engine=browser.browserType().name(),label='demo-11-1-'+engine
 const external=[],errors=[],other=sentinels([key,...siblings])
 // WebKit's offline protocol rejects blob: and file: urls too. Reject and
 // count every HTTP(S) attempt in both engines, including on first open.
 const context=await browser.newContext({...screen,offline:engine==='chromium'})
 await context.route(/^https?:/,r=>{external.push(r.request().url());return r.abort()})
 const page=await context.newPage()
 page.setDefaultTimeout(18000)
 page.on('pageerror',e=>errors.push(e.message))
 const tap=s=>page.locator(s).tap()
 const progress=()=>read(page,demoKey)
 const reload=async()=>{
   const before=await progress()
   await page.reload()
   await page.waitForSelector('body[data-ready=true] #questLog')
   assert.equal(await page.locator('#trialAbout[open]').count(),0)
   assert.deepEqual(await progress(),before)
   await untouched(page,other)
 }
 try{
   await page.goto(pathToFileURL(output).href)
   await page.waitForSelector('#trialAbout[open]')
   await write(page,other)
   for(const [width,height] of [[320,568],[568,320],[390,844]]){
     await page.setViewportSize({width,height})
     await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
     assert.deepEqual(await page.evaluate(layout),[])
     await shot(page,label+'-welcome-'+width)
   }
   await tap('#trialAbout button')
   await page.waitForSelector('[data-node=e1]')
   assert.deepEqual(await page.evaluate(layout),[])
   await shot(page,label+'-harbour')
   const initial=await progress()
   assert.equal(initial.mode,'story')
   assert.equal(initial.chapter,1)
   assert.equal(initial.records.m15.wins,1)
   assert.equal(Object.keys(initial.records).length,15)
   await tap('#leave')
   await tap('#trialAbout button')
   await tap('#party')
   assert.deepEqual(await page.evaluate(layout),[])
   await shot(page,label+'-team')
   const names=await page.locator('[data-dragon]').evaluateAll(nodes=>nodes.map(n=>n.dataset.dragon))
   assert.deepEqual(names,demoRoster)
   await tap('[data-slot="0"]')
   await tap('[data-dragon=brine]')
   await tap('#backMap')
   await quay(page)
   assert.equal((await progress()).xp.brine,3)
   await reload()
   await tap('#questLog')
   await tap('[data-mission=e2]')
   await tap('[data-glass=tide]')
   const equipped=await progress()
   assert.equal(equipped.glass,'tide')
   await tap('#beginQuest')
   const {buildFight}=await import('../src/adventure/progress.mjs')
   const start=buildFight(equipped,'e2')
   assert.ok(await battle(page,'e2',start))
   await tap('#backMap')
   await reload()
   const result=await progress()
   assert.equal(result.xp.brine,6)
   assert.equal(result.records.e2.wins,1)
   await travel(page,0)
   await tap('#questLog')
   assert.equal(await page.locator('[data-mission]').count(),30)
   await tap('#backMap')
   await travel(page,1)
   await reload()
   assert.deepEqual(await progress(),result)
   // The session copy recovers if a browser denies persistent file storage
   // on a later reload. Opening the demo must never overwrite old keys.
   await page.evaluate(k=>localStorage.removeItem(k),demoKey)
   await page.reload()
   await page.waitForSelector('body[data-ready=true] #questLog')
   assert.deepEqual(await progress(),result)
   await untouched(page,other)
   // A private browser may deny both stores. Enter the map and play there
   // without relying on access to any persistent API.
   await page.addInitScript(()=>{
     for(const key of ['localStorage','sessionStorage'])
       Object.defineProperty(window,key,{get(){throw new DOMException('Storage blocked','SecurityError')}})
   })
   await page.reload()
   await page.waitForSelector('#trialAbout[open]')
   assert.match(await page.locator('#trialSaving').innerText(),/blocks saving/)
   await tap('#trialAbout button')
   await tap('#go')
   await page.waitForSelector('#beginQuest')
   assert.deepEqual(external,[])
   assert.deepEqual(errors,[])
   console.log('PASS',label,'file offline, seven visitors, both maps, battle, reload, session recovery')
 }catch(e){
   await shot(page,label+'-error').catch(()=>{})
   console.error(errors,external,(await page.locator('body').innerText({timeout:1000}).catch(()=>'')).slice(-600))
   throw e
 }finally{await context.close()}
}
async function main(){
 const demo=process.env.QA_UPGRADE_ONLY!=='1',migrate=process.env.QA_PORTABLE_ONLY!=='1'
 if(!demo&&!migrate)throw Error('Select only one of QA_UPGRADE_ONLY and QA_PORTABLE_ONLY')
 if(migrate&&!fs.existsSync(path.join(baseline,'../src/adventure/progress.mjs')))throw Error('Set QA_V11_DOCS to docs/ in an 11.0 checkout')
 if(demo&&!fs.existsSync(output))throw Error('Run npm run adventure:offline first')
 fs.mkdirSync(folder,{recursive:true})
 const browser=process.env.QA_BROWSER==='webkit'?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   if(migrate)await upgrade(browser)
   if(demo)await portable(browser)
 }finally{await browser.close()}
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1})
