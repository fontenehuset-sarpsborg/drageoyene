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

async function test(page,dir){
  const errors=[]
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',error=>errors.push(error.message))
  page.on('response',res=>{if(res.url().startsWith(origin+'/')&&res.status()>=400)errors.push(res.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const action=name=>page.locator('[data-action="'+name+'"]').first()
  const tap=name=>action(name).tap()
  const town=name=>page.locator('[data-town="'+name+'"]').first().tap()
  const stable=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  const dialog=page.getByRole('dialog')
  const capture=async name=>{
    await stable()
    const {width,height}=page.viewportSize(),tag=width+'x'+height+'-'+name
    const issues=await page.evaluate(screenName=>{
      const problems=[]
      const body=document.documentElement,dialog=document.querySelector('.modal')
      if(body.scrollWidth>innerWidth+1)problems.push('page overflow '+(body.scrollWidth-innerWidth))
      if(dialog){
        const r=dialog.getBoundingClientRect()
        if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)problems.push('dialog offscreen '+[r.left,r.right,r.top,r.bottom].map(Math.round))
        if(dialog.scrollWidth>dialog.clientWidth+1)problems.push('dialog content overflow '+(dialog.scrollWidth-dialog.clientWidth))
      }
      if(screenName==="online"){
        const refresh=document.querySelector("[data-action=refresh]")
        const box=refresh.getBoundingClientRect(),panel=refresh.closest(".panel").getBoundingClientRect()
        if(box.right>panel.right||box.left<panel.left)problems.push("clipped leaderboard refresh")
      }
      if(screenName.startsWith('island')){
        for(const el of document.querySelectorAll('.top button,.nav button,.islandActions button,.lens button')){
          const r=el.getBoundingClientRect()
          const id=el.dataset.action||el.dataset.town||el.dataset.camera
          if(!r.width||!r.height)continue
          if(Math.min(r.width,r.height)<30)problems.push(id+' small '+Math.round(r.width)+'x'+Math.round(r.height))
          if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)problems.push(id+' offscreen')
          if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))problems.push(id+' blocked')
        }
      }
      return problems
    },name)
    if(issues.length)errors.push(tag+' '+issues.join(', '))
    await page.screenshot({path:dir+'/ui-'+tag+'.png',timeout:15000})
  }
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.context().setOffline(true)
  await page.reload()
  await page.waitForFunction(()=>[...document.querySelectorAll('link[rel="stylesheet"]')].every(link=>link.sheet))
  await action('start:0').waitFor()
  for(const [width,height] of [[844,390],[667,375],[568,320],[390,844],[320,568]]){
    await page.setViewportSize({width,height})
    await stable()
    await page.locator('#havly.settled,#havly.basic').waitFor()
    await capture('island')
    assert.equal(await page.locator('.nav [aria-current="page"]').getAttribute('data-action'),'view:home')
    if(width===844){
      const toggle=action('sound')
      const label=await toggle.getAttribute('aria-label')
      assert.ok(label)
      await toggle.tap()
      assert.notEqual(await toggle.getAttribute('aria-label'),label)
      await toggle.tap()
      assert.equal(await toggle.getAttribute('aria-label'),label)
    }
    await tap('account')
    await dialog.locator('#email').waitFor()
    await capture('account')
    await tap('close')
    await town('shop:0')
    await dialog.locator('[data-town="buy:1"]').waitFor()
    await capture('shop')
    await town('close')
    await tap('breed')
    await dialog.locator('[data-action="wild"]').waitFor()
    await capture('nest')
    await tap('close')
    for(const [view,control] of [['dragons','sanctuary'],['map','node:0'],['online','daily'],['duel','room:new'],['home','start:0']]){
      await tap('view:'+view)
      await action(control).waitFor()
      assert.equal(await page.locator('.nav [aria-current="page"]').getAttribute('data-action'),'view:'+view)
      if(view!=='home')await capture(view)
      if(view==='dragons'){
        await tap('filter:Storm')
        const chosen=action('filter:Storm')
        assert.ok(await chosen.evaluate(el=>{
          const a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect()
          return el.classList.contains('primary')&&a.left>=b.left-1&&a.right<=b.right+1
        }),'selected filter must remain visible')
        await tap('filter:All')
      }
      if(view==='map'){
        await tap('node:0')
        await dialog.locator('[data-action="start:0"]').waitFor()
        await capture('expedition')
        await tap('close')
      }
    }
  }
  // Check the completed campaign dock with a running timer and Master access.
  await page.evaluate(()=>{
    const key='vindfarerne-save-1',save=JSON.parse(localStorage.getItem(key))
    save.coins=9999
    save.food=9999
    save.egg='sunroot'
    save.pairedAt=Date.now()
    for(let i=0;i<12;i++)save.clears[i]={medals:3,score:100}
    localStorage.setItem(key,JSON.stringify(save))
  })
  await page.reload()
  await action('masterMap').waitFor()
  for(const [width,height] of [[320,568],[568,320]]){
    await page.setViewportSize({width,height})
    await page.locator('#havly.settled,#havly.basic').waitFor()
    await capture('island-timer')
  }
  assert.deepEqual(errors,[])
  console.log('PASS Offline island HUD, account, shop, nest, dragon book, map, Daily and PvP navigation on five mobile layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/ui-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
