// node qa/frostspire-offline.cjs checks the lake's scope against both existing
// workers. QA_BROWSER=webkit switches engines. Test only an isolated guest.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const {host}=require('./world-collection-mobile.cjs')
const {emeraldSave}=require('./emberfall-mobile.cjs')
const Frost=require('../studio/frostspire/ice.js')
const {inspect}=require('../studio/frostspire/qa-frost.cjs')
const mainKey='vindfarerne-save-1',lakeKey='windfarers-frostspire-v1'
const serverKey='windfarers-frostspire-lake-'
async function run(external){
 const engine=process.env.QA_BROWSER==='webkit'?'webkit':'chromium'
 const useProxy=external&&process.env.HTTPS_PROXY
 const browser=await (engine==='webkit'?webkit:chromium).launch({
   executablePath:process.env[engine.toUpperCase()+'_PATH']||undefined,
   ...(useProxy?{proxy:{server:useProxy}}:{}),
   ...(engine==='chromium'?{args:['--enable-unsafe-swiftshader']}: {})
 })
 const server=external?null:await host()
 const root=external||server.url,lake=root+'frostspire/'
 const errors=[]
 try{
  const context=await browser.newContext({isMobile:true,hasTouch:true,deviceScaleFactor:1,
   viewport:{width:390,height:844},reducedMotion:'reduce',ignoreHTTPSErrors:!!useProxy})
  const page=await context.newPage()
  page.setDefaultTimeout(40000)
  page.on('pageerror',e=>errors.push(e.message))
  async function visit(url){await page.goto(url,{waitUntil:'domcontentloaded'})}
  async function worldReady(){
    const frame=await (await page.waitForSelector('#adventureFrame')).contentFrame()
    await frame.waitForSelector('[data-region="0"]')
    return frame
  }
  const data=key=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  async function counts(){
    const entries=await page.evaluate(async()=>Promise.all((await caches.keys()).map(async k=>[k,(await (await caches.open(k)).keys()).length])))
    return Object.fromEntries(entries)
  }
  async function installed(prefix){
    for(let n=0;n<120;n++){
      if(Object.entries(await counts()).some(([k,v])=>k.startsWith(prefix)&&v>0))return
      await page.waitForTimeout(900)
    }
    throw Error('Missing '+prefix)
  }
  await visit(root+'#emberfall')
  await worldReady()
  await installed('vindfarerne-world-')
  await installed('windfarers-wilds-')
  const original=await counts()
  const fixture=await emeraldSave(true)
  await page.evaluate(([key,value])=>localStorage.setItem(key,JSON.stringify(value)),[mainKey,fixture])
  await visit(lake)
  await page.waitForSelector('#board[data-level="1"]')
  await page.evaluate(()=>navigator.serviceWorker.ready.then(reg=>reg.scope))
  await installed(serverKey)
  await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/frostspire/sw.js'))
  assert.equal(await page.evaluate(()=>navigator.serviceWorker.controller.scriptURL),lake+'sw.js')
  assert.deepEqual(await page.evaluate(inspect),[])
  assert.deepEqual(await data(mainKey),fixture)
  const after=await counts()
  for(const [k,n] of Object.entries(original))assert.equal(after[k],n)
  if(server)server.disconnect()
  if(engine==='chromium')await context.setOffline(true)
  await page.reload()
  await page.waitForSelector('#board')
  const tap=selector=>page.locator(selector).tap()
  for(const [i,stage] of Frost.levels.entries()){
    await page.waitForSelector('#board[data-level="'+(i+1)+'"]')
    for(const dir of Frost.solve(stage))await tap('[data-dir="'+dir+'"]')
    await page.waitForSelector('#next')
    await tap('#next')
  }
  await tap('#daily')
  await page.waitForSelector('#board[data-level="8"]')
  const state=await data(lakeKey)
  const challenge=require('../studio/frostspire/daily.json')[(state.day%365+365)%365]
  for(const dir of Frost.solve(challenge))await tap('[data-dir="'+dir+'"]')
  await page.waitForSelector('#next')
  const record=await data(lakeKey)
  assert.equal(record.results[state.day],challenge.par)
  assert.deepEqual(record.best,Frost.levels.map(l=>l.par))
  assert.deepEqual(await data(mainKey),fixture)
  await visit(root+'#emberfall')
  const frame=await worldReady()
  assert.ok(await frame.locator('[data-region="1"]').isEnabled())
  assert.deepEqual(await data(lakeKey),record)
  assert.deepEqual((await data(mainKey)).adventure,fixture.adventure)
  assert.deepEqual(errors,[])
  console.log('PASS',engine,root,'7 bells + daily, separate scores, return to Emberfall, caches',after)
 }finally{
  server?.close()
  await browser.close()
 }
}
module.exports={run}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})
