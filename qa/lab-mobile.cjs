// Graphics Lab and Formation Lab share the Studio QA browser.
// Each exercise uses an isolated Pages-like origin. Run with
// node qa/lab-mobile.cjs or QA_BROWSER=webkit node qa/lab-mobile.cjs.
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const http = require('node:http')
const path = require('node:path')
const {chromium,webkit,devices} = require('playwright')
const onWebKit = process.env.QA_BROWSER === 'webkit'
const docs = path.resolve(__dirname,'../docs')
const directory = process.env.QA_DIR || 'qa-results'
const prefix = '/drageoyene/docs/'
const layouts = [[844,390],[390,844],[320,568],[568,320],[667,375]]
const mime = {html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',
  webmanifest:'application/manifest+json',webp:'image/webp',png:'image/png',svg:'image/svg+xml',
  json:'application/json',glb:'model/gltf-binary',woff2:'font/woff2'}

async function exercise(browser,forceFallback){
  // A separate origin and fresh caches per pass. After launch the server
  // refuses every asset, including those first displayed inside a dialog.
  let offline=false
  const server=http.createServer(async(req,res)=>{
    if(offline)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(!url.startsWith(prefix))throw Error()
      let file=url.slice(prefix.length)
      if(file==='seed')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html>')
      if(!file||file.endsWith('/'))file+='index.html'
      const ext=file.split('.').pop()
      if(!/^(?:lab\/)?[\w.-]+$/.test(file)||!Object.hasOwn(mime,ext))throw Error()
      const data=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(data)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const origin='http://127.0.0.1:'+server.address().port
  const base=origin+prefix
  const page=await browser.newPage({...(onWebKit?devices['iPhone 13']:{}),
    isMobile:true,hasTouch:true,deviceScaleFactor:1,viewport:{width:844,height:390},
    reducedMotion:forceFallback?'reduce':'no-preference'})
  const tag=forceFallback?'fallback':'normal'
  const errors=[]
  const shot=label=>page.screenshot({path:path.join(directory,'lab-'+tag+'-'+label+'.png'),scale:'css'})
  const tap=selector=>page.locator(selector).tap()
  const waitFor=(key,value)=>page.waitForFunction(([k,v])=>document.body.dataset[k]===v,[key,String(value)])
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  const dialog=page.locator('dialog[open]')
  const close=async()=>{await tap('dialog[open] [data-close]');await dialog.waitFor({state:'hidden'})}
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    if(onWebKit)await page.waitForTimeout(450)
    await settle()
  }
  async function layout(label){
    const failures=await page.evaluate(()=>{
      const issues=[]
      const modal=document.querySelector('dialog[open]')
      const root=modal||document.body
      if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)
        issues.push('page overflow')
      if(modal){
        const {left,top,right,bottom}=modal.getBoundingClientRect()
        if(left< -1||top< -1||right>innerWidth+1||bottom>innerHeight+1||modal.scrollWidth>modal.clientWidth+1)
          issues.push('dialog overflow')
        if(!modal.contains(document.activeElement))issues.push('focus outside dialog')
      }
      for(const button of root.querySelectorAll('button,a[href]')){
        const r=button.getBoundingClientRect()
        if(!r.width||!r.height||getComputedStyle(button).visibility==='hidden')continue
        const id=button.id||button.dataset.move||button.textContent.trim()||button.getAttribute('aria-label')
        if(Math.min(r.width,r.height)<32)issues.push(id+' too small')
        if(r.x< -1||r.right>innerWidth+1)issues.push(id+' clipped horizontally')
        if(modal&&!button.hasAttribute('data-close'))continue // Dialog content may scroll.
        if(r.y< -1||r.bottom>innerHeight+1)issues.push(id+' clipped vertically')
        const center=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
        if(!button.disabled&&!button.contains(center))issues.push(id+' covered by '+center?.tagName)
      }
      if(!modal){
        const stage=document.querySelector('#stage')
        if(!stage?.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)))issues.push('stage covered')
      }
      return issues
    })
    for(const issue of failures)errors.push(label+' '+issue)
    await shot(label)
  }
  async function orbit(){
    const {width,height}=page.viewportSize()
    await page.mouse.move(width*.5,height*.5)
    await page.mouse.down()
    await page.mouse.move(width*.68,height*.51,{steps:6})
    await page.mouse.up()
    await page.waitForFunction(()=>Math.abs(+document.body.dataset.yaw)>5)
    await shot('orbit')
    await tap('#reset')
    await page.waitForFunction(()=>Math.abs(+document.body.dataset.yaw)<1)
  }
  async function actions(){
    for(const move of ['walk','flight','idle','strike']){
      await tap('[data-move="'+move+'"]')
      await waitFor('motion',move)
      if(move==='flight'||move==='strike'&&forceFallback){
        await settle()
        await shot(await page.locator('body').getAttribute('data-mode')+'-'+move)
      }
      if(move==='strike')await waitFor('motion','idle')
    }
  }
  async function cameras(){
    for(const [button,focus] of [['#focusDragon','dragon'],['#focusDen','den']]){
      await tap(button)
      await waitFor('focus',focus)
      await settle()
      assert.equal(await page.locator(button).getAttribute('aria-pressed'),'true')
      await shot(focus)
      await tap('#reset')
      await waitFor('focus','isle')
    }
    await page.locator('#stage').press('+')
    await page.locator('#reset').waitFor()
    await page.locator('#stage').press('Home')
    await page.locator('#reset').waitFor({state:'hidden'})
  }
  async function options(){
    await tap('#settings')
    assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),String(forceFallback))
    await tap('#stats')
    await page.locator('#counter').waitFor()
    await page.waitForFunction(()=>/FPS|Still/.test(document.getElementById('counter').textContent))
    await tap('#settings')
    await tap('#stats')
    await page.locator('#counter').waitFor({state:'hidden'})
    if(!forceFallback){
      // Pause the automatic motion for stable layout screenshots.
      await tap('#settings')
      await tap('#motion')
      assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'true')
    }
  }
  async function comparisonArt(){
    // In both columns require an actual dragon and habitat, excluding the
    // two divider lines. A missing atlas or bad source rectangle is visible here.
    const coverage=await page.locator('#sheet').evaluate(canvas=>{
      const halfW=canvas.width/2,halfH=canvas.height/2
      const ctx=canvas.getContext('2d')
      return [0,1,2,3].map(n=>{
        const data=ctx.getImageData(n%2*halfW+5,Math.floor(n/2)*halfH+5,halfW-10,halfH-10).data
        let covered=0
        for(let i=3;i<data.length;i+=4)if(data[i]>120)covered++
        return covered/(data.length/4)
      })
    })
    assert.ok(coverage.every(x=>x>.05&&x<.9),'Expected four illustrations, got '+coverage)
  }
  try{
    page.setDefaultTimeout(25000)
    await page.context().route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort())
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.status()+' '+r.url())})
    if(forceFallback)await page.addInitScript(()=>{
      const original=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(kind,...rest){
        return /webgl/i.test(kind)?null:original.call(this,kind,...rest)
      }
    })
    await page.goto(base+'seed')
    const {newSave}=await import('../docs/game.mjs')
    const key='vindfarerne-save-1'
    const saved={[key]:JSON.stringify({...newSave(),coins:789,levels:{ember:17,brook:8,fern:10}}),
      [key+':account']:JSON.stringify({...newSave(),food:713}),'tidehaven-sky':'Rain'}
    await page.evaluate(data=>{for(const [k,v] of Object.entries(data))localStorage.setItem(k,v)},saved)
    if(forceFallback){
      // Launching from an installed copy starts under the game's broader
      // service worker. The lab should take control of its own subdirectory.
      await page.evaluate(()=>navigator.serviceWorker.register('./sw.js'))
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
      assert.equal(await page.evaluate(()=>navigator.serviceWorker.controller.scriptURL),base+'sw.js')
    }
    const hasGL=!forceFallback&&await page.evaluate(()=>!!document.createElement('canvas').getContext('webgl2'))
    if(!onWebKit&&!forceFallback)assert.ok(hasGL,'Chromium must exercise the WebGL renderer')
    await page.goto(base+'lab/')
    await waitFor('ready',true)
    await waitFor('mode',hasGL?'live':'baked')
    await waitFor('tier',3)
    await page.waitForFunction(()=>navigator.serviceWorker?.controller?.scriptURL.endsWith('/lab/sw.js'))
    assert.equal(await page.evaluate(()=>document.documentElement.lang),'en')
    const back=await page.locator('#back').evaluate(el=>el.href)
    assert.ok(back===base||back===base+'index.html',back)
    offline=true
    if(!onWebKit)await page.context().setOffline(true)
    await page.reload()
    await waitFor('ready',true)
    if(onWebKit){
      await waitFor('mode','baked')
      if(hasGL)await tap('#live')
    }
    await waitFor('mode',hasGL?'live':'baked')
    if(hasGL)await orbit()
    else assert.ok(await page.locator('#live').isDisabled()||!await page.locator('#live').isVisible())
    await actions()
    await options()
    await cameras()
    for(const [w,h] of layouts){
      await resize(w,h)
      const size=w+'x'+h
      await layout(size)
      await tap('#compare')
      await dialog.waitFor()
      await settle()
      await comparisonArt()
      await layout('compare-'+size)
      await close()
      if(h===320||w===320){
        await tap('#settings')
        await dialog.waitFor()
        await layout('settings-'+size)
        await close()
      }
    }
    await resize(844,390)
    for(const [button,tier] of [['#prev',2],['#prev',1],['#next',2],['#next',3]]){
      await tap(button)
      await waitFor('tier',tier)
      await settle()
      await shot('tier-'+tier)
    }
    if(!forceFallback){
      await tap('#settings')
      await tap('#motion')
      assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false')
    }
    if(hasGL){
      await tap('#baked')
      await waitFor('mode','baked')
      await settle()
      await shot('baked')
      await actions()
      await tap('#live')
      await waitFor('mode','live')
    }
    const after=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(saved))
    assert.deepEqual(after,saved,'The lab must leave game saves untouched')
    assert.deepEqual(errors,[])
    console.log('PASS',tag,hasGL?'3D orbit, actions and 2.5D switch':'2.5D without WebGL',
      'offline, three den tiers, dialogs, five layouts and isolated saves')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error({tag,errors,state:await page.evaluate(()=>({...document.body.dataset})).catch(()=>null)})
    throw error
  }finally{
    await page.close()
    server.close()
    server.closeAllConnections()
  }
}

async function main(){
  await fs.mkdir(directory,{recursive:true})
  const browser=onWebKit?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await exercise(browser,true)
    await exercise(browser,false)
    console.log('Combat Lab 4.1 · drag, tap, silhouette and offline tests')
    await require('./formation-mobile.cjs').runFormation(browser)
    await require('./ember-mobile.cjs').runEmber(browser)
    await require('./ember-battle.cjs').runEmberBattle(browser)
    await require('./bloodline-mobile.cjs').runBloodline(browser)
    await require('./spar-mobile.cjs').runSpar(browser)
    await require('./arena-mobile.cjs').runArena(browser)
    await require('./league-mobile.cjs').runLeague(browser)
    await require('./world-mobile.cjs').runWorld(browser)
    if(!onWebKit)await require('./bloodline-glb.cjs').runBloodlineGLB(browser)
  }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1})
