// Position every hidden glint on a small screen and verify its actual tap area.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const {chromium,webkit}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')
const {island}=require('./adventure-mobile.cjs')
const key='vindfarerne-save-1'
async function check(){
 const dir=process.env.QA_DIR||'qa-results'
 await fs.mkdir(dir,{recursive:true})
 const engine=process.env.QA_BROWSER==='webkit'?'webkit':'chromium'
 const browser=engine==='webkit'?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
  await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--disable-webgl']})
 const server=await host(),errors=[]
 const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:568,height:320},reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(14000)
 const {readAdventure,rosterOf,secrets,main,side}=await import('../src/adventure/progress.mjs')
 try{
  const save=await island(false)
  save.adventure=readAdventure(null,rosterOf())
  for(const id of [...main,...side,...secrets.slice(0,4)])save.adventure.records[id]={wins:1,bits:7}
  await page.goto(server.url+'seed')
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,save])
  await page.goto(server.url)
  const layouts=[[568,320],[667,375],[844,390],[320,568],[390,844],[1024,768]]
  async function fits(w,h,f,query){
    await page.setViewportSize({width:w,height:h})
    await f.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h])
    await f.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    const covered=await f.locator(query).evaluateAll(list=>list.flatMap(el=>{
      const {x,y,width,height}=el.getBoundingClientRect()
      return el.contains(document.elementFromPoint(x+width/2,y+height/2))?[]:[el.outerHTML.slice(0,70)]
    }))
    assert.deepEqual(covered,[],w+'×'+h+' '+query)
  }
  await page.locator('[data-action=adventure]').waitFor()
  for(const [w,h] of layouts){
   await fits(w,h,page,'.destinations button,.top button,.lens button')
   await page.screenshot({path:dir+'/chart-'+engine+'-portal-'+w+'.png'})
  }
  await page.locator('[data-action=adventure]').tap()
  const f=await (await page.waitForSelector('#adventureFrame')).contentFrame()
  const tap=selector=>f.locator(selector).tap()
  await f.waitForSelector('#questLog')
  const before=await f.locator('.awLand').getAttribute('style')
  await page.mouse.move(200,275)
  await page.mouse.down()
  await page.mouse.move(200,445,{steps:6})
  await page.mouse.up()
  assert.notEqual(await f.locator('.awLand').getAttribute('style'),before)
  await tap('#center')
  for(const id of secrets){
    await tap('#questLog')
    await tap('[data-mission="'+id+'"]')
    const sel='[data-secret="'+id+'"]'
    for(const [w,h] of layouts){
      await fits(w,h,f,sel)
      if([320,390].includes(w))await page.screenshot({path:dir+'/chart-'+engine+'-'+id+'-'+w+'.png'})
    }
    await tap(sel)
    await f.waitForSelector('#beginQuest')
    await tap('#backMap')
  }
  await tap('#party')
  await tap('#nursery')
  const cay=await (await page.waitForSelector('#worldFrame')).contentFrame()
  await cay.waitForSelector('#layEgg')
  assert.ok(page.url().endsWith('#nursery'))
  assert.deepEqual(errors,[])
  console.log('PASS',engine,'Tidehaven, pan, five map clues at six sizes and Starfall Nursery')
 }catch(e){await page.screenshot({path:dir+'/chart-failure-'+engine+'.png'});throw e}
 finally{await browser.close();server.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
