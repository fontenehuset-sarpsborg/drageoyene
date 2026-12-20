// Run with node qa/world-collection-mobile.cjs or QA_BROWSER=webkit.
// QA_FULL_COLLECTION=1 runs a separate offline journey through all 50 pages.
// Only test saves and the browser's two local offline caches are used.
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs/promises')
const path=require('node:path')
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

async function runCollection(browser){
  const {newSave}=await import('../docs/game.mjs')
  const {ids,book}=await import('../docs/lab/bloodline/book.mjs')
  const {trails}=await import('../docs/trails.mjs')
  assert.equal(ids.length,50)
  assert.ok(trails.sunburst.length>0)
  const engine=browser.browserType().name()
  const other={[key+':other']:JSON.stringify({...newSave(),coins:711}),
    'windfarers-arena-v1':'{"speed":2,"low":true}','windfarers-bloodline-v2':'{"seen":["ember"]}'}
  const seed={...other,[key]:JSON.stringify({...newSave(),name:'Keeper',coins:431,muted:true,
    skyLeague:{records:{c1m1:{bits:7,best:12,actors:11}}}})}
  const campaign=({starfall,...rest})=>rest
  await fs.mkdir(folder,{recursive:true})
  const server=await host()
  const context=await browser.newContext({isMobile:true,hasTouch:true,deviceScaleFactor:1,
    viewport:{width:390,height:844},reducedMotion:'reduce'})
  await context.route(/^https?:/,route=>route.request().url().startsWith(server.url)?route.continue():route.abort())
  await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return /webgl/i.test(type)?null:get.call(this,type,...args)
    }
  })
  const page=await context.newPage()
  page.setDefaultTimeout(18000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const shot=name=>page.screenshot({path:path.join(folder,'collection-'+engine+'-'+name+'.png'),scale:'css'})
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const saved=(area,id,value)=>page.waitForFunction(([k,a,d,n])=>
    JSON.parse(localStorage.getItem(k))?.starfall?.[a]?.[d]===n,[key,area,id,value])
  let frame
  const tap=selector=>frame.locator(selector).tap()
  const card=id=>frame.locator('#panel [data-page="'+id+'"]')
  async function ready(){
    frame=await (await page.waitForSelector('iframe#worldFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true][data-mode=sprites]')
  }
  async function grid(){
    await card('sunburst').waitFor()
    const pages=await frame.locator('#panel [data-page]').evaluateAll(items=>items.map(el=>el.dataset.page))
    assert.deepEqual(pages.sort(),[...ids].sort(),'one card for every named page')
    const art=await frame.locator('[data-page] img.specimen').evaluateAll(images=>Promise.all(images.map(async img=>{
      await img.decode()
      return img.naturalWidth>0&&img.src.endsWith('/'+img.closest('[data-page]').dataset.page+'.webp')
    })))
    assert.equal(art.filter(Boolean).length,ids.length,'each page loads its own illustration')
  }
  async function inspect(name,width,height){
    if(width){
      await page.setViewportSize({width,height})
      await frame.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    }
    const issues=await frame.evaluate(async()=>{
      await document.fonts.ready
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
      const list=[],box=document.querySelector('#panel[open]')||document.body
      const doc=document.documentElement
      if(doc.scrollWidth>innerWidth+1||doc.scrollHeight>innerHeight+1)list.push('viewport overflow')
      if(box.scrollWidth>box.clientWidth+1)list.push('horizontal panel overflow')
      const bounds=box.getBoundingClientRect()
      if(bounds.left< -1||bounds.top< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)list.push('panel outside viewport')
      for(const el of box.querySelectorAll('button,a[href],input,select')){
        const r=el.getBoundingClientRect()
        if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
        const label=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
        if(!label)list.push('unnamed '+el.id)
        if(Math.min(r.width,r.height)<43.9)list.push((el.id||label)+' under 44px')
        if(el.closest('#scene'))continue
        if(box===document.body||el.id==='close'){
          if(r.left< -1||r.top< -1||r.right>innerWidth+1||r.bottom>innerHeight+1)list.push(label+' off screen')
          if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))list.push(label+' covered')
        }
      }
      return list
    })
    await shot(name)
    assert.deepEqual(issues,[],name+' layout')
  }
  async function follow(id){
    assert.ok((await frame.locator('#follow').textContent()).includes(book[id].name),'guide leads to '+id)
    await tap('#follow')
    await frame.waitForSelector('body[data-focus="'+id+'"] #feed')
    await frame.waitForSelector('#panel',{state:'hidden'})
  }
  async function perform(action,sky){
    await tap('#weather')
    await tap('[data-weather="'+sky+'"]')
    await tap('#'+action)
  }
  async function reveal(id){
    await frame.waitForSelector('#panel[open] [data-revealed="'+id+'"]')
    assert.ok((await frame.locator('#panel').textContent()).includes(book[id].name),'reveal '+id)
    await inspect('reveal-'+id)
  }
  async function resident(id,food,action,sky){
    await follow(id)
    await inspect('care-'+id)
    await tap('#feed')
    await tap('[data-snack="'+food+'"]')
    await saved('book',id,1)
    await perform(action,sky)
    await saved('book',id,2)
    await reveal(id)
  }
  async function disconnect(){
    // WebKit blocks worker navigations with protocol-level offline mode.
    // Both engines now have an unavailable origin, including all images.
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
  }
  async function verifySaves(initial){
    assert.deepEqual(campaign(await save()),initial)
    for(const [k,v] of Object.entries(other))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    assert.deepEqual(errors,[])
  }
  async function fullJourney(){
    const {residents,notes,readStarfall}=await import('../docs/starfall.mjs')
    const {route}=await import('../docs/field-guide.mjs')
    const log=async()=>readStarfall((await save()).starfall)
    const seen=new Set()
    await disconnect()
    // Choose distant goals first so the guide must hand off between
    // different residents and visitors while retaining the same target.
    for(const goal of ['solstice','comet','eclipse',...ids]){
      if(seen.has(goal))continue
      const path=route(await log(),goal)
      assert.equal(path.at(-1),goal)
      await card(goal).evaluate(el=>el.scrollIntoView({block:'center'}))
      await card(goal).tap()
      for(const target of path){
        assert.ok(!seen.has(target),'repeated page '+target)
        if(residents.includes(target)){
          const [food,action,sky]=notes[target]
          await resident(target,food,action,sky)
        }else{
          for(const [i,[id,action,sky]] of trails[target].entries()){
            await follow(id)
            await perform(action,sky)
            await saved('traces',target,i+1)
          }
          await reveal(target)
        }
        seen.add(target)
        assert.equal((await log()).seek,target===goal?null:goal)
      }
      await tap('#allPages')
      await grid()
    }
    assert.equal(seen.size,ids.length)
    await shot('all-50')
    await page.reload()
    await ready()
    await grid()
    const final=await log()
    for(const id of ids){
      if(residents.includes(id))assert.equal(final.book[id],2,id)
      else assert.equal(final.traces[id],trails[id].length,id)
      assert.ok((await card(id).textContent()).includes(book[id].name),'offline grid '+id)
    }
  }
  try{
    await page.goto(server.url+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},seed)
    await page.goto(server.url+'#collection')
    await ready()
    await grid()
    const initial=campaign(await save())
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/world/sw.js'))
    if(process.env.QA_FULL_COLLECTION==='1'){
      await fullJourney()
      await verifySaves(initial)
      console.log('PASS Collection '+engine+', all 50 dragons discovered offline via taps, saved and reloaded')
      return
    }
    const hidden=await card('sunburst').evaluate(el=>[el.textContent,el.title,el.getAttribute('aria-label'),
      ...Array.from(el.querySelectorAll('[alt],[aria-label]'),a=>a.alt||a.getAttribute('aria-label'))].join(' '))
    assert.doesNotMatch(hidden,/sunburst/i,'The unknown page disclosed its name')
    const silhouette=frame.locator('[data-page=sunburst].unknown img.specimen')
    assert.match(await silhouette.evaluate(el=>getComputedStyle(el).filter),/brightness\(0%?\)/)
    for(const [w,h] of devices)await inspect('grid-'+w,w,h)
    await frame.locator('#lookUp').fill('Sunburst')
    assert.equal(await frame.locator('[data-page]').count(),0,'search must not reveal an unknown dragon')
    await tap('#clearFilter')
    await frame.locator('#grades').selectOption(String(book.sunburst.tier))
    assert.equal(await frame.locator('[data-page]').count(),ids.filter(id=>book[id].tier===book.sunburst.tier).length)
    await frame.locator('#grades').selectOption('')
    await card('sunburst').tap()
    await inspect('trail',320,568)
    await tap('#tip')
    assert.match(await frame.locator('#tip').textContent(),/Embertail.*Berries.*Day.*Play/)
    await resident('ember','berry','play','day')
    await inspect('turn',568,320)
    await resident('voltclaw','sun','fly','dusk')

    // Follow only real controls. Never set a collection field directly.
    assert.equal((await save()).starfall.traces?.sunburst||0,0,'parents should not finish a trail')
    for(const [i,[id,action,sky]] of trails.sunburst.entries()){
      await follow(id)
      if(!i){
        await perform(action==='play'?'fly':'play',sky)
        assert.equal((await save()).starfall.traces.sunburst||0,0,'wrong action advanced the trail')
        assert.ok(!await frame.locator('#panel').isVisible())
      }
      await perform(action,sky)
      await saved('traces','sunburst',i+1)
      if(i===0&&trails.sunburst.length>1){
        await frame.waitForSelector('#panel[open] #follow')
        await page.reload()
        await ready()
        await grid()
        assert.equal((await save()).starfall.seek,'sunburst')
        assert.equal(await frame.locator('#suggestion').getAttribute('data-open'),'sunburst')
        await tap('#suggestion')
        await inspect('resume')
      }
    }
    await reveal('sunburst')
    await tap('#useCover')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.cover==='sunburst',key)
    await tap('#allPages')
    await grid()
    assert.match(await card('sunburst').textContent(),/sunburst/i)
    assert.doesNotMatch(await card('sunburst').locator('img').evaluate(el=>getComputedStyle(el).filter),/brightness\(0%?\)/)
    const progress=(await save()).starfall
    assert.equal(progress.traces.sunburst,trails.sunburst.length)
    assert.equal(progress.seek,null)
    assert.deepEqual(campaign(await save()),initial)

    await disconnect()
    await page.goto(server.url+'#world')
    await page.reload()
    await ready()
    await tap('#dragons')
    await tap('#collection')
    await grid()
    assert.ok((await frame.locator('#suggestion img').getAttribute('src')).endsWith('/sunburst.webp'))
    await inspect('offline',390,844)
    await frame.locator('#shelf').selectOption('found')
    assert.deepEqual(await frame.locator('[data-page]').evaluateAll(cards=>cards.map(c=>c.dataset.page).sort()),['ember','sunburst','voltclaw'])
    await frame.locator('#lookUp').fill('SUNBURST')
    assert.equal(await frame.locator('[data-page]').count(),1)
    assert.match(await card('sunburst').textContent(),/sunburst/i)
    await card('sunburst').tap()
    await inspect('offline-entry')
    assert.ok((await frame.locator('#panel').textContent()).includes(book.sunburst.name))
    assert.deepEqual((await save()).starfall,progress)
    await verifySaves(initial)
    console.log('PASS Collection '+engine+', 50 pages, six layouts, two residents, Sunburst trail and offline re-entry')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error(engine,errors,page.frames().map(f=>f.url()))
    throw error
  }finally{
    await context.close()
    server.close()
  }
}

module.exports={runCollection,host}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runCollection(browser)}finally{await browser.close()}
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
