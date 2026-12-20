// Run from qa/lab-mobile.cjs or separately with QA_BROWSER=webkit or chromium.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const http=require('node:http')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const output=process.env.QA_DIR||'qa-results'
const docs=path.resolve(__dirname,'../docs')
const prefix='/drageoyene/docs/'
const mime={html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',
  webp:'image/webp',png:'image/png',svg:'image/svg+xml',glb:'model/gltf-binary',woff2:'font/woff2'}

function layoutProblems(){
  const errors=[]
  const dialog=document.querySelector('dialog[open]')
  const root=dialog||document.body
  const html=document.documentElement
  if(html.scrollWidth>innerWidth+1||html.scrollHeight>innerHeight+1)errors.push('page overflow')
  if(dialog){
    if(!dialog.contains(document.activeElement))errors.push('dialog lost focus')
    if(dialog.scrollWidth>dialog.clientWidth+1)errors.push('dialog overflow')
  }
  for(const el of root.querySelectorAll('button,a[href]')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
    const label=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
    const name=el.id||el.dataset.mode||label
    if(!label)errors.push(name+' missing accessible name')
    if(Math.min(r.width,r.height)<43.9)errors.push(name+' smaller than 44px')
    if(r.left< -1||r.right>innerWidth+1||r.top< -1||r.bottom>innerHeight+1)errors.push(name+' clipped')
    const top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
    if(!el.disabled&&!el.contains(top))errors.push(name+' covered by '+(top?.id||top?.tagName))
  }
  return errors
}

// Sample the composited stage so both WebGL and the flat fallback must draw
// the red dragon. Reading a cleared WebGL backbuffer can give false failures.
async function dragonVisible(page){
  const canvas=page.locator('#stage canvas:visible').first()
  const png=await canvas.screenshot({scale:'css'})
  const coverage=await page.evaluate(async data=>{
    const img=new Image()
    img.src='data:image/png;base64,'+data
    await img.decode()
    const c=document.createElement('canvas')
    c.width=c.height=96
    const ctx=c.getContext('2d')
    ctx.drawImage(img,0,0,96,96)
    const p=ctx.getImageData(0,0,96,96).data
    let red=0
    for(let i=0;i<p.length;i+=4)if(p[i]>100&&p[i]>1.6*p[i+1]&&p[i]>1.5*p[i+2])red++
    return red/(96*96)
  },png.toString('base64'))
  assert.ok(coverage>.01&&coverage<.75,'unexpected visible red area '+coverage)
  return coverage
}

async function runEmber(browser){
  const engine=browser.browserType().name()
  await fs.mkdir(output,{recursive:true})
  let offline=false
  const server=http.createServer(async(req,res)=>{
    if(offline)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(!url.startsWith(prefix))throw Error()
      const file=url.slice(prefix.length)+(url.endsWith('/')?'index.html':'')
      const ext=file.split('.').pop()
      if(!/^(?:lab\/(?:ember\/|combat\/)?)?[\w.-]+$/.test(file)||!Object.hasOwn(mime,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port+prefix+'lab/ember/'
  const context=await browser.newContext({isMobile:true,hasTouch:true,reducedMotion:'reduce',viewport:{width:390,height:844}})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  page.setDefaultTimeout(12000)
  const shot=name=>page.screenshot({path:path.join(output,'ember-'+engine+'-'+name+'.png'),scale:'css'})
  const tap=selector=>page.locator(selector).tap()
  const pressed=(selector,value)=>page.locator(selector+'[aria-pressed="'+value+'"]').waitFor()
  const ready=()=>page.waitForFunction(()=>['live','atlas'].includes(document.body.dataset.renderer))
  async function check(name){
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
    for(const issue of await page.evaluate(layoutProblems))errors.push(name+' '+issue)
    await shot(name)
  }
  async function orbit(){
    const stage=page.locator('#stage')
    const yaw=await stage.evaluate(e=>Number(e.dataset.yaw))
    assert.ok(Number.isFinite(yaw))
    const r=await stage.boundingBox()
    await page.mouse.move(r.x+r.width*.5,r.y+r.height*.5)
    await page.mouse.down()
    await page.mouse.move(r.x+r.width*.71,r.y+r.height*.53,{steps:4})
    await page.mouse.up()
    await page.waitForFunction(start=>Math.abs(Number(document.querySelector('#stage').dataset.yaw)-start)>5,yaw)
    await tap('#reset')
    await page.waitForFunction(start=>Math.abs(Number(document.querySelector('#stage').dataset.yaw)-start)<1,yaw)
    await stage.press('ArrowRight')
    await page.waitForFunction(start=>Math.abs(Number(document.querySelector('#stage').dataset.yaw)-start)>5,yaw)
    await stage.press('Home')
    await page.waitForFunction(start=>Math.abs(Number(document.querySelector('#stage').dataset.yaw)-start)<1,yaw)
  }
  async function zoom(){
    const before=await dragonVisible(page)
    const stage=page.locator('#stage')
    if(engine==='chromium'){
      const cdp=await context.newCDPSession(page)
      const r=await stage.boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2
      const touch=(type,range)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:
        range?[{id:1,x:x-range,y},{id:2,x:x+range,y}]:[]})
      try{
        await touch('touchStart',50)
        await touch('touchMove',60)
        await touch('touchMove',70)
        await touch('touchEnd',0)
      }finally{await cdp.detach()}
    }else{
      await stage.press('=')
      await stage.press('=')
    }
    const after=await dragonVisible(page)
    assert.ok(after>1.15*before,'zoom did not enlarge the visible dragon')
    await tap('#reset')
  }
  async function compare(name){
    await tap('#compare')
    await page.locator('#art[open]').waitFor()
    const art=page.locator('#art [role=img]')
    assert.equal(await art.count(),2)
    await art.evaluateAll(images=>Promise.all(images.map(async el=>{
      const source=getComputedStyle(el).backgroundImage.match(/url\("([^"]+)"\)/)
      if(!source||!el.clientWidth||!el.clientHeight)throw Error('missing comparison '+el.className)
      const img=new Image()
      img.src=source[1]
      await img.decode()
    })))
    await check(name)
    await tap('#close')
    await page.locator('#art').waitFor({state:'hidden'})
  }
  async function poses(label){
    for(const mode of ['walk','flight','strike','idle']){
      const button='[data-mode="'+mode+'"]'
      await tap(button);await pressed(button,true)
      assert.equal(await page.locator('[data-mode][aria-pressed=true]').count(),1)
      if(mode==='flight'||mode==='strike')await check(label+'-'+mode)
    }
  }
  try{
    await page.goto(url)
    await ready()
    const renderer=await page.locator('body').getAttribute('data-renderer')
    if(engine==='chromium')assert.equal(renderer,'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/ember/sw.js'))
    assert.equal(await page.locator('#battle').evaluate(a=>a.href),new URL('../formation/?ember=1',url).href)
    const glb=await page.locator('#download').evaluate(a=>a.href)
    assert.equal(glb,url+'Embertail.glb')
    const bytes=await page.request.get(glb).then(res=>res.body())
    assert.equal(bytes.subarray(0,4).toString(),'glTF')
    assert.equal(bytes.readUInt32LE(8),bytes.length)
    await check('portrait')
    await zoom()
    await orbit()
    if(renderer==='live'){
      await pressed('#pause',true)
      await tap('#pause');await pressed('#pause',false)
      await tap('#pause');await pressed('#pause',true)
      await tap('#focus');await pressed('#focus',true)
      await check('detail')
      await tap('#focus');await pressed('#focus',false)
      const yaw=await page.locator('#stage').evaluate(el=>Number(el.dataset.yaw))
      await tap('#spin');await pressed('#spin',true)
      await page.waitForFunction(start=>Math.abs(Number(document.querySelector('#stage').dataset.yaw)-start)>1,yaw)
      await tap('#spin');await pressed('#spin',false)
      await tap('#reset')
      await poses('live')
    }
    await compare('concept')
    for(const [width,height] of [[320,568],[568,320],[667,375],[844,390],[1024,768],[1366,768]]){
      await page.setViewportSize({width,height})
      await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
      await check(width+'x'+height)
      if(height===320)await compare('landscape-concept')
    }
    // Refuse all network requests, including uncached assets used by the fallback.
    offline=true
    await context.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(name,...args){
        return /webgl/i.test(name)?null:get.call(this,name,...args)
      }
    })
    await page.setViewportSize({width:390,height:844})
    await page.reload()
    await ready()
    assert.equal(await page.locator('body').getAttribute('data-renderer'),'atlas')
    await check('offline-atlas')
    await zoom()
    await orbit()
    await poses('offline')
    await compare('offline-concept')
    assert.deepEqual(errors,[])
    console.log('PASS Embertail viewer, '+renderer+', seven sizes, orbit, concept, GLB, offline atlas')
  }catch(error){
    console.error(errors,await page.evaluate(()=>({...document.body.dataset})).catch(()=>null))
    await shot('failure').catch(()=>{})
    throw error
  }finally{
    await context.close()
    server.close();server.closeAllConnections()
  }
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||webkit.executablePath()}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runEmber(browser)}finally{await browser.close()}
}
module.exports={runEmber}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
