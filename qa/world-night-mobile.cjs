// Exercise the live specimen viewer and the optional calendar in the actual
// Tidehaven host. Only browser-local saves are created by this test.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')
async function night(browser){
 const {newSave}=await import('../docs/game.mjs')
 const {trails}=await import('../docs/trails.mjs')
 const {residents}=await import('../docs/starfall.mjs')
 const {families,clueAt}=await import('../docs/star-charts.mjs')
 const engine=browser.browserType().name()
 const root=process.env.QA_DIR||'qa-results'
 await fs.mkdir(root,{recursive:true})
 const server=await host()
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
 const errors=[],page=await context.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(14000)
 const key='vindfarerne-save-1'
 const photo=name=>page.screenshot({path:path.join(root,engine+'-'+name+'.png')})
 const progress=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).starfall,key)
 let frame
 const tap=s=>frame.locator(s).tap()
 async function ready(){
   frame=await (await page.waitForSelector('#worldFrame')).contentFrame()
   await frame.waitForSelector('#skyMaps')
 }
 try{
   await page.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
   await page.goto(server.url+'seed')
   const initial={...newSave(),muted:true,starfall:{book:Object.fromEntries(residents.map(k=>[k,2])),
     traces:Object.fromEntries(Object.entries(trails).map(([id,steps])=>[id,steps.length])),lodge:'east'}}
   await page.evaluate(([key,value])=>{
     localStorage.setItem(key,JSON.stringify(value))
     localStorage.setItem('windfarers-starfall-settings',JSON.stringify({graphics:'live',low:true}))
   },[key,initial])
   await page.goto(server.url+'#collection')
   await ready()
   await tap('[data-page=solstice]')
   if(engine==='chromium'){
     await frame.waitForSelector('.specArt.live canvas')
     await tap('#pose');await tap('#spin')
     assert.match(await frame.innerText('#pose'),/Walk/)
     assert.equal(await frame.locator('#specArt canvas').count(),1)
   }
   await photo('solstice')
   await tap('#allPages')
   await tap('#skyMaps')
   await photo('charts')
   assert.equal(await frame.locator('[data-map]').count(),13)
   await tap('[data-map="1"]')
   assert.equal(await frame.locator('[data-answer]').count(),0)
   await tap('#backMaps')
   await tap('[data-map="0"]')
   await photo('first')
   await tap('[data-answer=ember]')
   assert.match(await frame.innerText('#answer'),/Try again/)
   for(let i=0;i<families[0].length;i++){
     const log=await progress()
     const id=clueAt(log.charts,0)
     await tap('[data-answer="'+id+'"]')
     await page.waitForFunction(([k,i])=>JSON.parse(localStorage.getItem(k)).starfall.charts.lights[0]===i+1,[key,i])
   }
   await tap('#wearStars')
   await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.sky==='night',key)
   assert.equal((await progress()).charts.active,0)
   await frame.waitForSelector('#leave')
   await page.waitForTimeout(350)
   await photo('night')
   await page.setViewportSize({width:568,height:320})
   await page.waitForTimeout(350)
   await photo('wide')
   await page.reload()
   await ready();await tap('#skyMaps')
   assert.match(await frame.innerText('[data-map="0"]'),/In the sky/i)
   await tap('[data-map="0"]')
   await tap('#wearStars')
   await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.charts.active===null,key)
   assert.deepEqual((await progress()).traces,initial.starfall.traces)
   assert.deepEqual(errors,[])
   console.log('PASS',engine,'specimen, 13 charts, weekly lock, correct and wrong answers, equip, rotate, reopen, unequip')
 }catch(e){await photo('failure').catch(()=>{});console.log(errors);throw e}
 finally{await context.close();server.close()}
}
async function main(){
 const b=process.env.QA_BROWSER==='webkit'?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
   await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{await night(b)}finally{await b.close()}
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
