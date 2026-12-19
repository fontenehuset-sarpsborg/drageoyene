// Exercise the checked-in PWA from an isolated origin without a real account.
const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const {chromium} = require('playwright')
const docs = path.resolve(__dirname, '../docs')
const mime = {html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',
  webmanifest:'application/manifest+json',webp:'image/webp',png:'image/png'}
const server = http.createServer(async (req,res)=>{
  try {
    const filename = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html'
    const ext = filename.split('.').pop()
    if (!/^[\w.-]+$/.test(filename) || !Object.hasOwn(mime,ext)) throw Error()
    const bytes = await fs.readFile(path.join(docs,filename))
    res.writeHead(200,{'Content-Type':mime[ext]}).end(bytes)
  } catch { res.writeHead(404).end() }
})

async function test(page) {
  const {BALANCE:B}=await import('../docs/game.mjs')
  const [,young,adult]=B.growth
  const price=level=>B.care.meals*B.care.serving[level-1]
  const before=young-1
  // Fund only the two reveals, intervening levels and one reduced-motion reveal.
  let food=price(before)
  for(let level=before;level<adult;level++)food+=price(level)
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:') && r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(20000)
  const dir = process.env.QA_DIR||'qa-results'
  const button = command=>page.locator('[data-action="'+command+'"]').last()
  const tap = command=>button(command).tap()
  const save = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const dialog = page.locator('.modal')
  const transformation = dialog.locator('.care .evolution')
  const portrait = dialog.locator('.feedPortrait canvas').first()
  const capture = async name=>{
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' page overflow')
    assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+2),name+' modal overflow')
    await page.screenshot({path:dir+'/evolution-'+name+'.png',timeout:12000})
  }
  const check = async(level,food,age)=>{
    const state=await save()
    assert.equal(state.levels.ember,level)
    assert.equal(state.food,food)
    assert.equal(state.meals.ember,0)
    assert.equal(await portrait.getAttribute('data-age'),String(age))
    assert.ok((await dialog.innerText()).includes('Lv. '+level))
  }
  await page.goto('http://127.0.0.1:'+server.address().port+'/')
  await button('view:dragons').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.evaluate(({before,food})=>{
    const key='vindfarerne-save-1'
    const state=JSON.parse(localStorage.getItem(key))
    state.levels.ember=state.levels.brook=before
    state.food=food
    localStorage.setItem(key,JSON.stringify(state))
  },{before,food})
  await page.context().setOffline(true)
  await page.reload()
  await tap('view:dragons')
  await tap('care:ember')
  assert.equal(await portrait.getAttribute('data-age'),'0')
  // A software WebGL screenshot may take longer than the entire reveal.
  // Freeze only the skip checks. The adult reveal below runs in real time.
  const now=Date.now()
  await page.clock.install({time:new Date(now)})
  await page.clock.pauseAt(new Date(now+1000))
  await tap('finishMeal:ember')
  await button('skipEvolution').waitFor()
  assert.equal(await transformation.count(),1)
  assert.equal((await save()).levels.ember,young,'Level must save before the reveal finishes')
  await capture('young')
  await tap('skipEvolution')
  await transformation.waitFor({state:'hidden',timeout:1200})
  await page.clock.resume()
  food-=price(before)
  await check(young,food,1)
  for(let level=young;level<adult-1;level++){
    await tap('finishMeal:ember')
    food-=price(level)
    await check(level+1,food,1)
    assert.equal(await transformation.count(),0,'Ordinary level-ups do not evolve')
  }
  await page.setViewportSize({width:390,height:844})
  const start=Date.now()
  await tap('finishMeal:ember')
  await transformation.waitFor()
  assert.deepEqual(await transformation.locator('canvas').evaluateAll(list=>list.map(c=>c.dataset.age)),['1','2'])
  await page.waitForFunction(()=>{const el=document.querySelector('.evoNew');return el&&+getComputedStyle(el).opacity>.98})
  await capture('adult')
  await transformation.waitFor({state:'hidden',timeout:6000})
  assert.ok(Date.now()-start>=B.evolutionMs-250,'Evolution ended early')
  await check(adult,price(before),2)
  await tap('close')
  await dialog.waitFor({state:'hidden'})
  const beforeReplay=await save()
  await tap('genes:ember')
  await dialog.locator('.stageAlbum summary').tap()
  assert.deepEqual(await dialog.locator('.stageAlbum canvas').evaluateAll(cs=>cs.map(c=>c.dataset.age)),['0','1','2'])
  await capture('album')
  await tap('stageInspect:ember:1')
  await button('evoReplay:ember:1').waitFor()
  await tap('close')
  await tap('inspect:ember')
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+1000)))
  await tap('evoReplay:ember:2')
  const replay=dialog.locator('.specimen .evolution')
  await replay.waitFor()
  assert.match(await replay.textContent(),/Evolution replay/)
  assert.equal(await replay.locator('.evoNew canvas').getAttribute('data-age'),'2')
  await capture('replay')
  await tap('skipEvolution')
  await replay.waitFor({state:'hidden',timeout:1200})
  await page.clock.resume()
  await tap('close')
  assert.deepEqual(await save(),beforeReplay,'Replaying a transformation must not change the save')
  await page.emulateMedia({reducedMotion:'reduce'})
  await tap('care:brook')
  await tap('finishMeal:brook')
  assert.equal((await save()).levels.brook,young)
  assert.equal((await save()).food,0)
  assert.equal(await dialog.locator('.care').evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().duration>100).length),0,'Reduced motion should suppress animations')
  assert.equal(await button('skipEvolution').textContent(),'Continue')
  await capture('reduced')
  await tap('close')
  await dialog.waitFor({state:'hidden'})
  await page.reload()
  await tap('view:dragons')
  await tap('care:ember')
  await check(adult,0,2)
  assert.equal(await transformation.count(),0)
  await capture('persisted')
  assert.deepEqual(errors,[])
  console.log('PASS Offline evolution, skip, automatic dismissal, replay, reduced motion, close and persisted adult')
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true})
    try{await test(page)}catch(e){
      console.error(await page.locator('body').innerText().catch(()=>''))
      await page.screenshot({path:(process.env.QA_DIR||'qa-results')+'/evolution-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
