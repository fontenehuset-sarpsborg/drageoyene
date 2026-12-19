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
  const {BALANCE,ability,combination}=await import('../docs/game.mjs')
  const errors=[]
  const steam=combination('Fire','Water')
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',err=>errors.push(err.message))
  page.on('response',res=>{if(res.url().startsWith(origin+'/')&&res.status()>=400)errors.push(res.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const panel=page.locator('.abilityPanel')
  const open=async()=>{await tap('abilities');await panel.waitFor()}
  const close=async()=>{await tap('close');await panel.waitFor({state:'hidden'})}
  const turn=n=>page.locator('.battle-head').filter({hasText:new RegExp('Turn '+n+'\\b')}).waitFor()
  const guard=async n=>{await tap('move:guard');await turn(n)}
  const retry=async()=>{await tap('pause');await tap('retry');await turn(0)}
  const focus=()=>page.locator('.charge').getAttribute('aria-label')
  const hp=async index=>Number(await action('target:'+index).getAttribute('data-hp'))
  const mark=page.locator('.combatant .elementMark')
  const shot=name=>page.screenshot({path:path.join(dir,'abilities-'+name+'.png')})
  async function damage(id){
    const amount=Number((await action(id).innerText()).match(/(\d+)\s*DMG/i)?.[1])
    assert.ok(amount>0,id+' is missing its damage preview')
    return amount
  }
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  }
  async function fieldShots(phase){
    for(const [width,height] of [[320,568],[568,320],[844,390]]){
      await resize(width,height)
      const issues=await page.evaluate(()=>{
        const failures=[]
        const lead=document.querySelector('.enemy.lead')
        if(!lead?.querySelector('.elementMark'))failures.push('missing lead mark')
        for(const el of document.querySelectorAll('.enemy.lead .ailment>span,.actions button,.abilityButton')){
          const r=el.getBoundingClientRect(),name=el.dataset.action||el.className
          if(r.left< -1||r.top< -1||r.bottom>innerHeight+1||r.right>innerWidth+1||!r.width||!r.height)failures.push(name+' offscreen')
          if(el.tagName!=='BUTTON')continue
          if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)failures.push(name+' overflow')
          if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))failures.push(name+' blocked')
        }
        return failures
      })
      const name=phase+'-'+width+'x'+height
      if(issues.length)errors.push(name+' '+issues.join(', '))
      await shot(name)
    }
  }
  async function layout(width,height){
    await resize(width,height)
    const issues=await panel.evaluate(root=>{
      const failures=[],dialog=root.closest('[role="dialog"]')
      const box=dialog.getBoundingClientRect()
      if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)failures.push('page scroll')
      if(box.top< -1||box.left< -1||box.right>innerWidth+1||box.bottom>innerHeight+1)failures.push('dialog offscreen')
      for(const el of [dialog,root,...root.querySelectorAll('button')]){
        if(el.scrollWidth>el.clientWidth+1)failures.push((el.dataset.action||el.className)+' overflow')
        if(el.tagName!=='BUTTON')continue
        const r=el.getBoundingClientRect()
        const name=el.dataset.action
        if(!r.width||!r.height)continue
        if(Math.min(r.width,r.height)<36)failures.push(name+' small touch target')
        if(r.left<box.left-1||r.right>box.right+1)failures.push(name+' offscreen')
        const x=r.x+r.width/2,y=r.y+r.height/2
        if(!el.disabled&&y>=box.top&&y<=box.bottom&&!el.contains(document.elementFromPoint(x,y)))failures.push(name+' blocked')
      }
      return failures
    })
    const tag=width+'x'+height
    if(issues.length)errors.push(tag+' '+issues.join(', '))
    await shot(tag)
  }

  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  // Seed only existing progression. Earn every point of focus on the battlefield.
  await page.evaluate(level=>{
    const key='vindfarerne-save-1',s=JSON.parse(localStorage.getItem(key))
    s.levels.ember=s.levels.brook=s.levels.fern=level
    s.clears=Object.fromEntries(Array.from({length:11},(_,i)=>[i,{medals:3,score:100+i}]))
    localStorage.setItem(key,JSON.stringify(s))
  },BALANCE.maxLevel)
  await page.context().setOffline(true)
  await page.reload()
  await tap('view:dragons')
  await tap('inspect:ember')
  const guide=page.locator('.abilityGuide')
  await guide.locator('summary').tap()
  const study=await guide.innerText()
  for(const type of ['technique','skill','ultimate'])assert.ok(study.includes(ability('ember',type).name))
  assert.ok(study.includes(steam.name),'Dragon Book should explain elemental pairs')
  await tap('close')
  await tap('view:map')
  await tap('region:2')
  await tap('node:11')
  await tap('start:11')
  await turn(0)
  await open()
  assert.equal(await panel.locator('.spellCard').count(),3)
  assert.ok((await panel.locator('.comboCue').innerText()).includes(steam.name))
  for(const type of ['technique','ultimate']){
    assert.ok(await action('move:'+type).isDisabled())
    assert.ok((await panel.innerText()).includes(ability('ember',type).name))
  }
  await close()
  await turn(0)
  assert.equal(await focus(),'0 focus')
  await guard(1)
  await guard(2)
  await tap('target:1')
  await open()
  assert.ok(await action('move:technique').isEnabled())
  assert.ok(await action('move:ultimate').isDisabled())
  const before=await hp(1),other=await hp(0),hit=await damage('move:technique')
  await tap('move:technique')
  await turn(3)
  assert.equal(before-await hp(1),hit,'Technique forecast')
  assert.equal(await hp(0),other,'Technique must respect the selected reserve')
  assert.equal(await focus(),'1 focus')
  assert.equal(await action('target:1').locator('.elementMark').count(),1)
  await fieldShots('marked')
  await tap('tagMenu')
  const marked=await hp(1),combo=await damage('partner:1')
  assert.ok(combo>steam.bonus,'Expected both dragons to contribute to the combo')
  assert.ok((await action('partner:1').innerText()).includes(steam.name))
  await fieldShots('partners')
  await tap('partner:1')
  await turn(4)
  assert.equal(marked-await hp(1),combo,'Tag forecast must include the combination')
  assert.ok(await hp(1)>0,'The mark must clear even when the rival survives')
  assert.equal(await mark.count(),0)
  assert.equal(await page.locator('#player').getAttribute('data-action'),'switch:1')
  assert.ok((await page.locator('.battle-log').innerText()).includes(steam.name))
  await shot('combined')
  await retry()
  await guard(1)
  await guard(2)
  await guard(3)
  await tap('target:1')
  await open()
  assert.ok(await action('move:ultimate').isEnabled())
  for(const [w,h] of [[320,568],[390,844],[568,320],[667,375],[844,390]])await layout(w,h)
  await close()
  await turn(3)
  assert.equal(await focus(),'3 focus')
  const full=await hp(1)
  // Pausing a precision cast must preserve both focus and ultimate availability.
  await page.emulateMedia({reducedMotion:'no-preference'})
  await open()
  await tap('move:ultimate')
  await action('release').waitFor()
  const reopened=await action('abilities').evaluate(button=>{
    if(!button.closest('[inert]'))button.click()
    return !!document.querySelector('.abilityPanel')
  })
  assert.equal(reopened,false,'No second ability picker during precision')
  await tap('pause')
  await tap('resume')
  await turn(3)
  assert.equal(await hp(1),full)
  assert.equal(await focus(),'3 focus')
  await page.emulateMedia({reducedMotion:'reduce'})
  await open()
  assert.ok(await action('move:ultimate').isEnabled())
  const ultimate=await damage('move:ultimate')
  await tap('move:ultimate')
  await turn(4)
  assert.equal(full-await hp(1),ultimate,'Ultimate forecast')
  assert.equal(await focus(),'0 focus')
  for(let n=5;n<=7;n++)await guard(n)
  assert.equal(await focus(),'3 focus')
  await open()
  assert.ok(await action('move:ultimate').isDisabled(),'Only one ultimate per dragon per battle')
  assert.match(await action('move:ultimate').innerText(),/used/i)
  await shot('spent')
  await close()
  await retry()
  for(let n=1;n<=3;n++)await guard(n)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await open()
  assert.ok(await action('move:ultimate').isEnabled(),'Retry restores the ultimate')
  await page.evaluate(()=>{
    window.casts=0
    new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes){
        if(node.matches?.('canvas.spell'))window.casts++
      }
    }).observe(document.querySelector('.formation'),{childList:true,subtree:true})
  })
  const normal=await damage('move:ultimate'),lead=await hp(0)
  await tap('move:ultimate')
  await tap('release')
  await turn(4)
  assert.ok(await page.evaluate(()=>window.casts>0),'Expected an animated ultimate')
  assert.equal(await page.locator('canvas.spell').count(),0,'Stale cast on board')
  assert.ok(lead-await hp(0)>=normal,'Timing can only improve forecast damage')
  await page.emulateMedia({reducedMotion:'reduce'})
  await tap('pause')
  await tap('view:map')
  await tap('region:0')
  await tap('secret:0')
  await tap('trial:0')
  await turn(0)
  await open()
  await close()
  await tap('pause')
  await tap('view:map')
  await tap('view:online')
  await tap('daily')
  await turn(0)
  assert.equal(await action('abilities').count(),0,'Daily retains its fixed rules')
  assert.equal(await action('move:technique').count(),0)
  assert.equal(await action('move:ultimate').count(),0)
  assert.deepEqual(errors,[])
  console.log('PASS Offline abilities, target marks, Tag combo, ultimate forecast, precision cancel, retry, trial and Daily across five layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/abilities-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
