// node qa/formation-mobile.cjs or QA_BROWSER=webkit node qa/formation-mobile.cjs
// One fresh origin per run. Every interaction after the first visit is offline.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const http=require('node:http')
const path=require('node:path')
const {chromium,webkit,devices}=require('playwright')
const docs=path.resolve(__dirname,'../docs')
const output=process.env.QA_DIR||'qa-results'
const scope='/drageoyene/docs/'
const sizes=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',
  webp:'image/webp',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2',json:'application/json'}
const saves={'vindfarerne-save-1':'{"coins":827}','vindfarerne-save-1:account':'{"food":252}','tidehaven-sky':'Rain'}

async function host(){
  let online=true
  const server=http.createServer(async(req,res)=>{
    if(!online)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(!url.startsWith(scope)||req.method!=='GET')throw Error()
      const file=url.slice(scope.length)+(url.endsWith('/')?'index.html':'')
      if(file==='seed')return res.writeHead(200,{'Content-Type':mime.html}).end('<!doctype html>')
      const ext=file.split('.').pop()
      if(!/^(?:lab\/(?:cove\/|combat\/|formation\/)?)?[\w.-]+$/.test(file)||!Object.hasOwn(mime,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {base:'http://127.0.0.1:'+server.address().port+scope,offline(){online=false},
    close(){server.close();server.closeAllConnections()}}
}

// Measure real touch targets and hit-test their centres, not just the visible artwork.
function layoutProblems(){
  const errors=[]
  const modal=document.querySelector('dialog[open]')
  const root=modal||document.body
  const html=document.documentElement
  if(html.scrollWidth>innerWidth+1||html.scrollHeight>innerHeight+1)errors.push('page overflow')
  if(modal){
    if(!modal.contains(document.activeElement))errors.push('lost dialog focus')
    if(modal.scrollWidth>modal.clientWidth+1)errors.push('dialog overflow')
  }else{
    for(const group of ['friend','rival','move']){
      const required=group==='move'?5:3
      const visible=[...root.querySelectorAll('button[data-'+group+']')].filter(el=>el.offsetWidth&&getComputedStyle(el).visibility==='visible')
      if(visible.length!==required)errors.push(group+' count '+visible.length)
    }
  }
  for(const el of root.querySelectorAll('button,a[href]')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
    const label=el.getAttribute('aria-label')||el.textContent.trim()||el.getAttribute('aria-labelledby')
    const name=el.id||el.dataset.move||label||el.outerHTML.slice(0,50)
    if(!label)errors.push(name+' missing accessible name')
    if(Math.min(r.width,r.height)<43.9)errors.push(name+' smaller than 44 CSS px')
    if(r.left< -1||r.right>innerWidth+1)errors.push(name+' clipped horizontally')
    if(modal&&(r.top<modal.getBoundingClientRect().top||r.bottom>modal.getBoundingClientRect().bottom))continue
    if(r.top< -1||r.bottom>innerHeight+1)errors.push(name+' clipped vertically')
    const top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
    if(!el.disabled&&!el.contains(top))errors.push(name+' hidden behind '+(top?.id||top?.tagName))
  }
  return errors
}

async function exercise(browser,fallback){
  const engine=browser.browserType().name()
  const safari=engine==='webkit'
  const label='formation-'+engine+'-'+(fallback?'fallback':'normal')+'-'
  const server=await host()
  const context=await browser.newContext({...(safari?devices['iPhone 13']:{}),hasTouch:true,isMobile:true,
    viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:fallback?'reduce':'no-preference'})
  const page=await context.newPage()
  const errors=[]
  const tap=selector=>page.locator(selector).tap()
  const shot=name=>page.screenshot({path:path.join(output,label+name+'.png'),scale:'css'})
  const data=()=>page.evaluate(()=>({...document.body.dataset}))
  const wait=(key,v)=>page.waitForFunction(([key,value])=>document.body.dataset[key]===value,[key,String(v)])
  const move=name=>'button[data-move="'+name+'"]'
  const foe=i=>'button[data-rival="'+i+'"]'
  const ally=i=>'button[data-friend="'+i+'"]'
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
  async function check(name){
    await settle()
    const problems=await page.evaluate(layoutProblems)
    errors.push(...problems.map(e=>name+' '+e))
    await shot(name)
  }
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    if(safari)await page.waitForTimeout(350)
    await settle()
  }
  async function complete(turn,enemy,phase='ready'){
    await wait('turn',turn)
    await wait('phase',phase)
    const state=await data()
    assert.equal(state.turn,String(turn),'wrong number of turns')
    if(enemy!==null)assert.equal(state.enemy,String(enemy),'wrong target')
  }
  async function centre(selector){
    const r=await page.locator(selector).boundingBox()
    assert.ok(r?.width&&r?.height,'missing target '+selector)
    return {x:r.x+r.width/2,y:r.y+r.height/2}
  }
  // Chromium supports native touch drag/cancel via CDP. WebKit exercises
  // pointer capture with the mouse and the tap-only path with touch input.
  const cdp=safari?null:await context.newCDPSession(page)
  const touch=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]})
  async function drag(type,target,cancel=false){
    const a=await centre(move(type))
    const b=typeof target==='string'?await centre(target):target
    if(cdp){
      await touch('touchStart',a)
      for(let i=1;i<=5;i++)await touch('touchMove',{x:a.x+(b.x-a.x)*i/5,y:a.y+(b.y-a.y)*i/5})
      // Aim briefly before lifting. Releasing while still moving at synthetic
      // swipe speed can trigger Chromium's native fling and suppress the next tap.
      await page.waitForTimeout(120)
      await touch(cancel?'touchCancel':'touchEnd')
    }else{
      await page.mouse.move(a.x,a.y)
      await page.mouse.down()
      await page.mouse.move(b.x,b.y,{steps:5})
      await page.mouse.up()
    }
  }
  async function practice(){
    const start=await data()
    if(cdp)await drag('attack',foe(1),true)
    await drag('attack',{x:2,y:2})
    await drag('guard',foe(2))
    await drag('attack',ally(1))
    await drag('ultimate',foe(0))
    await settle()
    assert.deepEqual(await data(),start,'cancelled drag changed the battle')
    await tap(move('ultimate'))
    assert.ok(await page.locator('#commit').isDisabled(),'insufficient focus should lock the cast')
    await drag('attack',foe(1))
    await complete(1,1)
    assert.match(await page.locator(foe(1)).getAttribute('aria-label'),/55 \/ 90 HP/)
    await tap(foe(2))
    await tap(move('technique'))
    await wait('choice','technique')
    await complete(1,2)
    await tap('#commit')
    await complete(2,2)
    assert.match(await page.locator(foe(2)).getAttribute('aria-label'),/82 \/ 112 HP/)
    await check('power-turn')
    await drag('guard',ally(0))
    await complete(3,2)
    await drag('skill',foe(0))
    await wait('phase','timing')
    await complete(4,0) // The timing meter also supports an automatic cast.
    await tap('#pause')
    await tap('#restart')
    await complete(0,0)
  }
  async function win(){
    await tap(move('attack'))
    await tap('#commit')
    await complete(1,0)
    await drag('attack',foe(0))
    await complete(2,0)
    await drag('ultimate',foe(0))
    await wait('phase','timing')
    // Tap before locator stability checks can exhaust a short timing window.
    const p=await centre('#strikeNow')
    await page.touchscreen.tap(p.x,p.y)
    await complete(3,1)
    assert.equal(await page.locator(foe(0)+':visible:enabled').count(),0,'KO rival still targetable')
    await shot('ko')
    await drag('attack',foe(1))
    await complete(4,1)
    await tap('#team')
    await tap('button[data-ally="2"]')
    await tap('#tag')
    await tap('#commit')
    await complete(5,2)
    assert.equal((await data()).player,'2','tag did not change the active dragon')
    await drag('attack',foe(2))
    await complete(6,2)
    await drag('attack',foe(2))
    await complete(7,null,'result')
    assert.equal((await data()).status,'won')
    await check('win')
    await tap('#again')
    await complete(0,0)
    await check('replay')
  }
  try{
    page.setDefaultTimeout(20000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
    await context.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(server.base))return route.continue()
      errors.push('external request '+url)
      return route.abort()
    })
    await page.goto(server.base+'seed')
    await page.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},saves)
    if(fallback)await page.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return /webgl/i.test(type)?null:get.call(this,type,...args)
      }
    })
    await page.goto(server.base+'lab/formation/')
    await wait('ready',true)
    const mode=(await data()).mode
    if(!safari||fallback)assert.equal(mode,fallback?'sprites':'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/formation/sw.js'))
    server.offline()
    if(!safari)await context.setOffline(true)
    await page.reload()
    await wait('ready',true)
    await tap('#pause')
    if((await data()).mode!==mode){
      await tap('#renderer')
      await wait('mode',mode)
    }
    await tap('#speed')
    await tap('#resume')
    await complete(0,0)
    for(const [w,h] of sizes){
      await resize(w,h)
      await check(w+'x'+h)
    }
    await practice()
    await resize(844,390)
    await win()
    await resize(320,568)
    await tap('#pause')
    await tap('#guide')
    assert.equal(await page.locator('.roster .sample').count(),4)
    await tap('#outline')
    await check('silhouettes')
    await tap('#previous')
    await check('original-silhouettes')
    await tap('#backMenu')
    await tap('#setup')
    await check('setup')
    await tap('button[data-stage="2"]')
    await tap('#start')
    await complete(0,0)
    assert.equal((await data()).arena,'2')
    await check('expert')
    assert.deepEqual(await page.evaluate(()=>({...localStorage})),saves)
    assert.deepEqual(errors,[])
    console.log('PASS',label,mode,sizes.length,'sizes, offline, cancel, drag, tap, guard, mark, cast, KO, tag, victory, replay, expert, saves')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error(label,errors,await data().catch(()=>null))
    throw error
  }finally{
    await context.close()
    server.close()
  }
}

async function runFormation(browser){
  await fs.mkdir(output,{recursive:true})
  await exercise(browser,true)
  await exercise(browser,false)
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||webkit.executablePath()}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runFormation(browser)}finally{await browser.close()}
}
module.exports={runFormation}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
