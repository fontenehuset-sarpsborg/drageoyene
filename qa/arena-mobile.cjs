// Standalone: node qa/arena-mobile.cjs, or QA_BROWSER=webkit node qa/arena-mobile.cjs.
// Studio QA calls runArena(browser) after the earlier labs on a new origin.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium,webkit}=require('playwright')
const docs=path.resolve(__dirname,'../docs')
const scope='/drageoyene/docs/'
const output=process.env.QA_DIR||'qa-results'
const sizes=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',
  webp:'image/webp',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2',json:'application/json'}
const home=['ember','brook','voltclaw']
const unit=(side,i)=>'button[data-'+(side?'rival':'friend')+'="'+i+'"]'
const spell=name=>'button[data-move="'+name+'"]'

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
      if(!/^[\w./-]+$/.test(file)||file.includes('..')||!Object.hasOwn(mime,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {base:'http://127.0.0.1:'+server.address().port+scope,offline(){online=false},
    close(){server.close();server.closeAllConnections()}}
}

// Check the browser's actual hit-test results, including after orientation changes.
function inspectLayout(){
  const errors=[]
  const dialog=document.querySelector('dialog[open]')
  const root=dialog||document.body
  const html=document.documentElement
  if(html.scrollWidth>innerWidth+1||html.scrollHeight>innerHeight+1)errors.push('page overflow')
  if(dialog){
    const r=dialog.getBoundingClientRect()
    if(r.top< -1||r.bottom>innerHeight+1||r.left< -1||r.right>innerWidth+1)errors.push('dialog clipped')
    if(dialog.scrollWidth>dialog.clientWidth+1)errors.push('dialog scrolls horizontally')
  }
  for(const el of root.querySelectorAll('button,a[href]')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
    const label=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
    const name=el.id||el.dataset.move||label||el.outerHTML.slice(0,60)
    if(!label)errors.push(name+' unnamed')
    if(Math.min(r.width,r.height)<43.9)errors.push(name+' below 44px')
    const x=r.left+r.width/2,y=r.top+r.height/2
    // Offscreen cards are allowed in scrollable lists. Uncovered rows must be usable.
    if(dialog){
      let outside=false
      for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){
        if(getComputedStyle(p).overflowY==='visible'&&getComputedStyle(p).overflowX==='visible')continue
        const a=p.getBoundingClientRect()
        if(x<a.left||x>a.right||y<a.top||y>a.bottom)outside=true
      }
      if(outside)continue
    }
    if(r.left< -1||r.right>innerWidth+1||r.top< -1||r.bottom>innerHeight+1)errors.push(name+' clipped')
    const hit=document.elementFromPoint(x,y)
    if(!el.disabled&&!el.contains(hit))errors.push(name+' under '+(hit?.id||hit?.tagName))
  }
  return errors
}

async function runArena(browser){
  const {start,preview,ids}=await import('../docs/lab/arena/rules.mjs')
  const {newNest,hatch}=await import('../docs/lab/bloodline/nest.mjs')
  const {book}=await import('../docs/lab/bloodline/book.mjs')
  const saves={'vindfarerne-save-1':'{"coins":7261}','vindfarerne-save-1:account':'{"food":339}',
    'tidehaven-sky':'Rain','windfarers-bloodline-v2':JSON.stringify(hatch(newNest(),1,3))}
  const engine=browser.browserType().name()
  await fs.mkdir(output,{recursive:true})
  const server=await host()
  const url=server.base+'lab/arena/'
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
    deviceScaleFactor:1,reducedMotion:'reduce'})
  const issues=[]
  async function open(){
    const p=await ctx.newPage()
    p.setDefaultTimeout(16000)
    p.on('pageerror',e=>issues.push(e.message))
    p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())})
    return p
  }
  let page=await open()
  const tap=selector=>page.locator(selector).tap()
  const state=()=>page.evaluate(()=>({...document.body.dataset}))
  const shot=name=>page.screenshot({path:path.join(output,'arena-'+engine+'-'+name+'.png'),scale:'css'})
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
  const ready=turn=>page.waitForFunction(turn=>{
    const d=document.body.dataset
    return d.ready==='true'&&d.turn===String(turn)&&d.phase==='ready'
  },turn)
  async function check(name){
    await settle()
    issues.push(...(await page.evaluate(inspectLayout)).map(e=>name+' '+e))
    await shot(name)
  }
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await settle()
  }
  async function centre(selector){
    const r=await page.locator(selector).boundingBox()
    assert.ok(r?.width&&r.height,'No hit area for '+selector)
    return {x:r.x+r.width/2,y:r.y+r.height/2}
  }
  // Chromium drives the native touch recognizer including touchcancel. WebKit
  // runs pointer capture with a real mouse and independently tests touch taps.
  let cdp=null
  async function drag(move,to,cancel=false){
    const a=await centre(spell(move)),b=typeof to==='string'?await centre(to):to
    if(cdp){
      const touch=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]})
      await touch('touchStart',a)
      for(let i=1;i<=4;i++)await touch('touchMove',{x:a.x+(b.x-a.x)*i/4,y:a.y+(b.y-a.y)*i/4})
      // Release a stationary finger, avoiding the native high-speed fling gesture.
      await page.waitForTimeout(100)
      await touch(cancel?'touchCancel':'touchEnd')
    }else{
      await page.mouse.move(a.x,a.y)
      await page.mouse.down()
      await page.mouse.move(b.x,b.y,{steps:4})
      await page.mouse.up()
    }
  }
  async function checkSaves(){
    const actual=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(saves))
    assert.deepEqual(actual,saves,'Arena modified the campaign or Dragon Book')
  }
  async function board(expected){
    const actual=await page.evaluate(()=>{
      const buttons=[]
      for(const side of ['friend','rival']){
        buttons.push([0,1,2].map(i=>{
          const el=document.querySelector('button[data-'+side+'="'+i+'"]')
          if(!el||el.disabled||!el.offsetWidth||getComputedStyle(el).visibility==='hidden')return null
          return el.getAttribute('aria-label')
        }))
      }
      return buttons
    })
    for(const side of [0,1])for(const [i,u] of expected.teams[side].entries()){
      const label=actual[side][i]
      if(!u.hp)assert.equal(label,null,'KO remains targetable')
      else{
        assert.ok(label?.includes(book[u.id].name),u.id+' not on field. Found '+label)
        assert.ok(label.includes(u.hp+' / '+u.max+' HP'),'Wrong HP for '+u.id+' on turn '+expected.turn+' · '+label)
      }
    }
  }
  // Isolate the actual composited actor layer. Accessible names and bars
  // can all be correct while a failed shader leaves an empty perch.
  async function painted(){
    const bytes=await page.screenshot({scale:'css',style:
      '#board>*:not(#scene),#scene>*:not(#actors){visibility:hidden!important}'+
      'body,#board,#scene{background:#ff00ff!important}'})
    const coverage=await page.evaluate(async data=>{
      const image=new Image()
      image.src='data:image/png;base64,'+data
      await image.decode()
      const c=document.createElement('canvas')
      c.width=c.height=48
      const g=c.getContext('2d',{willReadFrequently:true})
      return Array.from(document.querySelectorAll('button[data-friend],button[data-rival]'),button=>{
        const r=button.getBoundingClientRect()
        g.drawImage(image,r.x,r.y,r.width,r.height,0,0,48,48)
        const pixels=g.getImageData(0,0,48,48).data
        let body=0
        for(let i=0;i<pixels.length;i+=4){
          if(pixels[i]<220||pixels[i+1]>30||pixels[i+2]<220)body++
        }
        return body/(48*48)
      })
    },bytes.toString('base64'))
    assert.equal(coverage.length,6)
    assert.ok(coverage.every(v=>v>.08&&v<.95),'Missing actor or opaque canvas '+coverage)
  }
  async function take(s,actor,move,target,gesture=false){
    const forecast=preview(s,{actor,move,target})
    assert.ok(forecast,'illegal scripted move')
    if(+(await state()).actor!==actor)await tap(unit(0,actor))
    assert.equal((await state()).actor,String(actor))
    if(gesture)await drag(move,unit(1,target))
    else{
      await tap(spell(move))
      if(+(await state()).target!==target)await tap(unit(1,target))
      const selected=await state()
      assert.equal(selected.move,move)
      assert.equal(selected.target,String(target))
      assert.equal(await page.locator(spell(move)).getAttribute('aria-pressed'),'true')
      assert.equal(await page.locator(unit(1,target)).getAttribute('aria-pressed'),'true')
      await tap('#commit')
    }
    const next=forecast.after
    if(next.winner===null){
      await ready(next.turn)
      await board(next)
      const d=await state()
      assert.equal(d.move,'attack')
      assert.ok(next.teams[0][+d.actor]?.hp,'Next actor already knocked out')
      assert.ok(next.teams[1][+d.target]?.hp,'Next target already knocked out')
    }else{
      await page.waitForSelector('#result[open]')
      assert.equal((await state()).phase,'ended')
      assert.equal(await page.locator('#ending').textContent(),['Victory!','Defeat','Draw'][next.winner])
    }
    return next
  }
  async function win(s){
    // A reproducible starter strategy. The first knockout must release the
    // old target, and a defeated ally must be replaced without a dead turn.
    let knockout=false
    while(s.winner===null&&s.turn<30){
      const actor=s.teams[0][2].hp?2:s.teams[0].findIndex(d=>d.hp)
      const target=s.teams[1].findIndex(d=>d.hp)
      const f=s.teams[0][actor].focus
      s=await take(s,actor,f===3?'ultimate':f===0?'attack':'mark',target)
      if(!knockout&&s.teams[1].some(d=>!d.hp)){
        knockout=true
        await check('knockout')
      }
    }
    assert.ok(knockout)
    assert.equal(s.winner,0,'Starter team must win Sunlit Grove')
    await check('victory')
    await tap('#retry')
    await ready(0)
    await board(start(home))
  }
  async function editor(){
    await tap('#squad')
    await page.waitForSelector('#editor[open]')
    const choice=id=>'button[data-team="'+id+'"]'
    const visible=()=>page.locator('#editor button[data-team]:visible').evaluateAll(list=>list.map(b=>b.dataset.team).sort())
    await tap('#all')
    assert.equal(new Set(ids).size,11,'Expected 11 named dragons in the arena')
    assert.deepEqual(await visible(),[...ids].sort())
    const portraits=await page.locator('#editor button[data-team] img').evaluateAll(async images=>{
      await Promise.all(images.map(img=>img.decode()))
      return images.filter(img=>img.naturalWidth&&img.naturalHeight).length
    })
    assert.equal(portraits,11,'Missing offline squad portraits')
    await check('squad')
    await tap(choice('fern'))
    assert.equal(await page.locator(choice('fern')).getAttribute('aria-pressed'),'false','Fourth dragon selected')
    await tap('#mine')
    assert.deepEqual(await visible(),[...new Set(JSON.parse(saves['windfarers-bloodline-v2']).roster.map(d=>d.species))].sort())
    await tap('#all')
    await tap(choice('brook'))
    assert.ok(await page.locator('#launch').isDisabled(),'Incomplete squad may start')
    await tap(choice('umbra'))
    await tap('#editor button[data-arena="2"]')
    const selected=await page.locator('#editor button[data-team][aria-pressed="true"]').evaluateAll(list=>list.map(b=>b.dataset.team))
    assert.deepEqual(selected.sort(),['ember','umbra','voltclaw'])
    await tap('#launch')
    await page.waitForSelector('#editor',{state:'hidden'})
    await ready(0)
    const team=[]
    for(let i=0;i<3;i++){
      const label=await page.locator(unit(0,i)).getAttribute('aria-label')
      team.push(selected.find(id=>label.includes(book[id].name)))
    }
    assert.deepEqual([...team].sort(),selected)
    let s=start(team,2)
    await board(s)
    const i=team.indexOf('umbra')
    if(i!==0)await tap(unit(0,i))
    await check('eclipse')
    s=await take(s,i,'mark',0)
    assert.equal(s.teams[0][i].focus,3)
    assert.ok(preview(s,{actor:i,move:'ultimate',target:0}))
    await tap(spell('ultimate'))
    assert.match(await page.locator('#action').textContent(),/Total Eclipse/)
    await take(s,i,'ultimate',0,true)
    // Open pause in the same task as the next cast, even on a fast CPU.
    await page.evaluate(()=>{
      document.querySelector('#commit').click()
      document.querySelector('#pause').click()
    })
    assert.equal((await state()).phase,'casting')
    await check('pause')
    await tap('#restart')
    await ready(0)
    assert.ok(await page.locator('#commit').isEnabled(),'Restart after pause left casting locked')
    await board(start(team,2))
    await checkSaves()
  }
  try{
    await page.goto(server.base+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},saves)
    await page.goto(url)
    await ready(0)
    const mode=(await state()).mode
    if(engine==='chromium')assert.equal(mode,'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/arena/sw.js'))
    let battle=start(home)
    await board(battle)
    await check('start')
    await painted()
    const wide=await page.addStyleTag({content:'body{font-family:"DejaVu Sans",system-ui,sans-serif}'})
    for(const [w,h] of sizes){
      await resize(w,h)
      await check(w+'x'+h)
    }
    await wide.evaluate(el=>el.remove())
    await tap('#info')
    await page.waitForSelector('#details[open]')
    await check('details')
    await tap('#details [data-close]')
    cdp=engine==='chromium'?await ctx.newCDPSession(page):null
    assert.equal(await page.locator(spell('ultimate')).getAttribute('aria-disabled'),'true')
    const locked=await centre(spell('ultimate'))
    await page.touchscreen.tap(locked.x,locked.y)
    assert.equal((await state()).move,'attack')
    if(cdp)await drag('attack',unit(1,2),true)
    await drag('attack',{x:2,y:2})
    await drag('attack',unit(0,2))
    await settle()
    assert.equal((await state()).phase,'ready')
    assert.equal((await state()).turn,'0','Cancelled drag committed a turn')
    await board(battle)
    battle=await take(battle,1,'mark',1,true)
    await check('marked')
    assert.match(await page.locator('#live').textContent(),/Voltclaw.*Shock/)
    await tap(unit(0,2))
    // A slow paint can delay the compatibility click. The old position of
    // Voltclaw now belongs to Reedwing. The first touch selected Voltclaw.
    await page.waitForTimeout(650)
    await page.locator(unit(0,1)).dispatchEvent('click',{detail:1})
    assert.equal((await state()).actor,'2','A delayed click switched the ally twice')
    assert.equal((await state()).move,'skill','Tapping the suggested ally should preview its combo')
    assert.equal((await state()).turn,'1','Preview must not spend a turn')
    assert.equal(preview(battle,{actor:2,move:'skill',target:1}).beats[0].combo,'Shock')
    await take(battle,2,'skill',1)
    await page.locator(unit(0,1)).press('Enter')
    assert.equal((await state()).actor,'1','Keyboard should still work after a tap')
    await page.locator(unit(0,0)).click()
    assert.equal((await state()).actor,'0','Mouse should still work after a tap')
    await checkSaves()

    // A new tab has no page-level image cache to hide gaps in the worker.
    await page.close()
    cdp=null
    server.offline()
    await ctx.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return /webgl/i.test(type)?null:get.call(this,type,...args)
      }
    })
    page=await open()
    await page.goto(url)
    await ready(0)
    assert.equal((await state()).mode,'sprites')
    await resize(844,390)
    battle=start(home)
    await board(battle)
    await check('offline')
    await painted()
    await win(battle)
    await resize(320,568)
    await editor()
    assert.deepEqual(issues,[])
    console.log('PASS arena '+engine,mode,'six sizes, touch, cancelled drag, combo, KO, victory, retry, offline squad and legendary ultimate')
  }catch(e){
    console.error('Arena',engine,await state().catch(()=>null),issues)
    await shot('failure').catch(()=>{})
    throw e
  }finally{
    await ctx.close()
    server.close()
  }
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runArena(browser)}finally{await browser.close()}
}
module.exports={runArena}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
