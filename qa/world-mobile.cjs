// Run with node qa/world-mobile.cjs or QA_BROWSER=webkit node qa/world-mobile.cjs.
// A private origin keeps the island, the scoped world worker and all test saves local.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium,webkit}=require('playwright')
const docs=path.resolve(__dirname,'../docs')
const folder=process.env.QA_DIR||'qa-results'
const key='vindfarerne-save-1'
const base='/drageoyene/docs/'
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',
  webmanifest:'application/manifest+json',webp:'image/webp',png:'image/png',svg:'image/svg+xml'}
const devices=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]

async function host(){
  let offline=false
  const server=http.createServer(async(req,res)=>{
    if(offline)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(req.method!=='GET'||!url.startsWith(base))throw Error()
      const rel=url.slice(base.length)+(url.endsWith('/')?'index.html':'')
      if(rel==='seed')return res.writeHead(200,{'Content-Type':types.html}).end('<!doctype html>')
      const ext=rel.split('.').pop()
      if(!/^[\w./-]+$/.test(rel)||rel.includes('..')||!Object.hasOwn(types,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,rel))
      res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  return {url:'http://127.0.0.1:'+server.address().port+base,
    disconnect(){offline=true},close(){server.close();server.closeAllConnections()}}
}

// Playwright exposes one-finger taps in both engines. Use Chromium's real
// touch events for simultaneous contacts and the browser's pointer capture.
async function gestures(page,frame){
  const cdp=await page.context().newCDPSession(page)
  const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
  const scene=frame.locator('#scene')
  const zoom=async()=>Number(await scene.getAttribute('data-zoom'))
  const {x,y,width,height}=await scene.boundingBox()
  const cx=x+width/2,cy=y+height*.46
  try{
    const before=await zoom()
    for(let i=0;i<=6;i++){
      const d=29+i*6
      await send(i?'touchMove':'touchStart',[{x:cx-d,y:cy,id:1},{x:cx+d,y:cy,id:2}])
    }
    await send('touchEnd',[])
    await frame.waitForFunction(z=>+document.querySelector('#scene').dataset.zoom>z*1.08,before)
    assert.equal(await page.evaluate(()=>visualViewport.scale),1,'The browser zoomed instead of the island')
    const ember=frame.locator('#scene button[data-id=ember]')
    const start=await ember.boundingBox()
    for(let i=0;i<=5;i++)await send(i?'touchMove':'touchStart',[{x:cx+24-i*11,y:cy,id:3}])
    await send('touchEnd',[])
    await frame.waitForFunction(x=>Math.abs(document.querySelector('#scene button[data-id=ember]').getBoundingClientRect().left-x)>12,start.x)
    assert.ok(await frame.locator('#leave').isVisible(),'A drag selected a dragon')
  }finally{await cdp.detach()}
}

async function runWorld(browser){
  const {newSave}=await import('../docs/game.mjs')
  const {ids}=await import('../docs/lab/arena/rules.mjs')
  const engine=browser.browserType().name()
  const other={[key+':other']:JSON.stringify({...newSave(),coins:711}),'windfarers-arena-v1':'{"speed":2,"low":true}'}
  const seed={...other,[key]:JSON.stringify({...newSave(),name:'Keeper',coins:431,muted:true})}
  const unchanged=({starfall,...rest})=>rest
  await fs.mkdir(folder,{recursive:true})
  const server=await host()
  const context=await browser.newContext({hasTouch:true,isMobile:true,deviceScaleFactor:1,
    viewport:{width:390,height:844},reducedMotion:'reduce'})
  await context.route(/^https?:/,route=>route.request().url().startsWith(server.url)?route.continue():route.abort())
  // Use the no-WebGL branch in CI so this still runs on a software GPU.
  // WORLD_LIVE=1 also checks the live renderer before disconnecting.
  const disableWebGL=()=>context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return /webgl/i.test(type)?null:get.call(this,type,...args)
    }
  })
  if(!process.env.WORLD_LIVE)await disableWebGL()
  const page=await context.newPage()
  const errors=[]
  page.setDefaultTimeout(18000)
  page.on('pageerror',e=>errors.push(e.message))
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const shot=name=>page.screenshot({path:path.join(folder,'world-'+engine+'-'+name+'.png'),scale:'css'})
  let frame
  const tap=selector=>frame.locator(selector).tap()
  const settled=()=>frame.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
  async function ready(){
    frame=await (await page.waitForSelector('iframe#worldFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true]')
    await frame.waitForSelector('#scene button[data-id=ember]')
    await settled()
    const mode=await frame.locator('body').getAttribute('data-mode')
    assert.ok(['live','sprites'].includes(mode),mode+' renderer')
    return mode
  }
  async function inspect(name,width,height){
    if(width){
      await page.setViewportSize({width,height})
      await frame.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    }
    await settled()
    const issues=await frame.evaluate(()=>{
      const list=[]
      const doc=document.documentElement
      if(doc.scrollWidth>innerWidth+1||doc.scrollHeight>innerHeight+1)list.push('viewport scroll')
      const canvas=document.getElementById('flock')
      if(!(canvas?.width&&canvas.height&&canvas.clientWidth&&canvas.clientHeight))list.push('empty canvas')
      const box=document.querySelector('dialog[open]')||document.body
      for(const el of box.querySelectorAll('button,a[href]')){
        const r=el.getBoundingClientRect()
        if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
        const label=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
        if(!label)list.push('unnamed '+el.id)
        if(Math.min(r.width,r.height)<43.9)list.push((el.id||label)+' under 44px')
        if(el.closest('#scene')||box!==document.body)continue
        if(r.left< -1||r.top< -1||r.right>innerWidth+1||r.bottom>innerHeight+1)list.push(label+' off screen')
        if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))list.push(label+' covered')
      }
      return list
    })
    await shot(name)
    assert.deepEqual(issues,[],name)
  }
  try{
    await page.goto(server.url+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},seed)
    await page.goto(server.url)
    await page.waitForSelector('#havly')
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
    const initial=unchanged(await save())
    // The Tidehaven launcher and Journey used to share a tap target in landscape.
    for(const [width,height] of [[740,360],[812,375],...devices]){
      await page.setViewportSize({width,height})
      // The visual viewport and the media queries can update in different frames.
      // Check the entire row on successive paints, including both dock edges.
      await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h&&
        Math.abs(visualViewport.height-h)<1&&Math.abs(visualViewport.width-w)<1,[width,height])
      const issues=await page.evaluate(async()=>{
        await document.fonts.ready
        const paint=()=>new Promise(done=>requestAnimationFrame(()=>done()))
        const targets='.keeperKey,.weather,.nav button,.lens button,.islandActions button,.skyBar button'
        // Composited frames may still show the previous viewport's media rules.
        // Require stable geometry, without using success of the overlap check to settle.
        let previous='',since=performance.now()
        const deadline=since+3000
        while(performance.now()-since<250){
          if(performance.now()>deadline)throw Error('Tidehaven HUD did not settle')
          await paint()
          const boxes=Array.from(document.querySelectorAll(targets+',.cayVisit'),el=>{
            const {x,y,width,height}=el.getBoundingClientRect()
            return [x,y,width,height]
          })
          const sample=JSON.stringify(boxes)
          if(sample!==previous){previous=sample;since=performance.now()}
        }
        function overlaps(){
          const el=document.querySelector('[data-action=world]'),r=el.getBoundingClientRect()
          const list=[]
          if(Math.min(r.width,r.height)<44)list.push('under 44px')
          if(!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))list.push('covered')
          for(const b of document.querySelectorAll(targets)){
            const u=b.getBoundingClientRect()
            if(Math.min(r.right,u.right)>Math.max(r.left,u.left)&&Math.min(r.bottom,u.bottom)>Math.max(r.top,u.top))list.push([b.className||b.textContent,r.toJSON(),u.toJSON()])
          }
          return list
        }
        const result=overlaps()
        await paint()
        return [...new Set([...result,...overlaps()])]
      })
      assert.deepEqual(issues,[],'Tidehaven launcher '+width+'×'+height)
    }
    await page.locator('[data-action=world]').tap()
    const mode=await ready()
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/world/sw.js'))
    await shot(mode)
    await tap('#leave')
    await page.waitForSelector('#havly')
    assert.deepEqual(unchanged(await save()),initial)

    // Reload from an unavailable origin and disable WebGL before any frame boots.
    // WebKit's protocol-level offline switch also blocks service worker navigation.
    if(process.env.WORLD_LIVE)await disableWebGL()
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
    await page.reload()
    await page.waitForSelector('#havly')
    await page.locator('[data-action=world]').tap()
    assert.equal(await ready(),'sprites')
    const buttons=frame.locator('#scene button[data-id]')
    assert.deepEqual(await buttons.evaluateAll(nodes=>nodes.map(b=>b.dataset.id).sort()),[...ids].sort())
    for(const [w,h] of devices)await inspect('overview-'+w,w,h)
    if(engine==='chromium')await gestures(page,frame)
    await tap('#scene button[data-id=ember]')
    await frame.waitForSelector('#feed')
    await inspect('focus')
    await tap('#feed')
    await tap('[data-snack=berry]')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.starfall?.book?.ember===1,key)
    await tap('#weather')
    await tap('[data-weather=day]')
    await tap('#play')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.book.ember===2,key)
    await tap('#favorite')
    await tap('#fly')
    await tap('#back')
    await frame.waitForSelector('#leave')
    const progress=(await save()).starfall.book
    await page.reload()
    assert.equal(await ready(),'sprites')
    assert.deepEqual((await save()).starfall.book,progress)
    assert.equal((await save()).starfall.fave,'ember')
    assert.equal((await save()).starfall.sky,'day')
    await tap('#journal')
    await inspect('journal')
    await tap('#chooseLodge')
    await tap('#eastward')
    await inspect('lodge')
    await tap('#place')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.starfall?.lodge==='west',key)
    await page.reload()
    assert.equal(await ready(),'sprites')
    assert.equal((await save()).starfall.lodge,'west')
    await tap('#journal')
    assert.match(await frame.locator('#chooseLodge').textContent(),/Move your lodge/)
    await tap('#panel [data-home=fire]')
    await tap('[data-visit=ember]')
    assert.equal(await frame.locator('#favorite').getAttribute('aria-pressed'),'true')
    await tap('#back')
    await tap('#leave')
    await page.waitForSelector('#havly')
    assert.deepEqual(unchanged(await save()),initial)
    for(const [k,v] of Object.entries(other))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    assert.deepEqual(errors,[])
    console.log('PASS Starfall '+engine+', '+mode+', offline fallback, six layouts, care, saved lodge and journal')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error(engine,errors,page.frames().map(f=>f.url()))
    throw error
  }finally{
    await context.close()
    server.close()
  }
}

module.exports={runWorld}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runWorld(browser)}finally{await browser.close()}
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1})
